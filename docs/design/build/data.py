"""One set of records for the whole app. A plant's list and the company list read the same rows, so they always agree."""
# id, prio, title, tag · area, value, limit, plant, state, by, raised, age, minutes
ALARMS = [
 ('ALM-2291', 1, 'AT-401 lead trip', 'AT-401 · Polishing', '9.4 µg/L', 'trip ≥ 8', 'Koyo 1', 'Acknowledged', 'Musa A.', '08:14', '32 min', 'Trip.dc.html'),
 ('ALM-2294', 2, 'T4 failed verification', 'SP-2 · Verification', '6.1 µg/L', 'alert ≥ 5', 'Koyo 1', 'Unacknowledged', '', '08:26', '20 min', 'AlarmDetail.dc.html'),
 ('ALM-0871', 2, 'H3 temperature high', 'TT-H3 · House 3', '31.8 °C', 'alert ≥ 30', 'Poultry farm', 'Unacknowledged', '', '08:05', '41 min', ''),
 ('ALM-0410', 2, 'EX-3 overload trip', 'EX-3 · Pressing', '48 A', 'trip ≥ 40', 'Oil mill', 'Acknowledged', 'Femi A.', '07:41', '1 h 05 min', ''),
 ('ALM-0873', 3, 'Feed bin FB-1 low', 'FB-1 · Feed mill', '18 %', 'alert < 20', 'Poultry farm', 'Unacknowledged', '', '08:31', '15 min', ''),
 ('ALM-0552', 3, 'W-2 load high', 'W-2 · Whitening', '96 %', 'alert ≥ 95', 'Rice mill', 'Unacknowledged', '', '07:58', '48 min', ''),
 ('ALM-2288', 3, 'DP-102 carbon filter ΔP high', 'DP-102 · Pretreatment', '1.3 bar', 'alert ≥ 1.2', 'Koyo 1', 'Acknowledged', 'Ibrahim K.', '07:52', '54 min', ''),
 ('ALM-0409', 3, 'Seed feed below plan', 'FT-01 · Intake', '2.7 t/h', 'alert < 3.5', 'Oil mill', 'Unacknowledged', '', '07:42', '1 h 04 min', ''),
 ('ALM-0549', 3, 'Silo S-2 nearly full', 'LT-S2 · Intake', '92 %', 'alert ≥ 90', 'Rice mill', 'Acknowledged', 'Halima S.', '07:20', '1 h 26 min', ''),
 ('ALM-0333', 3, 'RO salt rejection low', 'RO-1 · Treatment', '96.1 %', 'alert < 97', 'Plant B', 'Acknowledged', 'Chidi O.', '06:55', '1 h 51 min', ''),
 ('ALM-2279', 3, 'Diesel runway under 48 h', 'LT-901 · Utilities', '41 h', 'alert < 48', 'Koyo 1', 'Acknowledged', 'Musa A.', '06:10', '2 h 36 min', ''),
]
SHELVED = [
 ('ALM-2270', 3, 'F9 jaw temperature low', 'TT-F9 · Filling', '96 °C', 'alert < 130', 'Koyo 1', 'Shelved', 'Musa A.', 'until 14:00', '5 h 14 min left', '', 'F9 is in maintenance under MNT-0088'),
 ('ALM-0866', 3, 'H1 light level low', 'LX-H1 · House 1', '4 lux', 'alert < 10', 'Poultry farm', 'Shelved', 'Amaka F.', 'until 10:00', '1 h 14 min left', '', 'Lamps are being replaced'),
]
HISTORY = [
 ('ALM-2262', 3, 'RO permeate flow low', 'FT-201 · RO', '4.6 m³/h', 'alert < 5', 'Koyo 1', 'Closed', 'Sani I.', '21 Nov · 13:05', '15 min', '', 'Acknowledged in 2 min'),
 ('ALM-0325', 2, 'Filler line 1 air pressure low', 'PT-11 · Filling', '4.9 bar', 'alert < 5.5', 'Plant B', 'Closed', 'Chidi O.', '21 Nov · 10:40', '12 min', '', 'Acknowledged in 3 min'),
 ('ALM-2255', 3, 'Diesel runway under 48 h', 'LT-901 · Utilities', '44 h', 'alert < 48', 'Koyo 1', 'Closed', 'Musa A.', '21 Nov · 06:00', '5 h 30 min', '', 'Refuelled 1,000 L'),
 ('ALM-2249', 2, 'T4 failed verification', 'SP-2 · Verification', '5.4 µg/L', 'alert ≥ 5', 'Koyo 1', 'Closed', 'Bola N.', '20 Nov · 15:22', '28 min', '', 'Acknowledged in 22 min, escalated once'),
 ('ALM-0398', 2, 'Deodorizer vacuum low', 'PT-D1 · Refining', '7 mbar', 'alert ≥ 6', 'Oil mill', 'Closed', 'Femi A.', '19 Nov · 17:12', '35 min', '', 'Acknowledged in 4 min'),
 ('ALM-2241', 2, 'DP-102 carbon filter ΔP high', 'DP-102 · Pretreatment', '1.4 bar', 'alert ≥ 1.2', 'Koyo 1', 'Closed', 'Ibrahim K.', '18 Nov · 09:10', '55 min', '', 'Backwashed'),
 ('ALM-2230', 1, 'AT-401 lead trip', 'AT-401 · Polishing', '8.6 µg/L', 'trip ≥ 8', 'Koyo 1', 'Closed', 'Musa A.', '14 Nov · 11:02', '38 min', '', 'Acknowledged in 1 min, TRIP-0006'),
]
# id, interlock, reading, plant, tripped, state, stopped for, step or cause, hold, href
TRIPS = [
 ('TRIP-0007', 'IL-01 Lead high-high', 'AT-401 9.4 µg/L', 'Koyo 1', '22 Nov · 08:14', 'Open', '32 min', 'Step 3 of 7, lab samples', 'QH-0031', 'Trip.dc.html'),
 ('TRIP-0006', 'IL-01 Lead high-high', 'AT-401 8.6 µg/L', 'Koyo 1', '14 Nov · 11:02', 'Closed', '1 h 12 min', 'Borehole pump restart', 'QH-0029', ''),
 ('B-TRIP-0012', 'IL-B2 Turbidity high', '4.6 NTU', 'Plant B', '12 Nov · 16:40', 'Closed', '48 min', 'Sand filter breakthrough', 'QH-0027', ''),
 ('O-TRIP-0004', 'IL-O1 Deodorizer vacuum lost', '9 mbar', 'Oil mill', '9 Nov · 13:25', 'Closed', '2 h 05 min', 'Steam ejector nozzle worn', 'QH-0026', ''),
 ('R-TRIP-0002', 'IL-R1 Metal detector reject', '3 pieces', 'Rice mill', '4 Nov · 10:10', 'Closed', '25 min', 'Screen wire broken', 'QH-0024', ''),
 ('TRIP-0005', 'IL-02 Turbidity high', 'AT-303 4.3 NTU', 'Koyo 1', '3 Nov · 19:47', 'Closed', '41 min', 'Media filter backwash overdue', 'QH-0025', ''),
 ('P-TRIP-0003', 'IL-P1 House temperature high', 'H2 33 °C', 'Poultry farm', '30 Oct · 14:20', 'Closed', '1 h 30 min', 'Tunnel fan belt slipped', '', ''),
 ('TRIP-0004', 'IL-03 UV intensity low', 'UV-301 64 %', 'Koyo 1', '27 Oct · 09:15', 'Closed', '22 min', 'Lamp sleeve fouled, cleaned', 'QH-0023', ''),
 ('O-TRIP-0003', 'IL-O1 Deodorizer vacuum lost', '11 mbar', 'Oil mill', '21 Oct · 07:02', 'Closed', '3 h 10 min', 'Cooling water lost', 'QH-0022', ''),
 ('B-TRIP-0011', 'IL-B1 RO conductivity high', '42 µS/cm', 'Plant B', '16 Oct · 11:48', 'Closed', '35 min', 'Membrane O-ring', 'QH-0020', ''),
]
INTERLOCKS = [
 ('IL-01 Lead high-high', 'AT-401 · PLC-1', '8 µg/L', 'Key KS-401 after QA release', 'Koyo 1', '2', 'Tripped'),
 ('IL-02 Turbidity high', 'AT-303 · PLC-1', '4 NTU', 'Key KS-401 after QA release', 'Koyo 1', '1', 'Armed'),
 ('IL-03 UV intensity low', 'UV-301 · PLC-2', 'under 70 %', 'Panel button after lamp check', 'Koyo 1', '1', 'Armed'),
 ('IL-B1 RO conductivity high', 'CT-12 · PLC-B', '40 µS/cm', 'Panel button after QA release', 'Plant B', '1', 'Armed'),
 ('IL-B2 Turbidity high', 'AT-13 · PLC-B', '4 NTU', 'Panel button after QA release', 'Plant B', '1', 'Armed'),
 ('IL-O1 Deodorizer vacuum lost', 'PT-D1 · PLC-O2', '8 mbar', 'Key at the refining panel', 'Oil mill', '2', 'Armed'),
 ('IL-R1 Metal detector reject', 'MD-1 · PLC-R', '3 rejects in 1 min', 'Panel button after sieve check', 'Rice mill', '1', 'Armed'),
 ('IL-P1 House temperature high', 'TT-H1…H4 · EC-1', '33 °C for 5 min', 'By itself under 30 °C', 'Poultry farm', '1', 'Armed'),
]
# id, why, link, plant, held, machine units, opened, state, outcome, href
HOLDS = [
 ('QH-0032', 'H3 above 30 °C for 30 min', 'Alarm rule', 'Poultry farm', '41 trays', '1,230 eggs', '22 Nov · 08:35', 'Open', 'Shell and weight check waiting', ''),
 ('QH-0031', 'Lead trip', 'TRIP-0007', 'Koyo 1', '256 bags + 14 sachets', '5,134 sachets · T5 2.3 m³', '22 Nov · 08:14', 'Open', 'L1 waiting on lab, L2 scrap, L3 reprocess', 'QualityHold.dc.html'),
 ('QH-0030', 'Coliform plate failed', 'Routine check', 'Koyo 1', '40 bags', '800 sachets', '18 Nov · 07:30', 'Closed', 'Scrapped', ''),
 ('QH-0029', 'Lead trip', 'TRIP-0006', 'Koyo 1', '430 bags', '8,600 sachets', '14 Nov · 11:02', 'Closed', '310 released with deviation, 120 scrapped', ''),
 ('QH-0027', 'Turbidity trip', 'B-TRIP-0012', 'Plant B', '2,400 bottles', '75 cl each', '12 Nov · 16:40', 'Closed', 'Released', ''),
 ('QH-0026', 'Vacuum lost', 'O-TRIP-0004', 'Oil mill', '1.8 t', 'refined oil', '9 Nov · 13:25', 'Closed', 'Reworked, deodorized again', ''),
 ('QH-0028', 'Customer complaint, taste', 'By hand', 'Koyo 1', '120 bags', '2,400 sachets', '6 Nov · 15:10', 'Closed', 'Released, lab clear', ''),
 ('QH-0024', 'Metal detector', 'R-TRIP-0002', 'Rice mill', '38 bags', '50 kg each', '4 Nov · 10:10', 'Closed', 'Released after sieve check', ''),
 ('QH-0025', 'Turbidity trip', 'TRIP-0005', 'Koyo 1', '180 bags', '3,600 sachets', '3 Nov · 19:47', 'Closed', 'Released, all samples pass', ''),
 ('QH-0023', 'UV trip', 'TRIP-0004', 'Koyo 1', '64 bags', '1,280 sachets', '27 Oct · 09:15', 'Closed', 'Scrapped', ''),
 ('QH-0021', 'Seal leak', 'Routine check', 'Koyo 1', '35 bags', '700 sachets', '19 Oct · 10:20', 'Closed', 'Reworked, resealed and recounted', ''),
 ('QH-0019', 'Date code missing', 'Routine check', 'Koyo 1', '210 bags', '4,200 sachets', '11 Oct · 14:05', 'Closed', 'Released with deviation', ''),
]
# start, lost, ongoing, plant, where, reason, type, by
STOPS = [
 ('08:14', '32 min', 1, 'Koyo 1', 'All fillers', 'Quality hold · interlock IL-01', 'Unplanned', 'TRIP-0007'),
 ('07:41', '65 min', 1, 'Oil mill', 'Expeller EX-3', 'Motor overload', 'Unplanned', 'Femi A.'),
 ('07:40', '3 min', 0, 'Koyo 1', 'All fillers', '', 'Unplanned', 'PLC'),
 ('07:21', '6 min', 0, 'Koyo 1', 'F4', 'Film change or splice', 'Unplanned', 'Kemi E.'),
 ('07:05', '9 min', 0, 'Rice mill', 'Pre-cleaner', 'Screen blinding', 'Unplanned', 'Sule M.'),
 ('06:55', '4 min', 0, 'Rice mill', 'Husker H-1', '', 'Unplanned', 'PLC'),
 ('06:40', '4 min', 0, 'Koyo 1', 'F2', 'Jaw jam', 'Unplanned', 'Sani I.'),
 ('06:12', '5 min', 0, 'Poultry farm', 'Egg grader', 'Egg grader jam', 'Unplanned', 'Amaka F.'),
 ('05:32', '3 h 14 min', 1, 'Koyo 1', 'F9', 'Maintenance · jaw heater', 'Planned', 'Musa A.'),
 ('05:32', '2 min', 0, 'Koyo 1', 'F7', '', 'Unplanned', 'PLC'),
 ('05:10', '7 min', 0, 'Plant B', 'Filler line 1', 'Power dip', 'Unplanned', 'Chidi O.'),
 ('02:10', '14 min', 0, 'Koyo 1', 'F9', 'Seal temperature low', 'Unplanned', 'Ibrahim K.'),
 ('01:18', '5 min', 0, 'Koyo 1', 'F3', '', 'Unplanned', 'PLC'),
]
# run, product, item · order, plant, shift, time, good, plan, unit, rejects, oee, status, href
RUNS = [
 ('RUN-0412', 'Pure water · 50 cl sachet', 'WO-0412', 'Koyo 1', 'Morning', '22 Nov · 06:00', 1743, 2490, 'bags', '1.4%', '70%', 'Stopped by trip', 'RunDetail.dc.html'),
 ('RUN-0790', 'Bottled water · 75 cl', 'WO-0790', 'Plant B', 'Morning', '22 Nov · 06:00', 14200, 18000, 'bottles', '0.8%', '82%', 'Running', ''),
 ('RUN-0118', 'Refined soybean oil · 1 L', 'WO-0118', 'Oil mill', 'Morning', '22 Nov · 06:00', 6.1, 8.4, 't', '0.4%', '61%', 'Running', ''),
 ('RUN-0233', 'Parboiled long grain · 50 kg', 'WO-0233', 'Rice mill', 'Morning', '22 Nov · 06:00', 432, 600, 'bags', '1.1%', '88%', 'Running', ''),
 ('RUN-0051', 'Table eggs · tray of 30', 'WO-0051', 'Poultry farm', 'Day', '22 Nov · 06:00', 329, 440, 'trays', '2.6%', '79%', 'Running', ''),
 ('RUN-0411', 'Pure water · 50 cl sachet', 'WO-0411', 'Koyo 1', 'Night', '21 Nov · 22:00', 4780, 7200, 'bags', '1.9%', '64%', 'Completed', ''),
 ('RUN-0410', 'Pure water · 50 cl sachet', 'WO-0410', 'Koyo 1', 'Afternoon', '21 Nov · 14:00', 6935, 7200, 'bags', '2.2%', '86%', 'Completed', ''),
 ('RUN-0409', 'Pure water · 50 cl sachet', 'WO-0409', 'Koyo 1', 'Morning', '21 Nov · 06:00', 5746, 7200, 'bags', '1.7%', '73%', 'Completed', ''),
 ('RUN-0408', 'Pure water · 50 cl sachet', 'WO-0408', 'Koyo 1', 'Night', '20 Nov · 22:00', 7090, 7200, 'bags', '1.5%', '89%', 'Completed', ''),
 ('RUN-0407', 'Pure water · 50 cl sachet', 'WO-0407', 'Koyo 1', 'Afternoon', '20 Nov · 14:00', 6770, 8000, 'bags', '2.0%', '78%', 'Completed', ''),
]
# order, product, item, plant, done, plan, unit, due, status, href
ORDERS = [
 ('WO-0412', 'Pure water · 50 cl sachet', 'PW-50CL', 'Koyo 1', 1743, 7200, 'bags', 'Today', 'Stopped by trip', 'RunDetail.dc.html'),
 ('WO-0413', 'Pure water · 50 cl sachet', 'PW-50CL', 'Koyo 1', 0, 7200, 'bags', 'Today', 'Not started', ''),
 ('WO-0790', 'Bottled water · 75 cl', 'BW-75CL', 'Plant B', 14200, 18000, 'bottles', 'Today', 'In process', ''),
 ('WO-0118', 'Refined soybean oil · 1 L', 'RSO-1L', 'Oil mill', 6.1, 8.4, 't', 'Today', 'In process', ''),
 ('WO-0233', 'Parboiled long grain · 50 kg', 'PLG-50', 'Rice mill', 432, 600, 'bags', 'Tomorrow', 'In process', ''),
 ('WO-0051', 'Table eggs · tray of 30', 'EGG-T30', 'Poultry farm', 329, 440, 'trays', 'Today', 'In process', ''),
 ('WO-0052', 'Layer mash · bulk', 'FEED-LM', 'Poultry farm', 1.2, 2.0, 't', 'Today', 'In process', ''),
 ('WO-0309', 'Pure water · 50 cl sachet', 'PW-50CL', 'Plant D', 8820, 10000, 'bags', 'Yesterday', 'Overdue', ''),
]
# job, id, plant, kind, assigned, due, state
JOBS = [
 ('EX-3 · inspect motor and screw after overload', 'MNT-0087', 'Oil mill', 'Breakdown', 'Femi A.', 'Now', 'Open'),
 ('H3 · check cooling pad pump and float', 'MNT-0089', 'Poultry farm', 'Breakdown', 'Amaka F.', 'Now', 'In progress'),
 ('F9 · replace jaw heater, test 40 sachets', 'MNT-0088', 'Koyo 1', 'Planned', 'Ibrahim K.', 'Today', 'In progress'),
 ('CF-102 · backwash the carbon filter', 'MNT-0090', 'Koyo 1', 'Condition', 'Ibrahim K.', 'Today 16:00', 'Open'),
 ('DP-1 · refill antiscalant from MR-0193', 'MNT-0091', 'Koyo 1', 'Planned', 'Ibrahim K.', 'Today', 'Waiting for parts'),
 ('W-2 · bearing check, every 500 h', 'MNT-0085', 'Rice mill', 'Preventive', 'Sule M.', 'Tomorrow', 'Open'),
 ('RO-1 · clean in place', 'MNT-0080', 'Plant B', 'Preventive', 'Chidi O.', '20 Nov', 'Overdue'),
]
JOBS_DONE = [
 ('GEN-1 · 250 h service', 'MNT-0079', 'Koyo 1', 'Preventive', 'Ibrahim K.', '19 Nov', 'Done'),
 ('Color sorter · clean optics', 'MNT-0078', 'Rice mill', 'Preventive', 'Sule M.', '18 Nov', 'Done'),
 ('F2 · replace jaw Teflon', 'MNT-0076', 'Koyo 1', 'Breakdown', 'Ibrahim K.', '16 Nov', 'Done'),
]
PREVENTIVE = [
 ('Generator G-1 service', 'Koyo 1', 'every 250 h', '4 days'), ('Hammer mill screens', 'Poultry farm', 'every 400 t', '6 days'), ('Expeller worms', 'Oil mill', 'every 1,200 h', '11 days'),
 ('Cartridges CF-201 and CF-301', 'Koyo 1', 'every 30 days', '21 days'), ('UV-301 lamp', 'Koyo 1', 'at 9,000 h', '87 days'),
]
STATUS = {'Open': 'blue', 'Closed': 'gray', 'Unacknowledged': 'red', 'Acknowledged': 'gray', 'Cleared': 'amber', 'Escalated': 'red', 'Shelved': 'violet', 'Tripped': 'red', 'Armed': 'green',
          'Running': 'green', 'Completed': 'gray', 'Stopped by trip': 'red', 'In process': 'blue', 'Not started': 'gray', 'Overdue': 'amber', 'In progress': 'blue', 'Waiting for parts': 'amber', 'Done': 'green',
          'Unplanned': 'gray', 'Planned': 'violet', 'Needs a reason': 'amber'}
KOYO = lambda rows, i: [r for r in rows if r[i] == 'Koyo 1']
