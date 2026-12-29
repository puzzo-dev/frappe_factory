"""Build every board: python3 build_all.py  (raw/ = what the builders draw, ../boards/ = the finished boards)."""
import subprocess, sys, glob, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
ORDER = ['s_lists.py', 'p_lists.py', 'p_records.py', 's_main.py', 's_industry.py', 'p_home.py', 's_resources.py', 'p_resstates.py', 'p_plantstates.py', 's_trends.py', 's_devices.py', 's_flow.py', 's_symbols.py', 's_alarmdefs.py', 's_addplant.py', 's_layout.py', 's_layout_util.py', 's_layouts_ind.py',
         's_settings.py', 's_units.py', 's_company.py', 's_company2.py', 's_edge.py', 's_kiosk.py', 's_screens.py', 's_positions.py', 's_levels.py', 's_states.py', 'p_mobile.py']
for f in ORDER:
    if not os.path.exists(f): print('skip', f); continue
    r = subprocess.run([sys.executable, f], capture_output=True, text=True)
    if r.returncode: print('ERR', f, r.stderr[-600:])
    if 'FAILED: [' in r.stdout and 'FAILED: []' not in r.stdout: print(f, r.stdout[r.stdout.index('FAILED'):][:900])
print(subprocess.run([sys.executable, 'kit.py'], capture_output=True, text=True).stdout)
