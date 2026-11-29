#!/bin/bash
# Corredor de lotes del LOTE 17 (2026-11-29).
# La banda son los casos cuyo CUERPO toca el visor, la medicion, el Simpson, las areas, el
# cajon Doppler, la orientacion, el circulo visor<->app, los campos del VI y de la AI, o
# limpiarCampos. Seleccionados por el PATRON de su propio cuerpo y no a ojo.
# Mata el Chrome huerfano despues de cada lote: esta tanda pago que sin eso una corrida tarda
# minutos y se lee igual que un cuelgue.
cd "$(dirname "$0")/.." || exit 1
DESDE=${LOTE_DESDE:-1}; HASTA=${LOTE_HASTA:-11}
echo "md5 al abrir: $(md5 -q index.html)"
if [ $DESDE -le 1 ] && [ 1 -le $HASTA ]; then
  echo "===== LOTE 1 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-28,TC-29,TC-453,TC-454,TC-455,TC-456,TC-458,TC-459,TC-460,TC-462,TC-463,TC-461,TC-30,TC-32,TC-465,TC-45,TC-58,TC-107,TC-117,TC-118,TC-132,TC-140,TC-GR-06,TC-159,TC-165,TC-256,TC-257,TC-265,TC-264,TC-263,TC-262,TC-261,TC-260,TC-177,TC-179,TC-181,TC-182,TC-184,TC-185,TC-186,TC-187,TC-188,TC-189,TC-190,TC-191 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 2 ] && [ 2 -le $HASTA ]; then
  echo "===== LOTE 2 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-192,TC-193,TC-194,TC-195,TC-196,TC-197,TC-198,TC-199,TC-200,TC-201,TC-202,TC-203,TC-204,TC-205,TC-206,TC-207,TC-208,TC-217,TC-218,TC-226,TC-227,TC-229,TC-234,TC-235,TC-236,TC-237,TC-239,TC-240,TC-244,TC-242,TC-241,TC-245,TC-246,TC-248,TC-249,TC-250,TC-251,TC-228,TC-270,TC-271,TC-273,TC-277,TC-279,TC-280,TC-281 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 3 ] && [ 3 -le $HASTA ]; then
  echo "===== LOTE 3 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-284,TC-286,TC-287,TC-288,TC-290,TC-289,TC-294,TC-299,TC-301,TC-295,TC-296,TC-297,TC-298,TC-311,TC-312,TC-314,TC-316,TC-317,TC-318,TC-329,TC-328,TC-326,TC-319,TC-320,TC-339,TC-340,TC-359,TC-369,TC-371,TC-379,TC-386,TC-388,TC-393,TC-407,TC-416,TC-421,TC-422,TC-424,TC-426,TC-430,TC-446,TC-448,TC-450,TC-451,TC-466 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 4 ] && [ 4 -le $HASTA ]; then
  echo "===== LOTE 4 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-467,TC-468,TC-470,TC-471,TC-472,TC-473,TC-474,TC-475,TC-476,TC-477,TC-478,TC-479,TC-480,TC-481,TC-482,TC-483,TC-484,TC-485,TC-486,TC-488,TC-487,TC-489,TC-490,TC-491,TC-492,TC-493,TC-494,TC-495,TC-496,TC-500,TC-501,TC-502,TC-504,TC-505,TC-506,TC-507,TC-509,TC-511,TC-513,TC-514,TC-516,TC-517,TC-520,TC-521,TC-534 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 5 ] && [ 5 -le $HASTA ]; then
  echo "===== LOTE 5 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-536,TC-538,TC-539,TC-543,TC-546,TC-547,TC-548,TC-549,TC-551,TC-552,TC-553,TC-554,TC-555,TC-556,TC-557,TC-559,TC-560,TC-561,TC-562,TC-563,TC-564,TC-565,TC-566,TC-567,TC-569,TC-570,TC-571,TC-572,TC-573,TC-574,TC-575,TC-576,TC-577,TC-578,TC-579,TC-580,TC-581,TC-582,TC-583,TC-584,TC-585,TC-586,TC-587,TC-588,TC-589 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 6 ] && [ 6 -le $HASTA ]; then
  echo "===== LOTE 6 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-590,TC-591,TC-592,TC-593,TC-594,TC-595,TC-596,TC-597,TC-598,TC-599,TC-600,TC-601,TC-602,TC-603,TC-604,TC-605,TC-606,TC-607,TC-615,TC-616,TC-617,TC-618,TC-613,TC-614,TC-631,TC-632,TC-623,TC-626,TC-636,TC-649,TC-653,TC-654,TC-662,TC-667,TC-675,TC-676,TC-679,TC-681,TC-682,TC-685,TC-686,TC-687,TC-688,TC-689,TC-690 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 7 ] && [ 7 -le $HASTA ]; then
  echo "===== LOTE 7 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-691,TC-692,TC-693,TC-694,TC-695,TC-696,TC-697,TC-698,TC-699,TC-700,TC-701,TC-702,TC-703,TC-704,TC-705,TC-707,TC-708,TC-709,TC-710,TC-711,TC-712,TC-713,TC-714,TC-715,TC-716,TC-717,TC-718,TC-719,TC-720,TC-721,TC-722,TC-723,TC-724,TC-725,TC-726,TC-727,TC-728,TC-731,TC-732,TC-733,TC-734,TC-738,TC-741,TC-742,TC-743 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 8 ] && [ 8 -le $HASTA ]; then
  echo "===== LOTE 8 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-744,TC-745,TC-746,TC-747,TC-777,TC-783,TC-784,TC-785,TC-786,TC-790,TC-813,TC-814,TC-815,TC-816,TC-817,TC-820,TC-821,TC-825,TC-826,TC-827,TC-828,TC-829,TC-830,TC-831,TC-853,TC-857,TC-859,TC-867,TC-869,TC-870,TC-882,TC-883,TC-884,TC-885,TC-886,TC-887,TC-888,TC-889,TC-890,TC-891,TC-892,TC-893,TC-894,TC-895,TC-896 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 9 ] && [ 9 -le $HASTA ]; then
  echo "===== LOTE 9 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-897,TC-898,TC-899,TC-900,TC-901,TC-902,TC-903,TC-905,TC-906,TC-907,TC-908,TC-909,TC-910,TC-915,TC-927,TC-926,TC-925,TC-928,TC-929,TC-930,TC-931,TC-932,TC-933,TC-934,TC-935,TC-936,TC-937,TC-938,TC-939,TC-940,TC-941,TC-942,TC-943,TC-948,TC-949,TC-950,TC-957,TC-958,TC-977,TC-994,TC-1007,TC-1009,TC-1010,TC-1011,TC-1012 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 10 ] && [ 10 -le $HASTA ]; then
  echo "===== LOTE 10 de 11 (45 casos) ====="
  node scripts/test_clinico.mjs --solo TC-1013,TC-1014,TC-1015,TC-1016,TC-1017,TC-1021,TC-1023,TC-1024,TC-1025,TC-1026,TC-1027,TC-1028,TC-1035,TC-1036,TC-1037,TC-1038,TC-1039,TC-1040,TC-1041,TC-1051,TC-1052,TC-1054,TC-1055,TC-1059,TC-1075,TC-1078,TC-1079,TC-1080,TC-1082,TC-1083,TC-1084,TC-1085,TC-1086,TC-1087,TC-1088,TC-1089,TC-1090,TC-1091,TC-1092,TC-1093,TC-1094,TC-1095,TC-1096,TC-1097,TC-1098 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
if [ $DESDE -le 11 ] && [ 11 -le $HASTA ]; then
  echo "===== LOTE 11 de 11 (3 casos) ====="
  node scripts/test_clinico.mjs --solo TC-1099,TC-1100,TC-1101 2>&1 | grep -E "^  TC-|^      |RESULTADO"
  pkill -f "remote-debugging-port" >/dev/null 2>&1
  sleep 2
fi
echo "md5 al cerrar: $(md5 -q index.html)"
