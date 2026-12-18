import glob, csv, json, os

sel = {r['id']: r for r in csv.DictReader(open('stations.csv'))}
HISTORY_END = 2025
srec = {s: (-9999, 0) for s in sel}
wrec = {s: (9999, 0) for s in sel}
s26 = {s: (-9999, '') for s in sel}
w26 = {s: (9999, '') for s in sel}
first = {s: 9999 for s in sel}
last = {s: 0 for s in sel}
nyears = {s: set() for s in sel}

for path in glob.glob('dly/*.dly'):
    sid = os.path.basename(path)[:-4]
    if sid not in sel: continue
    for line in open(path, errors='ignore'):
        el = line[17:21]
        if el != 'TMAX' and el != 'TMIN': continue
        year = int(line[11:15])
        vals = line[21:].rstrip('\n')
        for i in range(12):
            chunk = vals[i*8:(i+1)*8]
            if len(chunk) < 5: continue
            try: v = int(chunk[:5]) / 10.0
            except ValueError: continue
            if v <= -99: continue
            if chunk[6:7] == 'Q': continue
            month = i + 1
            if el == 'TMAX' and 6 <= month <= 8:
                first[sid] = min(first[sid], year); last[sid] = max(last[sid], year); nyears[sid].add(year)
                if year <= HISTORY_END and v > srec[sid][0]: srec[sid] = (v, year)
                if year == 2026 and v > s26[sid][0]: s26[sid] = (v, f'{year}-{month:02d}')
            if el == 'TMIN' and month >= 11:
                first[sid] = min(first[sid], year); last[sid] = max(last[sid], year); nyears[sid].add(year)
                if year <= HISTORY_END and v < wrec[sid][0]: wrec[sid] = (v, year)
                if year == 2026 and v < w26[sid][0]: w26[sid] = (v, f'{year}-{month:02d}')

out = []
rej = 0
for sid, row in sel.items():
    lat = float(row['lat'])
    sv, wv = s26[sid][0], w26[sid][0]
    if sv < -50 or wv > 50 or srec[sid][1] == 0 or wrec[sid][1] == 0: continue
    # physical sanity for extremes
    if sv > 50 or sv < -30 or wv > 35 or wv < -55: rej += 1; continue
    if len(nyears[sid]) < 25 or 2026 not in nyears[sid]: rej += 1; continue
    out.append({
        'id': sid, 'cc': row['cc'], 'lat': lat, 'lon': float(row['lon']),
        'kind': 'urban' if sid[2] == 'M' else 'rural',
        'span': [first[sid], 2026], 'years': len(nyears[sid]),
        'summer2026': sv, 'summer2026month': s26[sid][1], 'summerRec': srec[sid][0], 'summerRecYear': srec[sid][1],
        'summerRank': 'record' if sv > srec[sid][0] else 'tie' if sv == srec[sid][0] else 'below',
        'winter2026': wv, 'winter2026month': w26[sid][1], 'winterRec': wrec[sid][0], 'winterRecYear': wrec[sid][1],
        'winterRank': 'record' if wv < wrec[sid][0] else 'tie' if wv == wrec[sid][0] else 'above',
    })
json.dump(out, open('summary_dly.json', 'w'))
print(len(out), 'stations kept,', rej, 'rejected')
for k in ('summer', 'winter'):
    rec = sum(1 for r in out if r[k + 'Rank'] == 'record')
    print(k, 'records', rec, f'{100*rec/len(out):.1f}%')
