#!/usr/bin/env python3
"""Build the compact ENSO dataset used by the El Nino explorer.

Requires numpy and netCDF4 (for OPeNDAP access to NOAA ERSSTv5):
    python3 -m pip install numpy netCDF4

Raw source files are cached in the system temporary directory. Only the
processed bundle and source manifest are written into public/.
"""

from __future__ import annotations

import json
import math
import re
import tempfile
import urllib.request
from datetime import date, datetime, timedelta
from pathlib import Path

import numpy as np


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "interactive" / "el-nino" / "data"
CACHE = Path(tempfile.gettempdir()) / "el-nino-raw"
CACHE.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

ONI_URL = "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
SOI_URL = "https://www.cpc.ncep.noaa.gov/data/indices/soi"
GISTEMP_URL = "https://data.giss.nasa.gov/gistemp/tabledata_v4/GLB.Ts+dSST.csv"
ERSST_URL = "https://downloads.psl.noaa.gov/Datasets/noaa.ersst.v5/sst.mnmean.nc"
ERSST_OPENDAP = "https://psl.noaa.gov/thredds/dodsC/Datasets/noaa.ersst.v5/sst.mnmean.nc"

ACCESSED = date.today().isoformat()
SEASON_CENTER = {
    "DJF": 1, "JFM": 2, "FMA": 3, "MAM": 4, "AMJ": 5, "MJJ": 6,
    "JJA": 7, "JAS": 8, "ASO": 9, "SON": 10, "OND": 11, "NDJ": 12,
}


def fetch_text(url: str, filename: str) -> str:
    path = CACHE / filename
    if not path.exists():
        print(f"Downloading {url}")
        urllib.request.urlretrieve(url, path)
    return path.read_text(encoding="utf-8", errors="replace")


def month_key(d: datetime) -> str:
    return f"{d.year:04d}-{d.month:02d}"


def add_months(d: datetime, months: int) -> datetime:
    total = d.year * 12 + (d.month - 1) + months
    return datetime(total // 12, total % 12 + 1, 15)


def parse_oni() -> list[tuple[datetime, str, int, float]]:
    rows: list[tuple[datetime, str, int, float]] = []
    for line in fetch_text(ONI_URL, "oni.ascii.txt").splitlines():
        parts = line.split()
        if len(parts) != 4 or parts[0] not in SEASON_CENTER:
            continue
        season, year, _total, anomaly = parts
        year_i = int(year)
        rows.append((datetime(year_i, SEASON_CENTER[season], 15), season, year_i, float(anomaly)))
    return rows


def parse_soi() -> dict[str, float]:
    values: dict[str, float] = {}
    for line in fetch_text(SOI_URL, "soi.txt").splitlines():
        if not re.match(r"^\s*\d{4}", line):
            continue
        numbers = [float(x) for x in re.findall(r"[-+]?\d+(?:\.\d+)?", line)]
        if len(numbers) < 13:
            continue
        year = int(numbers[0])
        for month, value in enumerate(numbers[1:13], start=1):
            if value <= -999:
                continue
            values[f"{year:04d}-{month:02d}"] = value
    return values


def parse_gistemp() -> dict[str, float]:
    values: dict[str, float] = {}
    for line in fetch_text(GISTEMP_URL, "gistemp.csv").splitlines():
        parts = line.split(",")
        if not parts or not re.fullmatch(r"\d{4}", parts[0]):
            continue
        year = int(parts[0])
        for month, raw in enumerate(parts[1:13], start=1):
            if raw in {"***", "", "-"}:
                continue
            values[f"{year:04d}-{month:02d}"] = float(raw)
    return values


def detrend(values: np.ndarray) -> np.ndarray:
    x = np.arange(len(values), dtype=float)
    slope, intercept = np.polyfit(x, values, 1)
    return values - (slope * x + intercept)


def pearson(a: np.ndarray, b: np.ndarray) -> float | None:
    if len(a) < 3:
        return None
    a = a - a.mean()
    b = b - b.mean()
    denom = math.sqrt(float((a * a).sum()) * float((b * b).sum()))
    return float((a * b).sum() / denom) if denom else None


RAW_SST_CACHE = CACHE / "sst-band-1950-2026.json"

# The ERSSTv5 grid (1854-01 start) indexes 1950-01 at file index 1152. The
# ASCII subsetting server caps responses around 179 months, so the band is
# fetched in index chunks and cached as one JSON file.
SST_INDEX_CHUNKS = [
    (1152, 1330), (1331, 1509), (1510, 1688),
    (1689, 1867), (1868, 2046), (2047, 2073),
]


def load_equatorial_sst() -> tuple[list[str], list[list[float | None]]]:
    if RAW_SST_CACHE.exists():
        cached = json.loads(RAW_SST_CACHE.read_text(encoding="utf-8"))
        return cached["months"], cached["values"]

    import subprocess

    origin = datetime(1800, 1, 1)
    all_rows: dict[int, list[float]] = {}
    all_days: dict[int, float] = {}
    for chunk_start, chunk_end in SST_INDEX_CHUNKS:
        request = (
            f"{ERSST_OPENDAP}.ascii?"
            f"time[{chunk_start}:1:{chunk_end}],lat[41:1:47],lon[60:1:140],"
            f"sst[{chunk_start}:1:{chunk_end}][41:1:47][60:1:140]"
        )
        print(f"Fetching ERSSTv5 indices {chunk_start}-{chunk_end} via OPeNDAP ASCII")
        response = subprocess.run(
            ["curl", "-g", "-sS", "--fail", "--max-time", "300", request],
            capture_output=True, text=True, check=True,
        )
        text = response.stdout
        expected_months = chunk_end - chunk_start + 1
        time_match = re.search(r"\ntime\[\d+\]\n([\s\S]*?)\n\n", text)
        if not time_match:
            raise RuntimeError(f"ERSSTv5 response for indices {chunk_start}-{chunk_end} is not OPeNDAP ASCII (server error or rate limit); retry later.")
        grid = text.split("sst.sst")[1]
        month_days = [float(v) for v in time_match.group(1).replace("\n", " ").split(",") if v.strip()]
        if len(month_days) != expected_months:
            raise RuntimeError(
                f"ERSSTv5 chunk {chunk_start}-{chunk_end} returned {len(month_days)} of {expected_months} months; response was truncated."
            )
        lat_rows_by_month: dict[int, list[list[float]]] = {}
        for line in grid.splitlines():
            cell = re.match(r"^\[(\d+)\]\[(\d+)\],\s*(.*)", line)
            if not cell:
                continue
            row_i = int(cell.group(1))
            # ASCII layout is [time][lat]: each line holds all 81 longitudes.
            lat_rows_by_month.setdefault(row_i, []).append(
                [float(v) for v in cell.group(3).split(",") if v.strip()]
            )
        for row_i in range(len(month_days)):
            lat_rows = lat_rows_by_month[row_i]
            if len(lat_rows) != 7:
                raise RuntimeError(f"ERSSTv5 month {month_days[row_i]} returned {len(lat_rows)} latitude rows; expected 7.")
            # Fill value -9.96921e36 marks land; drop it before averaging.
            row_means = []
            for lon_i in range(81):
                column = [row[lon_i] for row in lat_rows if lon_i < len(row) and row[lon_i] > -1e30]
                row_means.append(np.mean(column) if column else float("nan"))
            all_rows[chunk_start + row_i] = row_means
            all_days[chunk_start + row_i] = month_days[row_i]

    ordered_indices = sorted(all_rows)
    band_rows = [all_rows[i] for i in ordered_indices]
    dates = [origin + timedelta(days=int(all_days[i])) for i in ordered_indices]
    band = np.array(band_rows, dtype=float)  # time x longitude
    clim = np.empty((12, band.shape[1]), dtype=float)
    years = np.array([d.year for d in dates])
    months = np.array([d.month for d in dates])
    for month in range(1, 13):
        sel = (months == month) & (years >= 1991) & (years <= 2020)
        clim[month - 1] = np.nanmean(band[sel], axis=0)

    anomaly = band - clim[months - 1]
    out_months = [month_key(d) for d in dates]
    values: list[list[float | None]] = []
    for row in anomaly:
        values.append([None if not np.isfinite(v) else round(float(v), 2) for v in row])
    RAW_SST_CACHE.write_text(
        json.dumps({"months": out_months, "values": values}, ensure_ascii=False),
        encoding="utf-8",
    )
    return out_months, values


def build() -> None:
    oni_rows = parse_oni()
    soi = parse_soi()
    gistemp = parse_gistemp()
    sst_months, sst_values = load_equatorial_sst()
    # Encode SST anomalies as integer centidegrees to keep the bundle compact
    # enough to inline into the blog page (the explorer divides by 100).
    sst_encoded = [[round(value * 100) for value in row] for row in sst_values]

    oni_months = [month_key(row[0]) for row in oni_rows]
    oni_values = [round(row[3], 2) for row in oni_rows]
    phases = [
        "el-nino" if value >= 0.5 else "la-nina" if value <= -0.5 else "neutral"
        for value in oni_values
    ]

    temperature_months = [m for m in oni_months if m in gistemp]
    temperature_values = [gistemp[m] for m in temperature_months]
    oni_by_month = dict(zip(oni_months, oni_values))
    oni_for_temp = np.array([oni_by_month[m] for m in temperature_months])
    temp_for_lag = np.array(temperature_values)

    # Correlate de-trended series so the shared warming trend does not dominate.
    oni_dt = detrend(oni_for_temp)
    temp_dt = detrend(temp_for_lag)
    lags = list(range(0, 13))
    correlations: list[float | None] = []
    for lag in lags:
        if lag == 0:
            correlations.append(pearson(oni_dt, temp_dt))
        else:
            correlations.append(pearson(oni_dt[:-lag], temp_dt[lag:]))
    best_lag = max(
        (lag for lag, value in zip(lags, correlations) if value is not None),
        key=lambda lag: correlations[lag] or -9,
    )

    soi_pairs = [(m, oni_by_month[m], soi[m]) for m in oni_months if m in soi]
    soi_corr = pearson(
        detrend(np.array([pair[1] for pair in soi_pairs])),
        detrend(np.array([pair[2] for pair in soi_pairs])),
    )

    # Contiguous ONI >= 1.5 runs; keep events lasting at least three seasons.
    events = []
    run: list[tuple[datetime, str, int, float]] = []
    runs: list[list[tuple[datetime, str, int, float]]] = []
    for row in oni_rows:
        if row[3] >= 1.5:
            run.append(row)
        elif run:
            runs.append(run)
            run = []
    if run:
        runs.append(run)

    for run in runs:
        if len(run) < 3:
            continue
        peak = max(run, key=lambda row: row[3])
        start_year, end_year = run[0][0].year, run[-1][0].year
        label = f"{start_year}-{str(end_year)[-2:]}" if start_year != end_year else str(start_year)
        peak_month = month_key(peak[0])
        after = add_months(peak[0], 12)
        events.append({
            "label": label,
            "start": month_key(run[0][0]),
            "end": month_key(run[-1][0]),
            "peak": peak[3],
            "peakMonth": peak_month,
            "peakSeason": f"{peak[1]} {peak[2]}",
            "temperatureAtPeak": gistemp.get(peak_month),
            "temperatureAfter12Months": gistemp.get(month_key(after)),
            "seasons": len(run),
        })

    latest = oni_rows[-1]
    strongest = sorted(events, key=lambda item: item["peak"], reverse=True)[:4]

    sources = [
        {
            "id": "oni",
            "name": "Oceanic Nino Index (ONI)",
            "publisher": "NOAA Climate Prediction Center",
            "url": ONI_URL,
            "accessed": ACCESSED,
            "period": f"{oni_months[0]} to {oni_months[-1]}",
            "variable": "3-month running mean SST anomaly in the Nino 3.4 region, base period 1991-2020",
            "note": "El Nino is ONI >= +0.5 C; La Nina is ONI <= -0.5 C.",
        },
        {
            "id": "soi",
            "name": "Southern Oscillation Index (SOI)",
            "publisher": "NOAA Climate Prediction Center",
            "url": SOI_URL,
            "accessed": ACCESSED,
            "period": f"{min(soi)} to {max(soi)}",
            "variable": "Standardized sea-level pressure anomaly difference between Tahiti and Darwin",
            "note": "Negative SOI generally accompanies El Nino; positive SOI accompanies La Nina.",
        },
        {
            "id": "gistemp",
            "name": "GISS Surface Temperature Analysis (GISTEMP v4), Global Land-Ocean Temperature Index",
            "publisher": "NASA Goddard Institute for Space Studies",
            "url": GISTEMP_URL,
            "accessed": ACCESSED,
            "period": f"{min(temperature_months)} to {max(temperature_months)}",
            "variable": "Monthly global land-ocean surface temperature anomaly, base period 1951-1980",
            "note": "Used only for the lagged global-temperature comparison; it is not an ENSO index.",
        },
        {
            "id": "ersst",
            "name": "Extended Reconstructed Sea Surface Temperature, Version 5 (ERSSTv5)",
            "publisher": "NOAA National Centers for Environmental Information / PSL",
            "url": ERSST_URL,
            "accessed": ACCESSED,
            "period": f"{sst_months[0]} to {sst_months[-1]} (subset 1950 onward)",
            "variable": "Monthly mean SST on a 2 degree grid; 5S-5N, 120E-80W",
            "note": "Anomalies computed against the 1991-2020 monthly climatology. Citation: Huang et al. (2017), doi:10.1175/JCLI-D-16-0836.1.",
        },
    ]

    bundle = {
        "meta": {
            "generatedAt": ACCESSED,
            "definition": "ENSO phase thresholds use the NOAA ONI: El Nino >= +0.5 C, La Nina <= -0.5 C, neutral otherwise.",
            "sources": sources,
            "latest": {
                "month": month_key(latest[0]),
                "season": f"{latest[1]} {latest[2]}",
                "oni": latest[3],
                "phase": phases[-1],
            },
            "strongest": strongest,
        },
        "oni": {
            "months": oni_months,
            "seasons": [f"{row[1]} {row[2]}" for row in oni_rows],
            "values": oni_values,
            "phases": phases,
        },
        "soi": {
            "months": [m for m in oni_months if m in soi],
            "values": [soi[m] for m in oni_months if m in soi],
            "correlation": soi_corr,
        },
        "temperature": {
            "months": temperature_months,
            "values": temperature_values,
            "baseline": "1951-1980",
            "lag": {
                "lags": lags,
                "correlations": correlations,
                "bestLag": best_lag,
                "note": "Pearson correlation after removing each series' linear trend; lag is months after ONI.",
            },
        },
        "sst": {
            "months": sst_months,
            "lonStart": 120,
            "lonStep": 2,
            "lonCount": 81,
            "latRange": [-5, 5],
            "climatology": "1991-2020",
            "scale": 0.01,
            "values": sst_encoded,
        },
        "events": events,
    }

    (OUT / "bundle.json").write_text(
        json.dumps(bundle, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    (OUT / "sources.json").write_text(
        json.dumps({"generatedAt": ACCESSED, "sources": sources}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"Wrote {OUT / 'bundle.json'}")
    print(f"Events: {len(events)}; latest ONI: {latest[3]:+.2f} ({month_key(latest[0])})")
    print(f"Best temperature lag: {best_lag} months; SOI/ONI r={soi_corr:.3f}")


if __name__ == "__main__":
    build()
