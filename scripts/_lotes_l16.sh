#!/bin/bash
# Corredor de lotes del lote 16 (2026-11-29).
# La banda son los casos cuyo CUERPO toca el visor, la medicion, el cajon Doppler o la
# orientacion, seleccionados por el patron de su propio cuerpo y no a ojo.
# Mata el Chrome huerfano despues de cada lote: sin eso se acumulan y el lote 7 tarda una hora.
cd "$(dirname "$0")/.." || exit 1
DESDE=${LOTE_DESDE:-1}; HASTA=${LOTE_HASTA:-6}
TOPE=${TOPE_SEG:-900}
echo "md5 al abrir: $(md5 -q index.html)"
if [ $DESDE -le 1 ] && [ 1 -le $HASTA ]; then
  echo "===== LOTE 1 de 6 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-59,TC-120,TC-124,TC-130,TC-132,TC-134,TC-168,TC-171,TC-172,TC-256,TC-257,TC-264,TC-263,TC-262,TC-181,TC-182,TC-186,TC-187,TC-188,TC-189,TC-190,TC-191,TC-192,TC-193,TC-194,TC-195,TC-196,TC-197,TC-198,TC-199,TC-200,TC-201,TC-202,TC-203,TC-204,TC-205,TC-206,TC-207,TC-208,TC-212,TC-218,TC-225,TC-226,TC-227,TC-229 2>&1 | grep -E "^  TC-|RESULTADO"
  pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
  sleep 1
fi
if [ $DESDE -le 2 ] && [ 2 -le $HASTA ]; then
  echo "===== LOTE 2 de 6 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-235,TC-236,TC-237,TC-239,TC-240,TC-244,TC-242,TC-241,TC-245,TC-246,TC-247,TC-248,TC-249,TC-250,TC-251,TC-228,TC-270,TC-271,TC-298,TC-335,TC-322,TC-333,TC-471,TC-472,TC-474,TC-476,TC-479,TC-480,TC-481,TC-491,TC-492,TC-493,TC-494,TC-495,TC-498,TC-499,TC-500,TC-501,TC-502,TC-504,TC-505,TC-506,TC-507,TC-511,TC-512 2>&1 | grep -E "^  TC-|RESULTADO"
  pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
  sleep 1
fi
if [ $DESDE -le 3 ] && [ 3 -le $HASTA ]; then
  echo "===== LOTE 3 de 6 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-519,TC-522,TC-527,TC-528,TC-529,TC-532,TC-533,TC-534,TC-535,TC-537,TC-540,TC-544,TC-545,TC-546,TC-547,TC-548,TC-551,TC-552,TC-556,TC-557,TC-561,TC-563,TC-564,TC-565,TC-570,TC-573,TC-589,TC-592,TC-593,TC-594,TC-597,TC-601,TC-602,TC-604,TC-611,TC-617,TC-622,TC-628,TC-629,TC-630,TC-624,TC-627,TC-637,TC-640,TC-641 2>&1 | grep -E "^  TC-|RESULTADO"
  pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
  sleep 1
fi
if [ $DESDE -le 4 ] && [ 4 -le $HASTA ]; then
  echo "===== LOTE 4 de 6 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-652,TC-654,TC-655,TC-659,TC-662,TC-663,TC-664,TC-665,TC-670,TC-674,TC-679,TC-690,TC-696,TC-697,TC-698,TC-712,TC-724,TC-741,TC-760,TC-762,TC-754,TC-756,TC-766,TC-775,TC-776,TC-779,TC-825,TC-826,TC-833,TC-842,TC-853,TC-857,TC-867,TC-869,TC-882,TC-883,TC-884,TC-885,TC-886,TC-887,TC-888,TC-889,TC-890,TC-891,TC-892 2>&1 | grep -E "^  TC-|RESULTADO"
  pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
  sleep 1
fi
if [ $DESDE -le 5 ] && [ 5 -le $HASTA ]; then
  echo "===== LOTE 5 de 6 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-893,TC-894,TC-895,TC-896,TC-897,TC-898,TC-899,TC-900,TC-901,TC-902,TC-903,TC-905,TC-906,TC-907,TC-908,TC-909,TC-910,TC-917,TC-926,TC-924,TC-922,TC-921,TC-945,TC-947,TC-954,TC-955,TC-957,TC-958,TC-976,TC-977,TC-1005,TC-1007,TC-1008,TC-1009,TC-1010,TC-1011,TC-1012,TC-1013,TC-1014,TC-1015,TC-1016,TC-1017,TC-1018,TC-1021,TC-1023 2>&1 | grep -E "^  TC-|RESULTADO"
  pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
  sleep 1
fi
if [ $DESDE -le 6 ] && [ 6 -le $HASTA ]; then
  echo "===== LOTE 6 de 6 (30 casos) ====="
  node scripts/test_clinico.mjs --solo TC-1024,TC-1025,TC-1026,TC-1027,TC-1028,TC-1032,TC-1033,TC-1044,TC-1047,TC-1058,TC-1066,TC-1074,TC-1075,TC-1077,TC-1078,TC-1079,TC-1080,TC-1083,TC-1084,TC-1085,TC-1086,TC-1087,TC-1088,TC-1090,TC-1091,TC-1092,TC-1093,TC-1094,TC-1095,TC-1096 2>&1 | grep -E "^  TC-|RESULTADO"
  pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
  sleep 1
fi
echo "===== TC-753 (el sello del pie contra lo que CLAUDE.md publica) ====="
node scripts/test_clinico.mjs --solo TC-753 2>&1 | grep -E "^  TC-|RESULTADO"
pkill -f "remote-debugging-port=0 --user-data" >/dev/null 2>&1
echo "md5 al cerrar: $(md5 -q index.html)"
