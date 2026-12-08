// Cricket 07 (cricket07.dhaiwat.com): rename all 18 national squads (360 players) to current players and
// set each one's batting hand, bowling style and skills. Generated from national-squads-2026-v2.csv.
// Alias copy: same as all-nations-2026-v2.js, but 61 players (Australia, England, India, Babar Azam) show alias names.
//
// How to use: open https://cricket07.dhaiwat.com/ and wait for the home screen (the game must be fully
// downloaded, and not started). Open the console (Cmd+Option+J in Chrome), paste this whole file, press
// Enter, then reload the page.
//
// What it does: edits the player database (Data/data.gob -> 113964e05e69ab31d264fb8f15c58e5c.cdf,
// RefPack-compressed, 360-byte records from byte 8). Each change is made by record row, not by name,
// because some aliases repeat (S.Jones, G.Smith); the script first checks the row still holds the old
// alias. Per record: bytes 0-15 = name, 128 low nibble = bowling style, 129 bit 0 = left-handed bat,
// 129 bit 1 = left arm, 118 bits 1 and 7 = spinner. v2: players sit in slots matching their role and keep that record's
// own skills (so the batting order follows the original game); the rest copy skills from a "donor" record of the original
// game with the same role and a matching level: bytes 96-127 (batting, bowling and fielding skills as
// 6-bit values packed five to a 32-bit word, stamina, batting position and aggression), the high
// nibble of 128 (bowling aggression), bits 2-7 of 129 (fielding position, incl. keeper), 130-131
// (fielding position, speed) and 132 (catching). Career figures and faces stay with the slot.
// The file is recompressed into its existing slot so data.gob keeps its size and is not downloaded
// again. The original bytes are kept in OPFS as "c07-names-backup.bin" (shared with the India scripts,
// so every run starts from the game's own file and replaces any earlier rename).
//
// Undo: run this file with UNDO = true below, then reload.

(async () => {
  const UNDO = false;

  const CDF = '113964e05e69ab31d264fb8f15c58e5c.cdf';
  const BACKUP = 'c07-names-backup.bin';
  const BOWL = { RLEG: 0, LWRIST: 1, ROFF: 2, LORTH: 3, LM: 4, RM: 5, LFM: 6, RFM: 7, LF: 8, RF: 9 };
  // [record row, old alias, new name (max 15 characters), bat 'R'|'L', bowling style, skill donor row]
  const PLAYERS = [
    [1089, "A.Gilchrist"     , "A.Karey"         , 'L', 'ROFF', 1089],  // Australia 1 WK T2, skills from A.Gilchrist (own record)
    [1065, "S.Katich"        , "T.Heed"          , 'L', 'ROFF', 1065],  // Australia 2 BAT T1, skills from S.Katich (own record)
    [ 986, "R.Ponting"       , "S.Smuch"         , 'R', 'RLEG',  986],  // Australia 3 (C) BAT T1, skills from R.Ponting (own record)
    [1013, "D.Martyn"        , "U.Kaja"          , 'L', 'RM', 1013],  // Australia 4 OPEN T2, skills from D.Martyn (own record)
    [ 995, "M.Hussey"        , "J.Weverland"     , 'L', 'LWRIST',  995],  // Australia 5 OPEN T2, skills from M.Hussey (own record)
    [1017, "M.Clarke"        , "M.Labushane"     , 'R', 'RLEG', 1017],  // Australia 6 BAT T1, skills from M.Clarke (own record)
    [ 982, "A.Symonds"       , "C.Greem"         , 'R', 'RFM',  982],  // Australia 7 AR T2, skills from A.Symonds (own record)
    [ 936, "B.Lee"           , "M.Stark"         , 'L', 'LF',  936],  // Australia 8 PACE T1, skills from B.Lee (own record)
    [1073, "J.Gillespie"     , "J.Hazelnut"      , 'L', 'RFM', 1073],  // Australia 9 PACE T1, skills from J.Gillespie (own record)
    [1031, "S.Clark"         , "N.Leon"          , 'R', 'ROFF', 1060],  // Australia 10 SPIN T1, skills from S.Warne
    [1093, "G.McGrath"       , "P.Kummin"        , 'R', 'RF', 1093],  // Australia 11 PACE T1, skills from G.McGrath (own record)
    [ 999, "M.Hayden"        , "J.Frank-Mccgur"  , 'R', 'LM',  999],  // Australia 12 OPEN T2, skills from M.Hayden (own record)
    [1067, "J.Langer"        , "B.Webstein"      , 'R', 'RM', 1067],  // Australia 13 BAT T2, skills from J.Langer (own record)
    [ 923, "P.Jaques"        , "S.Contans"       , 'R', 'RM',  923],  // Australia 14 OPEN T2, skills from P.Jaques (own record)
    [ 928, "B.Hodge"         , "J.English"       , 'R', 'ROFF', 1079],  // Australia 15 WK T2, skills from G.Manou
    [1058, "S.Watson"        , "M.Maars"         , 'R', 'RM', 1058],  // Australia 16 AR T1, skills from S.Watson (own record)
    [1060, "S.Warne"         , "S.Johnnyson"     , 'L', 'LF',  768],  // Australia 17 PACE T2, skills from A.Shahzad
    [ 958, "N.Bracken"       , "S.Balund"        , 'R', 'RFM',  958],  // Australia 18 PACE T2, skills from N.Bracken (own record)
    [ 985, "M.Kasprowicz"    , "N.Elles"         , 'R', 'RFM',  985],  // Australia 19 PACE T2, skills from M.Kasprowicz (own record)
    [1070, "S.MacGill"       , "A.Jampa"         , 'R', 'RLEG', 1070],  // Australia 20 SPIN T1, skills from S.MacGill (own record)
    [ 914, "Harman Sakir"    , "Towhid Hridoy"   , 'R', 'RLEG',  914],  // Bangladesh 1 BAT T2, skills from Harman Sakir (own record)
    [ 907, "Jased Omir"      , "Mominul Haque"   , 'L', 'LORTH',  907],  // Bangladesh 2 BAT T2, skills from Jased Omir (own record)
    [ 913, "Habib Beshir"    , "Tanzid Hasan"    , 'L', 'RLEG',  913],  // Bangladesh 3 OPEN T2, skills from Habib Beshir (own record)
    [ 899, "Alik Kapeli"     , "Mehidy Hasan"    , 'R', 'ROFF',  899],  // Bangladesh 4 AR T1, skills from Alik Kapeli (own record)
    [ 903, "Raizin Saleb"    , "Shadman Islam"   , 'L', 'RM',  903],  // Bangladesh 5 OPEN T2, skills from Raizin Saleb (own record)
    [ 915, "Al Sahara"       , "Litton Das"      , 'R', 'RM',  649],  // Bangladesh 6 WK T1, skills from G.Jones
    [ 918, "Khalid Mamed"    , "Najmul Shanto"   , 'L', 'ROFF',  918],  // Bangladesh 7 (C) AR T2, skills from Khalid Mamed (own record)
    [ 900, "Khalid Mased"    , "Mushfiqur Rahim" , 'R', 'RFM',  900],  // Bangladesh 8 WK T2, skills from Khalid Mased (own record)
    [ 911, "Mashef Mortaz"   , "Taskin Ahmed"    , 'L', 'RF',  911],  // Bangladesh 9 PACE T1, skills from Mashef Mortaz (own record)
    [ 912, "Abdul Razzik"    , "Rishad Hossain"  , 'R', 'RLEG',  912],  // Bangladesh 10 SPIN T2, skills from Abdul Razzik (own record)
    [ 905, "Tarek Aziq"      , "Mustafizur"      , 'L', 'LFM',  905],  // Bangladesh 11 PACE T1, skills from Tarek Aziq (own record)
    [ 904, "M.Rafike"        , "Nasum Ahmed"     , 'L', 'LORTH',  904],  // Bangladesh 12 SPIN T2, skills from M.Rafike (own record)
    [ 902, "M.Asrafel"       , "Shamim Hossain"  , 'L', 'ROFF',  902],  // Bangladesh 13 AR T2, skills from M.Asrafel (own record)
    [ 908, "Sahirer Hosein"  , "Parvez Emon"     , 'L', 'ROFF',  908],  // Bangladesh 14 OPEN T2, skills from Sahirer Hosein (own record)
    [ 910, "Mandjura Islam"  , "Nahid Rana"      , 'R', 'RF',  910],  // Bangladesh 15 PACE T2, skills from Mandjura Islam (own record)
    [ 906, "Fasal Hoisine"   , "Mahmudul Hasan"  , 'R', 'ROFF',  906],  // Bangladesh 16 BAT T2, skills from Fasal Hoisine (own record)
    [ 917, "Mustafa Rahmin"  , "Khaled Ahmed"    , 'R', 'RFM',  917],  // Bangladesh 17 PACE T2, skills from Mustafa Rahmin (own record)
    [ 901, "Enamil Hake"     , "Taijul Islam"    , 'L', 'LORTH',  901],  // Bangladesh 18 SPIN T2, skills from Enamil Hake (own record)
    [ 909, "Tepash Baisha"   , "Shoriful Islam"  , 'L', 'LFM',  909],  // Bangladesh 19 PACE T2, skills from Tepash Baisha (own record)
    [ 916, "Alenger Kaber"   , "Hasan Mahmud"    , 'R', 'RFM',  916],  // Bangladesh 20 PACE T2, skills from Alenger Kaber (own record)
    [  58, "D.Border"        , "D.Stovell"       , 'R', 'ROFF',   58],  // Bermuda 1 BAT T4, skills from D.Border (own record)
    [  59, "O.Painter"       , "D.Minors"        , 'R', 'RM',   59],  // Bermuda 2 BAT T4, skills from O.Painter (own record)
    [  50, "D.Hampton"       , "S.Smith"         , 'R', 'RM',   50],  // Bermuda 3 OPEN T4, skills from D.Hampton (own record)
    [  57, "A.Staid"         , "T.Fray"          , 'R', 'RM',   57],  // Bermuda 4 (C) BAT T4, skills from A.Staid (own record)
    [  60, "C.Sinclair"      , "T.Manders"       , 'R', 'ROFF',   60],  // Bermuda 5 OPEN T4, skills from C.Sinclair (own record)
    [  51, "J.Turk"          , "S.Mukuddem"      , 'R', 'RM',   51],  // Bermuda 6 AR T4, skills from J.Turk (own record)
    [  44, "D.Mirrors"       , "A.Douglas"       , 'R', 'ROFF',   44],  // Bermuda 7 WK T4, skills from D.Mirrors (own record)
    [  47, "D.Leverkusen"    , "D.Rawlins"       , 'L', 'LORTH',  606],  // Bermuda 8 SPIN T4, skills from J.Brown
    [  54, "K.Herd"          , "D.Richardson"    , 'R', 'RFM',   54],  // Bermuda 9 PACE T4, skills from K.Herd (own record)
    [  48, "R.Staid"         , "D.Leverock"      , 'R', 'LORTH',  335],  // Bermuda 10 SPIN T4, skills from D.Cummings
    [  53, "J.Roberts"       , "D.Borden"        , 'R', 'RFM',   53],  // Bermuda 11 PACE T4, skills from J.Roberts (own record)
    [  62, "H.Durnbull"      , "K.Hurdle"        , 'R', 'RFM',   62],  // Bermuda 12 PACE T4, skills from H.Durnbull (own record)
    [  52, "L.Carne"         , "K.Leverock"      , 'R', 'RM',   52],  // Bermuda 13 AR T4, skills from L.Carne (own record)
    [  55, "C.Frost"         , "J.Tucker"        , 'R', 'RM',   55],  // Bermuda 14 BAT T4, skills from C.Frost (own record)
    [  64, "S.Mukotem"       , "L.Cann"          , 'R', 'RM',   64],  // Bermuda 15 AR T4, skills from S.Mukotem (own record)
    [  63, "I.Romen"         , "C.Smith"         , 'R', 'RLEG',   63],  // Bermuda 16 BAT T4, skills from I.Romen (own record)
    [  45, "D.Morten"        , "I.Romaine"       , 'R', 'RM',   45],  // Bermuda 17 BAT T4, skills from D.Morten (own record)
    [  46, "W.Weight"        , "D.Hemp"          , 'L', 'RM',   46],  // Bermuda 18 BAT T4, skills from W.Weight (own record)
    [  56, "C.Johnson"       , "M.Jones"         , 'R', 'RFM',   56],  // Bermuda 19 PACE T4, skills from C.Johnson (own record)
    [  61, "G.Strathen"      , "S.Outerbridge"   , 'R', 'RM',   61],  // Bermuda 20 OPEN T4, skills from G.Strathen (own record)
    [ 891, "D.Chutney"       , "J.Buttar"        , 'R', 'RFM',  891],  // Canada 1 BAT T3, skills from D.Chutney (own record)
    [ 895, "I.Mahatra"       , "N.Kirton"        , 'L', 'RM',  895],  // Canada 2 BAT T3, skills from I.Mahatra (own record)
    [ 880, "J.Davids"        , "D.Bajwa"         , 'R', 'ROFF',  880],  // Canada 3 (C) AR T3, skills from J.Davids (own record)
    [ 881, "I.Bilworth"      , "Y.Samra"         , 'L', 'ROFF',  881],  // Canada 4 OPEN T3, skills from I.Bilworth (own record)
    [ 887, "H.Dillen"        , "N.Dhaliwal"      , 'R', 'RFM',  887],  // Canada 5 OPEN T3, skills from H.Dillen (own record)
    [ 882, "Z.Sertarti"      , "H.Thaker"        , 'R', 'ROFF',  882],  // Canada 6 BAT T3, skills from Z.Sertarti (own record)
    [ 894, "N.de Grouse"     , "Saad Bin Zafar"  , 'L', 'LORTH',  894],  // Canada 7 BAT T3, skills from N.de Grouse (own record)
    [ 888, "A.Begal"         , "S.Movva"         , 'R', 'RM',  888],  // Canada 8 WK T3, skills from A.Begal (own record)
    [ 897, "A.Paterson"      , "D.Heyliger"      , 'R', 'RFM',  897],  // Canada 9 PACE T3, skills from A.Paterson (own record)
    [ 886, "H.Johnson"       , "K.Sana"          , 'L', 'LFM',  886],  // Canada 10 PACE T3, skills from H.Johnson (own record)
    [ 884, "B.Seabren"       , "S.Sharma"        , 'R', 'ROFF',  884],  // Canada 11 SPIN T3, skills from B.Seabren (own record)
    [ 885, "J.Harrington"    , "J.Davison"       , 'R', 'ROFF',  885],  // Canada 12 BAT T3, skills from J.Harrington (own record)
    [ 879, "N.Ipsen"         , "K.Tathgur"       , 'R', 'ROFF',  879],  // Canada 13 BAT T3, skills from N.Ipsen (own record)
    [ 889, "S.Dhemiran"      , "R.Singh"         , 'R', 'ROFF',  889],  // Canada 14 BAT T3, skills from S.Dhemiran (own record)
    [ 892, "A.Semid"         , "Ansh Patel"      , 'R', 'LWRIST',  892],  // Canada 15 WK T3, skills from A.Semid (own record)
    [ 883, "A.Costingten"    , "U.Bhatti"        , 'L', 'LFM',  883],  // Canada 16 PACE T3, skills from A.Costingten (own record)
    [ 898, "E.Sinathen"      , "H.Osinde"        , 'R', 'RFM',  898],  // Canada 17 PACE T3, skills from E.Sinathen (own record)
    [ 890, "F.Saur"          , "A.Hundal"        , 'R', 'RM',  890],  // Canada 18 BAT T3, skills from F.Saur (own record)
    [ 896, "K.Sandersen"     , "B.Rao"           , 'R', 'RLEG',  896],  // Canada 19 SPIN T3, skills from K.Sandersen (own record)
    [ 893, "Z.Hasein"        , "J.Siddiqui"      , 'R', 'RLEG',  893],  // Canada 20 SPIN T3, skills from Z.Hasein (own record)
    [ 785, "A.Strauss"       , "Z.Krawley"       , 'R', 'LM',  785],  // England 1 OPEN T2, skills from A.Strauss (own record)
    [ 827, "M.Trescothick"   , "J.Moot"          , 'R', 'ROFF',  827],  // England 2 BAT T1, skills from M.Trescothick (own record)
    [ 830, "M.Vaughan"       , "B.Stonkes"       , 'L', 'RFM',  633],  // England 3 (C) AR T1, skills from A.Flinsten
    [ 617, "I.Bell"          , "H.Brawk"         , 'R', 'RM',  617],  // England 4 BAT T1, skills from I.Bell (own record)
    [ 693, "K.Pietersen"     , "B.Dunkett"       , 'L', 'RM',  693],  // England 5 OPEN T1, skills from K.Pietersen (own record)
    [ 622, "A.Flintoff"      , "L.Dawnson"       , 'L', 'LORTH',  622],  // England 6 AR T2, skills from A.Flintoff (own record)
    [ 660, "P.Collingwood"   , "J.Bithal"        , 'L', 'LORTH',  660],  // England 7 AR T2, skills from P.Collingwood (own record)
    [ 649, "G.Jones"         , "J.Battler"       , 'R', 'RM',  649],  // England 8 WK T1, skills from G.Jones (own record)
    [ 582, "A.Giles"         , "S.Basheer"       , 'R', 'ROFF',  582],  // England 9 SPIN T2, skills from A.Giles (own record)
    [ 770, "M.Hoggard"       , "J.Armcher"       , 'R', 'RF',  770],  // England 10 PACE T1, skills from M.Hoggard (own record)
    [ 640, "S.Harmison"      , "M.Bood"          , 'R', 'RF',  640],  // England 11 PACE T1, skills from S.Harmison (own record)
    [ 607, "A.Cook"          , "O.Popi"          , 'R', 'ROFF',  607],  // England 12 BAT T2, skills from A.Cook (own record)
    [ 842, "C.Read"          , "J.Smeet"         , 'R', 'RM',  842],  // England 13 WK T2, skills from C.Read (own record)
    [ 602, "J.Dalrymple"     , "P.Solt"          , 'R', 'ROFF',  602],  // England 14 OPEN T2, skills from J.Dalrymple (own record)
    [ 621, "I.Blackwell"     , "B.Karse"         , 'R', 'RF',  644],  // England 15 PACE T2, skills from G.Napier
    [ 571, "S.Jones"         , "G.Atkeenson"     , 'R', 'RF',  571],  // England 16 PACE T2, skills from S.Jones (own record)
    [ 721, "L.Plunkett"      , "J.Overtan"       , 'R', 'RF',  721],  // England 17 PACE T2, skills from L.Plunkett (own record)
    [ 674, "Sajid Mahmood"   , "J.Tungae"        , 'R', 'RF',  674],  // England 18 PACE T2, skills from Sajid Mahmood (own record)
    [ 804, "M.Panesar"       , "A.Rasheed"       , 'R', 'RLEG',  804],  // England 19 SPIN T1, skills from M.Panesar (own record)
    [ 615, "J.Anderson"      , "M.Patts"         , 'R', 'RFM',  615],  // England 20 PACE T2, skills from J.Anderson (own record)
    [ 534, "G.Gemphir"       , "K.L.Rakul"       , 'R', 'ROFF',  534],  // India 1 BAT T1, skills from G.Gemphir (own record)
    [ 530, "V.Seway"         , "S.Iear"          , 'R', 'RLEG',  530],  // India 2 BAT T2, skills from V.Seway (own record)
    [ 527, "S.Tendehar"      , "R.Sherma"        , 'R', 'ROFF',  527],  // India 3 OPEN T1, skills from S.Tendehar (own record)
    [ 525, "R.Dravia"        , "V.Bholi"         , 'R', 'RM',  525],  // India 4 BAT T1, skills from R.Dravia (own record)
    [ 526, "S.Gungly"        , "S.kill"          , 'R', 'RM',  526],  // India 5 (C) OPEN T1, skills from S.Gungly (own record)
    [ 554, "Yevray Singh"    , "H.Panda"         , 'R', 'RFM',  554],  // India 6 AR T1, skills from Yevray Singh (own record)
    [ 545, "D.Dhenier"       , "R.Panti"         , 'L', 'LORTH',  545],  // India 7 WK T1, skills from D.Dhenier (own record)
    [ 551, "Hurvaj Singh"    , "R.Ashwon"        , 'R', 'ROFF',  551],  // India 8 SPIN T1, skills from Hurvaj Singh (own record)
    [ 536, "A.Agercker"      , "M.Shani"         , 'R', 'RF',  536],  // India 9 PACE T1, skills from A.Agercker (own record)
    [ 558, "Z.Kalm"          , "J.Gumrah"        , 'R', 'RF',  558],  // India 10 PACE T1, skills from Z.Kalm (own record)
    [ 549, "A.Naharem"       , "M.Seeraaj"       , 'R', 'RF',  549],  // India 11 PACE T2, skills from A.Naharem (own record)
    [ 531, "V.Lexingten"     , "Jcb.Jaswal"      , 'L', 'RLEG',  531],  // India 12 OPEN T1, skills from V.Lexingten (own record)
    [ 556, "D.Monika"        , "N.Kunar.Ready"   , 'R', 'RFM',   71],  // India 13 AR T2, skills from T.Josephson
    [ 553, "S.Bengel"        , "R.Jamdeja"       , 'L', 'LORTH',  553],  // India 14 AR T1, skills from S.Bengel (own record)
    [ 544, "M.Keph"          , "A.Potol"         , 'L', 'LORTH',  256],  // India 15 AR T2, skills from P.Harris
    [ 552, "P.Partell"       , "D.Joorail"       , 'R', 'ROFF',  552],  // India 16 WK T2, skills from P.Partell (own record)
    [ 524, "J.Krumble"       , "K.Yadov"         , 'L', 'LWRIST',  524],  // India 17 SPIN T1, skills from J.Krumble (own record)
    [ 543, "M.Kerthick"      , "Y.Chunchal"      , 'R', 'RLEG',  543],  // India 18 SPIN T2, skills from M.Kerthick (own record)
    [ 562, "I.Parthen"       , "H.Kana"          , 'R', 'RFM',  562],  // India 19 PACE T2, skills from I.Parthen (own record)
    [ 541, "L.Balije"        , "Ashdeep Simgh"   , 'L', 'LFM',  541],  // India 20 PACE T2, skills from L.Balije (own record)
    [  69, "N.O'Brin"        , "L.Tucker"        , 'R', 'ROFF',   69],  // Ireland 1 WK T3, skills from N.O'Brin (own record)
    [  85, "W.Peterfold"     , "H.Tector"        , 'R', 'ROFF',   85],  // Ireland 2 BAT T3, skills from W.Peterfold (own record)
    [  80, "E.Joich"         , "A.Balbirnie"     , 'R', 'RM',   80],  // Ireland 3 OPEN T3, skills from E.Joich (own record)
    [  66, "A.Wiete"         , "C.Campher"       , 'R', 'RFM',   66],  // Ireland 4 AR T3, skills from A.Wiete (own record)
    [  74, "P.Gallespe"      , "G.Delany"        , 'R', 'RLEG',   74],  // Ireland 5 AR T3, skills from P.Gallespe (own record)
    [  72, "J.Moltens"       , "T.Tector"        , 'R', 'ROFF',   72],  // Ireland 6 BAT T3, skills from J.Moltens (own record)
    [  76, "K.O'Brin"        , "A.McBrine"       , 'L', 'ROFF',   76],  // Ireland 7 AR T3, skills from K.O'Brin (own record)
    [  86, "K.Carell"        , "P.Stirling"      , 'R', 'ROFF',   86],  // Ireland 8 (C) BAT T1, skills from K.Carell (own record)
    [  70, "A.Bothern"       , "G.Dockrell"      , 'L', 'LORTH',   70],  // Ireland 9 AR T3, skills from A.Bothern (own record)
    [  84, "D.Lendfer-Smyth" , "C.Young"         , 'R', 'RFM',   84],  // Ireland 10 PACE T3, skills from D.Lendfer-Smyth (own record)
    [  78, "A.McCoultry"     , "B.McCarthy"      , 'R', 'RFM',   78],  // Ireland 11 PACE T3, skills from A.McCoultry (own record)
    [  67, "J.Brai"          , "N.Rock"          , 'L', 'LORTH',   67],  // Ireland 12 WK T3, skills from J.Brai (own record)
    [  77, "K.McKernen"      , "M.Adair"         , 'R', 'RFM',   77],  // Ireland 13 AR T3, skills from K.McKernen (own record)
    [  75, "P.Morney"        , "M.Humphreys"     , 'R', 'LORTH',   75],  // Ireland 14 AR T3, skills from P.Morney (own record)
    [  71, "T.Josephson"     , "J.Little"        , 'R', 'LFM',   71],  // Ireland 15 PACE T3, skills from T.Josephson (own record)
    [  79, "E.Mergon"        , "S.Doheny"        , 'R', 'RM',   79],  // Ireland 16 AR T3, skills from E.Mergon (own record)
    [  83, "D.Joich"         , "R.Adair"         , 'R', 'RM',   83],  // Ireland 17 BAT T3, skills from D.Joich (own record)
    [  81, "R.Harris"        , "P.Moor"          , 'R', 'RM',   81],  // Ireland 18 BAT T3, skills from R.Harris (own record)
    [  82, "C.Anderson"      , "G.Hume"          , 'L', 'RFM',   82],  // Ireland 19 BAT T3, skills from C.Anderson (own record)
    [  73, "J.Morney"        , "B.White"         , 'R', 'RLEG',   73],  // Ireland 20 BAT T3, skills from J.Morney (own record)
    [ 505, "D.Ontoya"        , "S.Singh"         , 'R', 'RM',  505],  // Kenya 1 WK T4, skills from D.Ontoya (own record)
    [ 518, "R.Sharmen"       , "Rakep Patel"     , 'R', 'RFM',  518],  // Kenya 2 OPEN T4, skills from R.Sharmen (own record)
    [ 523, "S.Tirol"         , "D.Gondaria"      , 'R', 'ROFF',  523],  // Kenya 3 (C) AR T4, skills from S.Tirol (own record)
    [ 504, "H.Moody"         , "S.Bhudia"        , 'R', 'ROFF',  504],  // Kenya 4 BAT T4, skills from H.Moody (own record)
    [ 519, "B.Paters"        , "P.Sharma"        , 'R', 'LORTH',  519],  // Kenya 5 BAT T4, skills from B.Paters (own record)
    [ 521, "C.Ontoya"        , "Vishil Patel"    , 'L', 'LORTH',  521],  // Kenya 6 SPIN T4, skills from C.Ontoya (own record)
    [ 514, "K.Otto"          , "Rushab Patel"    , 'R', 'RM',  514],  // Kenya 7 WK T4, skills from K.Otto (own record)
    [ 520, "M.Ombert"        , "N.Mugabe"        , 'R', 'ROFF',  520],  // Kenya 8 BAT T4, skills from M.Ombert (own record)
    [ 512, "P.Orten"         , "T.Odoyo"         , 'R', 'RFM',  512],  // Kenya 9 PACE T4, skills from P.Orten (own record)
    [ 515, "M.Saki"          , "P.Langat"        , 'R', 'RFM',  515],  // Kenya 10 PACE T4, skills from M.Saki (own record)
    [ 513, "R.Aquart"        , "L.Ndandason"     , 'R', 'RFM',  513],  // Kenya 11 PACE T4, skills from R.Aquart (own record)
    [ 508, "M.Odenth"        , "N.Hirani"        , 'R', 'ROFF',  508],  // Kenya 12 AR T4, skills from M.Odenth (own record)
    [ 517, "T.Saki"          , "J.Kundi"         , 'R', 'RM',  517],  // Kenya 13 AR T4, skills from T.Saki (own record)
    [ 516, "T.Odenko"        , "Sachin Gill"     , 'R', 'RM',  516],  // Kenya 14 AR T4, skills from T.Odenko (own record)
    [ 507, "A.Bhurma"        , "S.Tikolo"        , 'R', 'ROFF',  507],  // Kenya 15 BAT T4, skills from A.Bhurma (own record)
    [ 509, "J.Alberts"       , "Vraj Patel"      , 'R', 'RFM',  509],  // Kenya 16 PACE T4, skills from J.Alberts (own record)
    [ 511, "A.Lucien"        , "C.Obuya"         , 'R', 'RLEG',  206],  // Kenya 17 SPIN T4, skills from D.Michelson
    [ 522, "A.Jameson"       , "D.Obuya"         , 'R', 'RM',  522],  // Kenya 18 WK T4, skills from A.Jameson (own record)
    [ 506, "L.Osmand"        , "N.Odhiambo"      , 'R', 'RFM',  506],  // Kenya 19 PACE T4, skills from L.Osmand (own record)
    [ 510, "M.Paterson"      , "F.Mutua"         , 'R', 'RM',  510],  // Kenya 20 BAT T4, skills from M.Paterson (own record)
    [ 487, "M.Kraig"         , "Z.Green"         , 'L', 'RM',  487],  // Namibia 1 WK T3, skills from M.Kraig (own record)
    [ 485, "A.Barker"        , "N.Loftie-Eaton"  , 'L', 'ROFF',  485],  // Namibia 2 OPEN T3, skills from A.Barker (own record)
    [ 495, "D.Kelder"        , "J.Kotze"         , 'L', 'ROFF',  495],  // Namibia 3 BAT T3, skills from D.Kelder (own record)
    [ 489, "D.Kurtz"         , "G.Erasmus"       , 'R', 'ROFF',  489],  // Namibia 4 (C) SPIN T3, skills from D.Kurtz (own record)
    [ 490, "B.Murten"        , "J.Smit"          , 'L', 'LFM',  490],  // Namibia 5 BAT T3, skills from B.Murten (own record)
    [ 502, "S.Swanpool"      , "L.Steenkamp"     , 'R', 'RM',  502],  // Namibia 6 OPEN T3, skills from S.Swanpool (own record)
    [ 492, "M.van Scherl"    , "J.Balt"          , 'R', 'ROFF',  492],  // Namibia 7 WK T3, skills from M.van Scherl (own record)
    [ 501, "H.Ludwig"        , "A.Volschenk"     , 'R', 'RM',  501],  // Namibia 8 BAT T3, skills from H.Ludwig (own record)
    [ 498, "G.Snowmen"       , "D.Wiese"         , 'R', 'RFM',  498],  // Namibia 9 PACE T3, skills from G.Snowmen (own record)
    [ 497, "R.van Vulfen"    , "B.Shikongo"      , 'R', 'RFM',  497],  // Namibia 10 PACE T3, skills from R.van Vulfen (own record)
    [ 486, "L.Barker"        , "R.Trumpelmann"   , 'L', 'LFM',  486],  // Namibia 11 PACE T3, skills from L.Barker (own record)
    [ 491, "B.van Road"      , "J.Frylinck"      , 'L', 'LFM',  491],  // Namibia 12 PACE T3, skills from B.van Road (own record)
    [ 488, "J.van der Mair"  , "D.Leicher"       , 'R', 'RM',  488],  // Namibia 13 BAT T3, skills from J.van der Mair (own record)
    [ 496, "S.Barker"        , "M.Heingo"        , 'R', 'RFM',  496],  // Namibia 14 PACE T3, skills from S.Barker (own record)
    [ 484, "B.Katze"         , "J.Brassell"      , 'R', 'RFM',  484],  // Namibia 15 PACE T3, skills from B.Katze (own record)
    [ 499, "L.Lowis"         , "B.Scholtz"       , 'R', 'LORTH',  499],  // Namibia 16 SPIN T3, skills from L.Lowis (own record)
    [ 500, "R.Waters"        , "W.Myburgh"       , 'R', 'RM',  500],  // Namibia 17 OPEN T3, skills from R.Waters (own record)
    [ 493, "J.Glenn-Spitsen" , "M.Kruger"        , 'R', 'RM',  493],  // Namibia 18 BAT T3, skills from J.Glenn-Spitsen (own record)
    [ 503, "G.Cloister"      , "M.van Lingen"    , 'L', 'LM',  503],  // Namibia 19 BAT T3, skills from G.Cloister (own record)
    [ 494, "R.Schwartz"      , "T.Lungameni"     , 'R', 'RFM',  494],  // Namibia 20 PACE T3, skills from R.Schwartz (own record)
    [ 480, "D.van Berg"      , "T.Nidamanuru"    , 'R', 'RM',  480],  // Netherlands 1 BAT T3, skills from D.van Berg (own record)
    [ 477, "J.Keisterberg"   , "B.de Leede"      , 'R', 'RFM',  633],  // Netherlands 2 (C) AR T1, skills from A.Flinsten
    [ 471, "K.van Nordwick"  , "M.O'Dowd"        , 'R', 'RLEG',  471],  // Netherlands 3 OPEN T3, skills from K.van Nordwick (own record)
    [ 463, "B.Zuidreth"      , "Vikramjit Singh" , 'L', 'ROFF',  463],  // Netherlands 4 BAT T3, skills from B.Zuidreth (own record)
    [ 469, "T.de Leighs"     , "S.Engelbrecht"   , 'R', 'ROFF',  469],  // Netherlands 5 AR T3, skills from T.de Leighs (own record)
    [ 470, "L.van Triest"    , "M.Levitt"        , 'R', 'LM',  470],  // Netherlands 6 BAT T3, skills from L.van Triest (own record)
    [ 482, "J.Smiths"        , "S.Edwards"       , 'R', 'RM',  482],  // Netherlands 7 WK T3, skills from J.Smiths (own record)
    [ 475, "E.Schwartz"      , "P.van Meekeren"  , 'R', 'RF',  475],  // Netherlands 8 PACE T3, skills from E.Schwartz (own record)
    [ 483, "A.Rejher"        , "A.Dutt"          , 'R', 'ROFF',  483],  // Netherlands 9 SPIN T3, skills from A.Rejher (own record)
    [ 481, "R.Neiderman"     , "L.van Beek"      , 'R', 'RFM',  481],  // Netherlands 10 PACE T3, skills from R.Neiderman (own record)
    [ 478, "V.Grandview"     , "V.Kingma"        , 'R', 'RFM',  478],  // Netherlands 11 PACE T3, skills from V.Grandview (own record)
    [ 465, "H.Molton"        , "Shariz Ahmad"    , 'R', 'RLEG',  465],  // Netherlands 12 AR T3, skills from H.Molton (own record)
    [ 464, "N.Stratten"      , "T.Pringle"       , 'L', 'LORTH',  464],  // Netherlands 13 BAT T3, skills from N.Stratten (own record)
    [ 479, "R.Schwaben"      , "Z.Lion-Cachet"   , 'R', 'RM',  479],  // Netherlands 14 WK T3, skills from R.Schwaben (own record)
    [ 467, "Aziz Kalm"       , "F.Klaassen"      , 'R', 'LFM',  467],  // Netherlands 15 PACE T3, skills from Aziz Kalm (own record)
    [ 466, "R.Baillie"       , "S.Zulfiqar"      , 'R', 'RLEG',  466],  // Netherlands 16 BAT T3, skills from R.Baillie (own record)
    [ 474, "J.Eisner"        , "R.van der Merwe" , 'L', 'LORTH',  474],  // Netherlands 17 SPIN T3, skills from J.Eisner (own record)
    [ 468, "Z.Achmir"        , "N.Croes"         , 'R', 'ROFF',  336],  // Netherlands 18 WK T3, skills from M.Humphreys
    [ 472, "R.van Osteraich" , "W.Barresi"       , 'R', 'ROFF',  472],  // Netherlands 19 BAT T3, skills from R.van Osteraich (own record)
    [ 476, "S.Goth"          , "K.Klein"         , 'R', 'RFM',  476],  // Netherlands 20 PACE T3, skills from S.Goth (own record)
    [ 440, "J.How"           , "W.Young"         , 'R', 'RM',  440],  // New Zealand 1 OPEN T2, skills from J.How (own record)
    [ 456, "H.Marshall"      , "K.Williamson"    , 'R', 'ROFF',  456],  // New Zealand 2 BAT T1, skills from H.Marshall (own record)
    [ 404, "S.Fleming"       , "T.Latham"        , 'L', 'RM',  404],  // New Zealand 3 (C) BAT T2, skills from S.Fleming (own record)
    [ 403, "P.Fulton"        , "D.Conway"        , 'L', 'RM',  403],  // New Zealand 4 OPEN T1, skills from P.Fulton (own record)
    [ 428, "N.Astle"         , "G.Phillips"      , 'R', 'ROFF',  428],  // New Zealand 5 BAT T1, skills from N.Astle (own record)
    [ 419, "S.Styris"        , "R.Ravindra"      , 'L', 'LORTH',  419],  // New Zealand 6 AR T1, skills from S.Styris (own record)
    [ 426, "J.Oram"          , "N.Smith"         , 'R', 'RFM',  426],  // New Zealand 7 AR T2, skills from J.Oram (own record)
    [ 432, "B.McCullum"      , "T.Blundell"      , 'R', 'RM',  432],  // New Zealand 8 WK T2, skills from B.McCullum (own record)
    [ 436, "D.Vettori"       , "M.Santner"       , 'L', 'LORTH',  436],  // New Zealand 9 SPIN T1, skills from D.Vettori (own record)
    [ 420, "S.Bond"          , "M.Henry"         , 'R', 'RFM',  420],  // New Zealand 10 PACE T1, skills from S.Bond (own record)
    [ 441, "C.Martin"        , "K.Jamieson"      , 'R', 'RFM',  441],  // New Zealand 11 PACE T2, skills from C.Martin (own record)
    [ 450, "M.Sinclair"      , "T.Seifert"       , 'R', 'RM',   92],  // New Zealand 12 WK T2, skills from S.Corley
    [ 418, "L.Vincent"       , "D.Mitchell"      , 'R', 'RM',  418],  // New Zealand 13 BAT T2, skills from L.Vincent (own record)
    [ 430, "R.Taylor"        , "M.Chapman"       , 'L', 'LORTH',  430],  // New Zealand 14 OPEN T2, skills from R.Taylor (own record)
    [ 460, "K.Mills"         , "Z.Foulkes"       , 'R', 'RFM',  460],  // New Zealand 15 PACE T2, skills from K.Mills (own record)
    [ 455, "M.Papps"         , "F.Allen"         , 'R', 'RM',  455],  // New Zealand 16 OPEN T2, skills from M.Papps (own record)
    [ 457, "A.Adams"         , "J.Duffy"         , 'R', 'RFM',  457],  // New Zealand 17 PACE T2, skills from A.Adams (own record)
    [ 449, "M.Mason"         , "L.Ferguson"      , 'R', 'RF',  449],  // New Zealand 18 PACE T2, skills from M.Mason (own record)
    [ 443, "J.Franklin"      , "W.O'Rourke"      , 'R', 'RF',  443],  // New Zealand 19 PACE T2, skills from J.Franklin (own record)
    [ 439, "J.Patel"         , "I.Sodhi"         , 'R', 'RLEG',  439],  // New Zealand 20 SPIN T2, skills from J.Patel (own record)
    [ 372, "Shara Aphred"    , "S.Farhan"        , 'R', 'ROFF',  372],  // Pakistan 1 BAT T2, skills from Shara Aphred (own record)
    [ 373, "Taufeiq Umer"    , "Saim Ayub"       , 'L', 'ROFF',  373],  // Pakistan 2 OPEN T2, skills from Taufeiq Umer (own record)
    [ 400, "Inzemen-ul-Haiq" , "Gante.Ka.King"   , 'R', 'ROFF',  400],  // Pakistan 3 (C) BAT T1, skills from Inzemen-ul-Haiq (own record)
    [ 382, "Mohammed Yosef"  , "Fakhar Zaman"    , 'L', 'ROFF',  382],  // Pakistan 4 OPEN T1, skills from Mohammed Yosef (own record)
    [ 399, "Yonas Khan"      , "Saud Shakeel"    , 'L', 'LORTH',  399],  // Pakistan 5 BAT T2, skills from Yonas Khan (own record)
    [ 376, "Abdel Razzeq"    , "Faheem Ashraf"   , 'L', 'RFM',  376],  // Pakistan 6 AR T2, skills from Abdel Razzeq (own record)
    [ 359, "Kemran Akmel"    , "M.Rizwan"        , 'R', 'RM',  359],  // Pakistan 7 WK T1, skills from Kemran Akmel (own record)
    [ 379, "Mahmood Sani"    , "Shaheen Afridi"  , 'L', 'LF',  379],  // Pakistan 8 PACE T1, skills from Mahmood Sani (own record)
    [ 393, "Nevid-ul-Heq"    , "Haris Rauf"      , 'R', 'RF',  393],  // Pakistan 9 PACE T1, skills from Nevid-ul-Heq (own record)
    [ 364, "Shadid Akhti"    , "Naseem Shah"     , 'R', 'RF',  364],  // Pakistan 10 PACE T1, skills from Shadid Akhti (own record)
    [ 370, "Danis Kenaria"   , "Sajid Khan"      , 'R', 'ROFF',  370],  // Pakistan 11 SPIN T2, skills from Danis Kenaria (own record)
    [ 367, "Shahid Melik"    , "Khushdil Shah"   , 'L', 'LORTH',  367],  // Pakistan 12 AR T2, skills from Shahid Melik (own record)
    [ 389, "Azher Mohammad"  , "Salman Agha"     , 'R', 'ROFF',  389],  // Pakistan 13 AR T2, skills from Azher Mohammad (own record)
    [ 386, "Asin Kermel"     , "Kamran Ghulam"   , 'R', 'LORTH',  386],  // Pakistan 14 BAT T2, skills from Asin Kermel (own record)
    [ 383, "Mohammod Hafiz"  , "M.Haris"         , 'R', 'LORTH',  383],  // Pakistan 15 OPEN T2, skills from Mohammod Hafiz (own record)
    [ 378, "Imran Ferquat"   , "Imam-ul-Haq"     , 'L', 'RLEG',  378],  // Pakistan 16 OPEN T2, skills from Imran Ferquat (own record)
    [ 365, "Sarja Muchte"    , "Abrar Ahmed"     , 'R', 'RLEG',  365],  // Pakistan 17 SPIN T2, skills from Sarja Muchte (own record)
    [ 396, "Yesir Hemad"     , "Shan Masood"     , 'L', 'RM',  396],  // Pakistan 18 BAT T2, skills from Yesir Hemad (own record)
    [ 368, "Salmen Buetts"   , "A.Shafique"      , 'R', 'ROFF',  368],  // Pakistan 19 OPEN T2, skills from Salmen Buetts (own record)
    [ 375, "Umhar Gel"       , "Hasan Ali"       , 'R', 'RFM',  375],  // Pakistan 20 PACE T2, skills from Umhar Gel (own record)
    [ 108, "S.Haynes"        , "O.Hairs"         , 'L', 'ROFF',  108],  // Scotland 1 BAT T3, skills from S.Haynes (own record)
    [  88, "D.Lockyear"      , "M.Jones"         , 'R', 'RM',   88],  // Scotland 2 OPEN T3, skills from D.Lockyear (own record)
    [  93, "R.Watkins"       , "M.Leask"         , 'R', 'ROFF',   93],  // Scotland 3 AR T1, skills from R.Watkins (own record)
    [ 116, "C.Walters"       , "R.Berrington"    , 'R', 'RM',  116],  // Scotland 4 (C) AR T3, skills from C.Walters (own record)
    [ 101, "F.West"          , "G.Munsey"        , 'L', 'RM',  101],  // Scotland 5 OPEN T3, skills from F.West (own record)
    [ 111, "C.Ellis"         , "B.McMullen"      , 'R', 'RM',  111],  // Scotland 6 AR T3, skills from C.Ellis (own record)
    [ 102, "C.Carr"          , "F.McCreath"      , 'R', 'RM',  102],  // Scotland 7 BAT T3, skills from C.Carr (own record)
    [  92, "S.Corley"        , "C.Tear"          , 'R', 'RM',   92],  // Scotland 8 WK T3, skills from S.Corley (own record)
    [  95, "B.Malone"        , "M.Watt"          , 'L', 'LORTH',   95],  // Scotland 9 AR T3, skills from B.Malone (own record)
    [  98, "B.Amin"          , "B.Wheal"         , 'R', 'RF',   98],  // Scotland 10 PACE T3, skills from B.Amin (own record)
    [ 104, "P.Higgins"       , "B.Currie"        , 'R', 'LFM',  104],  // Scotland 11 PACE T3, skills from P.Higgins (own record)
    [ 122, "I.Stead"         , "C.Greaves"       , 'R', 'RLEG',  122],  // Scotland 12 AR T3, skills from I.Stead (own record)
    [ 123, "M.Smitts"        , "H.Tahir"         , 'R', 'LORTH',  123],  // Scotland 13 SPIN T3, skills from M.Smitts (own record)
    [ 124, "M.Scott"         , "M.Cross"         , 'R', 'RM',  124],  // Scotland 14 WK T3, skills from M.Scott (own record)
    [ 100, "A.Sharif"        , "J.Jarvis"        , 'R', 'RM',  100],  // Scotland 15 AR T3, skills from A.Sharif (own record)
    [ 105, "J.Singh"         , "C.Cassell"       , 'R', 'RFM',  105],  // Scotland 16 PACE T3, skills from J.Singh (own record)
    [ 121, "J.Biggs"         , "S.Sharif"        , 'R', 'RFM',  121],  // Scotland 17 PACE T3, skills from J.Biggs (own record)
    [ 119, "J.Keegan"        , "T.Mackintosh"    , 'R', 'RM',  119],  // Scotland 18 WK T3, skills from J.Keegan (own record)
    [ 107, "P.Cameron"       , "G.Main"          , 'R', 'RFM',  107],  // Scotland 19 PACE T3, skills from P.Cameron (own record)
    [ 106, "G.Gidler"        , "C.Sole"          , 'R', 'RF',  106],  // Scotland 20 PACE T3, skills from G.Gidler (own record)
    [ 271, "B.Dippenaar"     , "T.Stubbs"        , 'R', 'ROFF',  271],  // South Africa 1 BAT T2, skills from B.Dippenaar (own record)
    [ 301, "G.Smith"         , "T.Bavuma"        , 'R', 'RM',  301],  // South Africa 2 (C) OPEN T1, skills from G.Smith (own record)
    [ 282, "J.Kallis"        , "K.Maharaj"       , 'R', 'LORTH',  282],  // South Africa 3 AR T1, skills from J.Kallis (own record)
    [ 279, "H.Gibbs"         , "A.Markram"       , 'R', 'ROFF',  279],  // South Africa 4 OPEN T1, skills from H.Gibbs (own record)
    [ 317, "J.Rudolph"       , "D.Brevis"        , 'R', 'RLEG',  317],  // South Africa 5 BAT T2, skills from J.Rudolph (own record)
    [ 342, "A.de Villiers"   , "R.Rickelton"     , 'L', 'RLEG',  203],  // South Africa 6 WK T2, skills from C.Barries
    [ 314, "A.Hall"          , "W.Mulder"        , 'R', 'RFM',  314],  // South Africa 7 AR T2, skills from A.Hall (own record)
    [ 276, "M.Boucher"       , "Q.de Kock"       , 'L', 'RM',  276],  // South Africa 8 WK T1, skills from M.Boucher (own record)
    [ 259, "S.Pollock"       , "M.Jansen"        , 'L', 'LF',  259],  // South Africa 9 PACE T1, skills from S.Pollock (own record)
    [ 310, "N.Boje"          , "S.Muthusamy"     , 'L', 'LORTH',  310],  // South Africa 10 AR T2, skills from N.Boje (own record)
    [ 353, "M.Ntini"         , "K.Rabada"        , 'L', 'RF',  353],  // South Africa 11 PACE T1, skills from M.Ntini (own record)
    [ 341, "L.Bosman"        , "K.Verreynne"     , 'R', 'RM',   92],  // South Africa 12 WK T2, skills from S.Corley
    [ 263, "A.Prince"        , "D.Bedingham"     , 'R', 'LORTH',  263],  // South Africa 13 BAT T2, skills from A.Prince (own record)
    [ 291, "J.Kemp"          , "C.Bosch"         , 'R', 'RFM',  291],  // South Africa 14 AR T2, skills from J.Kemp (own record)
    [ 320, "R.Telemachus"    , "K.Maphaka"       , 'L', 'LF',  320],  // South Africa 15 PACE T2, skills from R.Telemachus (own record)
    [ 284, "H.Amla"          , "T.de Zorzi"      , 'L', 'RLEG',  284],  // South Africa 16 BAT T2, skills from H.Amla (own record)
    [ 329, "J.van der Wath"  , "S.Harmer"        , 'R', 'ROFF',  635],  // South Africa 17 SPIN T2, skills from G.Scott
    [ 358, "C.Langeveldt"    , "L.Ngidi"         , 'R', 'RF',  358],  // South Africa 18 PACE T2, skills from C.Langeveldt (own record)
    [ 318, "A.Nel"           , "N.Burger"        , 'L', 'LF',  318],  // South Africa 19 PACE T2, skills from A.Nel (own record)
    [ 327, "D.Steyn"         , "G.Coetzee"       , 'R', 'RF',  327],  // South Africa 20 PACE T2, skills from D.Steyn (own record)
    [ 239, "S.Joyusupra"     , "P.Nissanka"      , 'R', 'LORTH',  239],  // Sri Lanka 1 OPEN T1, skills from S.Joyusupra (own record)
    [ 237, "M.Athrapatta"    , "D.de Silva"      , 'R', 'ROFF',  237],  // Sri Lanka 2 (C) OPEN T2, skills from M.Athrapatta (own record)
    [ 243, "M.Jayawanderer"  , "Kamindu Mendis"  , 'L', 'ROFF',  243],  // Sri Lanka 3 BAT T1, skills from M.Jayawanderer (own record)
    [ 249, "R.Arnott"        , "C.Asalanka"      , 'L', 'ROFF',  249],  // Sri Lanka 4 BAT T2, skills from R.Arnott (own record)
    [ 244, "T.Sarraweeda"    , "N.Madushka"      , 'R', 'ROFF',  244],  // Sri Lanka 5 OPEN T2, skills from T.Sarraweeda (own record)
    [ 254, "A.Gonawarria"    , "O.Fernando"      , 'R', 'RM',  254],  // Sri Lanka 6 BAT T2, skills from A.Gonawarria (own record)
    [ 235, "T.Dolston"       , "D.Chandimal"     , 'R', 'ROFF',  235],  // Sri Lanka 7 BAT T2, skills from T.Dolston (own record)
    [ 250, "K.Sangaporra"    , "Kusal Mendis"    , 'R', 'ROFF',  250],  // Sri Lanka 8 WK T1, skills from K.Sangaporra (own record)
    [ 236, "C.Vest"          , "M.Pathirana"     , 'R', 'RF',  236],  // Sri Lanka 9 PACE T1, skills from C.Vest (own record)
    [ 246, "M.Murgalidaron"  , "M.Theekshana"    , 'R', 'ROFF',  246],  // Sri Lanka 10 SPIN T1, skills from M.Murgalidaron (own record)
    [ 245, "L.Malango"       , "D.Madushanka"    , 'R', 'LFM',  245],  // Sri Lanka 11 PACE T2, skills from L.Malango (own record)
    [ 247, "U.Chimena"       , "W.Hasaranga"     , 'R', 'RLEG',  247],  // Sri Lanka 12 AR T1, skills from U.Chimena (own record)
    [ 240, "S.Jaianthi"      , "K.Mishara"       , 'L', 'RM',  738],  // Sri Lanka 13 WK T2, skills from T.Frost
    [ 238, "T.Kandyba"       , "J.Liyanage"      , 'R', 'RM',  238],  // Sri Lanka 14 BAT T2, skills from T.Kandyba (own record)
    [ 252, "F.Marahofra"     , "V.Fernando"      , 'L', 'LFM',  252],  // Sri Lanka 15 PACE T2, skills from F.Marahofra (own record)
    [ 251, "K.Lucaricha"     , "D.Wellalage"     , 'L', 'LORTH',  251],  // Sri Lanka 16 AR T2, skills from K.Lucaricha (own record)
    [ 253, "P.Jarawardon"    , "Kusal Perera"    , 'L', 'LM',  253],  // Sri Lanka 17 WK T2, skills from P.Jarawardon (own record)
    [ 242, "N.Zinzay"        , "A.Fernando"      , 'R', 'RFM',  242],  // Sri Lanka 18 PACE T2, skills from N.Zinzay (own record)
    [ 248, "R.Heathra"       , "P.Jayasuriya"    , 'L', 'LORTH',  248],  // Sri Lanka 19 SPIN T2, skills from R.Heathra (own record)
    [ 241, "D.Ferarri"       , "N.Thushara"      , 'R', 'RFM',  241],  // Sri Lanka 20 PACE T2, skills from D.Ferarri (own record)
    [ 131, "M.Jackson"       , "A.Gous"          , 'R', 'LM',  131],  // USA 1 WK T3, skills from M.Jackson (own record)
    [ 146, "R.Alberts"       , "S.Mukkamala"     , 'R', 'ROFF',  146],  // USA 2 BAT T3, skills from R.Alberts (own record)
    [ 139, "L.Ramen"         , "S.Jahangir"      , 'R', 'ROFF',  139],  // USA 3 OPEN T3, skills from L.Ramen (own record)
    [ 147, "S.Massif"        , "M.Kumar"         , 'R', 'RM',  147],  // USA 4 BAT T3, skills from S.Massif (own record)
    [ 133, "R.Stark"         , "M.Patel"         , 'R', 'ROFF',  133],  // USA 5 (C) BAT T3, skills from R.Stark (own record)
    [ 136, "C.Landreth"      , "S.Jayasuriya"    , 'L', 'ROFF',  136],  // USA 6 AR T3, skills from C.Landreth (own record)
    [ 134, "D.Black"         , "M.Mohsin"        , 'R', 'RM',  134],  // USA 7 PACE T3, skills from D.Black (own record)
    [ 143, "Aziz Ali"        , "S.Krishnamurthi" , 'R', 'RLEG',  143],  // USA 8 AR T3, skills from Aziz Ali (own record)
    [ 141, "T.Roberts"       , "A.Khan"          , 'R', 'RF',  141],  // USA 9 PACE T1, skills from T.Roberts (own record)
    [ 137, "Nazhir Islam"    , "S.van Schalkwyk" , 'R', 'RFM',  137],  // USA 10 PACE T3, skills from Nazhir Islam (own record)
    [ 129, "H.Jackson"       , "S.Netravalkar"   , 'R', 'LFM',  129],  // USA 11 PACE T1, skills from H.Jackson (own record)
    [ 132, "J.Dane"          , "X.Marshall"      , 'R', 'ROFF',  132],  // USA 12 BAT T3, skills from J.Dane (own record)
    [ 144, "Rahmin Zia"      , "T.Patel"         , 'R', 'RLEG',  144],  // USA 13 SPIN T3, skills from Rahmin Zia (own record)
    [ 145, "Z.Aijam"         , "H.Singh"         , 'L', 'LORTH',  145],  // USA 14 SPIN T3, skills from Z.Aijam (own record)
    [ 130, "N.Jerome"        , "N.Kenjige"       , 'R', 'LORTH',  130],  // USA 15 SPIN T3, skills from N.Jerome (own record)
    [ 135, "J.Lang"          , "S.Taylor"        , 'L', 'ROFF',  135],  // USA 16 BAT T3, skills from J.Lang (own record)
    [ 128, "I.Azesham"       , "R.Theron"        , 'R', 'RF',  128],  // USA 17 PACE T3, skills from I.Azesham (own record)
    [ 138, "T.Peters"        , "S.Ranjane"       , 'R', 'RM',  138],  // USA 18 PACE T3, skills from T.Peters (own record)
    [ 140, "S.Connor"        , "J.Singh"         , 'R', 'RM',  140],  // USA 19 BAT T3, skills from S.Connor (own record)
    [ 142, "P.Hunter"        , "E.Hutchinson"    , 'R', 'LFM',  142],  // USA 20 PACE T3, skills from P.Hunter (own record)
    [ 196, "W.Hendricks"     , "E.Lewis"         , 'L', 'ROFF',  196],  // West Indies 1 OPEN T2, skills from W.Hendricks (own record)
    [ 226, "C.Gaist"         , "S.Hetmyer"       , 'L', 'RLEG',  226],  // West Indies 2 BAT T2, skills from C.Gaist (own record)
    [ 178, "B.Lawrence"      , "B.King"          , 'R', 'RM',  178],  // West Indies 3 OPEN T2, skills from B.Lawrence (own record)
    [ 220, "S.Chowdapull"    , "R.Chase"         , 'R', 'ROFF',  982],  // West Indies 4 (C) AR T2, skills from A.Symonds
    [ 212, "R.Sarweth"       , "K.Carty"         , 'R', 'RLEG',  212],  // West Indies 5 BAT T2, skills from R.Sarweth (own record)
    [ 191, "M.Sampson"       , "J.Campbell"      , 'L', 'ROFF',  191],  // West Indies 6 BAT T2, skills from M.Sampson (own record)
    [ 224, "D.Brasco"        , "J.Holder"        , 'R', 'RFM',  224],  // West Indies 7 AR T1, skills from D.Brasco (own record)
    [ 211, "C.Bath"          , "T.Imlach"        , 'R', 'ROFF',  211],  // West Indies 8 WK T2, skills from C.Bath (own record)
    [ 184, "I.Bradley"       , "J.Seales"        , 'R', 'RF',  184],  // West Indies 9 PACE T2, skills from I.Bradley (own record)
    [ 223, "M.Davids"        , "Shamar Joseph"   , 'R', 'RF',  223],  // West Indies 10 PACE T1, skills from M.Davids (own record)
    [ 213, "C.Colbert"       , "G.Motie"         , 'L', 'LORTH',  266],  // West Indies 11 SPIN T2, skills from J.Botha
    [ 210, "R.Paterson"      , "J.Charles"       , 'R', 'RLEG',  396],  // West Indies 12 WK T2, skills from Yesir Hemad
    [ 203, "C.Barries"       , "S.Hope"          , 'R', 'LORTH',  203],  // West Indies 13 WK T1, skills from C.Barries (own record)
    [ 202, "D.Paigen"        , "S.Rutherford"    , 'L', 'RM',  202],  // West Indies 14 BAT T2, skills from D.Paigen (own record)
    [ 229, "S.Johnson"       , "R.Powell"        , 'R', 'RM',  229],  // West Indies 15 BAT T2, skills from S.Johnson (own record)
    [ 179, "N.McLangley"     , "A.Phillip"       , 'R', 'RFM',  179],  // West Indies 16 PACE T2, skills from N.McLangley (own record)
    [ 183, "P.Connors"       , "Alzarri Joseph"  , 'R', 'RF',  183],  // West Indies 17 PACE T1, skills from P.Connors (own record)
    [ 208, "R.Koenigen"      , "K.Roach"         , 'R', 'RFM',  208],  // West Indies 18 PACE T2, skills from R.Koenigen (own record)
    [ 194, "F.Edmonds"       , "R.Shepherd"      , 'R', 'RFM',  194],  // West Indies 19 PACE T2, skills from F.Edmonds (own record)
    [ 234, "T.Borens"        , "M.Forde"         , 'R', 'RFM',  234],  // West Indies 20 PACE T2, skills from T.Borens (own record)
    [ 161, "D.Eberts"        , "C.Ervine"        , 'L', 'ROFF',  161],  // Zimbabwe 1 BAT T3, skills from D.Eberts (own record)
    [ 165, "D.Mariner"       , "B.Bennett"       , 'R', 'ROFF',  165],  // Zimbabwe 2 OPEN T3, skills from D.Mariner (own record)
    [ 172, "M.Varten"        , "B.Curran"        , 'L', 'ROFF',  172],  // Zimbabwe 3 OPEN T3, skills from M.Varten (own record)
    [ 175, "H.Masacket"      , "S.Williams"      , 'L', 'LORTH',  175],  // Zimbabwe 4 BAT T3, skills from H.Masacket (own record)
    [ 151, "B.Teacher"       , "N.Welch"         , 'R', 'ROFF',  151],  // Zimbabwe 5 OPEN T3, skills from B.Teacher (own record)
    [ 167, "E.Chumpara"      , "Sikandar Raza"   , 'R', 'ROFF',  167],  // Zimbabwe 6 AR T1, skills from E.Chumpara (own record)
    [ 173, "H.Struck"        , "B.Muzarabani"    , 'R', 'RF',  173],  // Zimbabwe 7 PACE T1, skills from H.Struck (own record)
    [ 152, "T.Taito"         , "C.Madande"       , 'R', 'ROFF',  152],  // Zimbabwe 8 (C) WK T3, skills from T.Taito (own record)
    [ 156, "A.Bligton"       , "R.Burl"          , 'L', 'RLEG',  156],  // Zimbabwe 9 AR T3, skills from A.Bligton (own record)
    [ 149, "B.Mertels"       , "W.Masakadza"     , 'L', 'LORTH',  149],  // Zimbabwe 10 SPIN T3, skills from B.Mertels (own record)
    [ 155, "C.Mpembi"        , "R.Ngarava"       , 'L', 'LFM',  155],  // Zimbabwe 11 PACE T3, skills from C.Mpembi (own record)
    [ 157, "T.Gipper"        , "D.Myers"         , 'R', 'RM',  157],  // Zimbabwe 12 BAT T3, skills from T.Gipper (own record)
    [ 159, "S.Masterson"     , "J.Gumbie"        , 'R', 'ROFF',  159],  // Zimbabwe 13 OPEN T3, skills from S.Masterson (own record)
    [ 150, "B.Roberts"       , "T.Kamunhukamwe"  , 'R', 'ROFF',  150],  // Zimbabwe 14 OPEN T3, skills from B.Roberts (own record)
    [ 158, "S.Willens"       , "W.Madhevere"     , 'R', 'ROFF',  158],  // Zimbabwe 15 BAT T3, skills from S.Willens (own record)
    [ 166, "M.Nkembi"        , "B.Evans"         , 'R', 'RFM',  166],  // Zimbabwe 16 PACE T3, skills from M.Nkembi (own record)
    [ 153, "T.Paimenger"     , "V.Nyauchi"       , 'R', 'RFM',  153],  // Zimbabwe 17 PACE T3, skills from T.Paimenger (own record)
    [ 168, "P.Utreth"        , "V.Masekesa"      , 'R', 'RLEG',  168],  // Zimbabwe 18 SPIN T3, skills from P.Utreth (own record)
    [ 163, "D.Hound"         , "T.Gwandu"        , 'R', 'RFM',  163],  // Zimbabwe 19 PACE T3, skills from D.Hound (own record)
    [ 154, "T.Murphy"        , "T.Chatara"       , 'R', 'RFM',  154],  // Zimbabwe 20 PACE T3, skills from T.Murphy (own record)
  ];

  // ---- RefPack (EA) decode
  function unpack(s) {
    let p = 2; const big = s[0] & 0x80; if (s[0] & 0x01) p += big ? 4 : 3;
    let n = 0; for (let i = 0; i < (big ? 4 : 3); i++) n = n * 256 + s[p++];
    const out = new Uint8Array(n); let o = 0;
    while (p < s.length) {
      const b0 = s[p++]; let plain = 0, copy = 0, dist = 0;
      if (b0 < 0x80) { const b1 = s[p++]; plain = b0 & 3; dist = ((b0 & 0x60) << 3) + b1 + 1; copy = ((b0 >> 2) & 7) + 3; }
      else if (b0 < 0xC0) { const b1 = s[p++], b2 = s[p++]; plain = b1 >> 6; dist = ((b1 & 0x3f) << 8) + b2 + 1; copy = (b0 & 0x3f) + 4; }
      else if (b0 < 0xE0) { const b1 = s[p++], b2 = s[p++], b3 = s[p++]; plain = b0 & 3; dist = ((b0 & 0x10) << 12) + (b1 << 8) + b2 + 1; copy = ((b0 & 0x0c) << 6) + b3 + 5; }
      else if (b0 < 0xFC) plain = ((b0 & 0x1f) << 2) + 4;
      else { plain = b0 & 3; for (let i = 0; i < plain; i++) out[o++] = s[p++]; break; }
      for (let i = 0; i < plain; i++) out[o++] = s[p++];
      for (let i = 0; i < copy; i++) { out[o] = out[o - dist]; o++; }
    }
    if (o !== n) throw new Error(`RefPack: got ${o} of ${n} bytes`);
    return out;
  }

  // ---- RefPack encode (cost-optimal parse over hash-chain matches)
  function pack(src) {
    const n = src.length, HB = 1 << 17, head = new Int32Array(HB).fill(-1), prev = new Int32Array(n).fill(-1);
    const h = (i) => (((src[i] << 16) ^ (src[i + 1] << 8) ^ src[i + 2]) * 2654435761 >>> 15) & (HB - 1);
    const cls = (L, d) => (d <= 1024 && L >= 3 && L <= 10) ? 2 : (d <= 16384 && L >= 4 && L <= 67) ? 3 : (L >= 5 && L <= 1028) ? 4 : 0;
    const cost = new Float64Array(n + 1).fill(Infinity), from = new Int32Array(n + 1), fl = new Int32Array(n + 1), fd = new Int32Array(n + 1);
    cost[0] = 0;
    for (let i = 0; i < n; i++) {
      const cand = [];
      if (i + 2 < n) {
        let c = head[h(i)], tries = 0, best = 2;
        while (c >= 0 && tries++ < 2048) {
          const d = i - c; if (d > 131072) break;
          // cannot beat the best match so far unless it also matches at that length
          if (src[c + best] !== src[i + best]) { c = prev[c]; continue; }
          let L = 0; const max = Math.min(1028, n - i);
          while (L < max && src[c + L] === src[i + L]) L++;
          if (L > best) { best = L; cand.push([L, d]); if (L === max) break; }
          c = prev[c];
        }
        const x = h(i); prev[i] = head[x]; head[x] = i;
      }
      if (cost[i] + 1 + 1 / 112 < cost[i + 1]) { cost[i + 1] = cost[i] + 1 + 1 / 112; from[i + 1] = i; fl[i + 1] = 0; }
      for (const [Lmax, d] of cand) {
        const Ls = new Set([Lmax, Math.min(Lmax, 10), Math.min(Lmax, 67)]);
        for (let L = 3; L <= Math.min(Lmax, 12); L++) Ls.add(L);
        for (const L of Ls) {
          const cb = cls(L, d); if (!cb) continue;
          if (cost[i] + cb < cost[i + L]) { cost[i + L] = cost[i] + cb; from[i + L] = i; fl[i + L] = L; fd[i + L] = d; }
        }
      }
    }
    const ops = []; for (let j = n; j > 0;) { const i = from[j]; if (fl[j]) ops.push([i, fl[j], fd[j]]); j = i; } ops.reverse();
    const out = [0x10, 0xFB, (n >> 16) & 255, (n >> 8) & 255, n & 255]; let lit = 0;
    const lits = (upto) => { while (upto - lit > 3) { const c = Math.min(112, (upto - lit) & ~3); out.push(0xE0 + ((c - 4) >> 2)); for (let k = 0; k < c; k++) out.push(src[lit + k]); lit += c; } };
    for (const [i, L, dd] of ops) {
      lits(i); const pl = i - lit, d = dd - 1, cb = cls(L, dd);
      if (cb === 2) out.push(((d >> 3) & 0x60) | ((L - 3) << 2) | pl, d & 255);
      else if (cb === 3) out.push(0x80 | (L - 4), (pl << 6) | (d >> 8), d & 255);
      else out.push(0xC0 | ((d >> 12) & 0x10) | (((L - 5) >> 6) & 0x0C) | pl, (d >> 8) & 255, d & 255, (L - 5) & 255);
      for (let k = 0; k < pl; k++) out.push(src[lit + k]); lit = i + L;
    }
    lits(n); const pl = n - lit; out.push(0xFC | pl); for (let k = 0; k < pl; k++) out.push(src[lit + k]);
    return new Uint8Array(out);
  }

  // ---- open data.gob and find the player database in its BIGF directory
  const root = await navigator.storage.getDirectory();
  const game = await root.getDirectoryHandle('c07game').catch(() => { throw new Error('Game not installed in this browser yet.'); });
  await game.getFileHandle('.installed.json').catch(() => { throw new Error('Game download not finished yet. Wait for the home screen.'); });
  const gobH = await (await game.getDirectoryHandle('Data')).getFileHandle('data.gob');
  const gob = await gobH.getFile();
  const headBuf = new Uint8Array(await gob.slice(0, 16).arrayBuffer());
  if (new TextDecoder().decode(headBuf.slice(0, 4)) !== 'BIGF') throw new Error('data.gob is not a BIGF archive.');
  const dirLen = new DataView(headBuf.buffer).getUint32(12, false);
  const dir = new Uint8Array(await gob.slice(0, dirLen).arrayBuffer());
  const dv = new DataView(dir.buffer);
  const count = dv.getUint32(8, false);
  const ents = []; let p = 16;
  for (let i = 0; i < count; i++) {
    const at = p, off = dv.getUint32(p, false), size = dv.getUint32(p + 4, false); p += 8;
    const s = p; while (dir[p]) p++;
    ents.push({ at, off, size, name: new TextDecoder().decode(dir.slice(s, p)) }); p++;
  }
  const e = ents.find((x) => x.name === CDF);
  if (!e) throw new Error(`${CDF} not found in data.gob.`);
  const room = Math.min(...ents.filter((x) => x.off > e.off).map((x) => x.off), gob.size) - e.off;

  async function writeSlot(bytes) {
    if (bytes.length > room) throw new Error(`New file is ${bytes.length} bytes; only ${room} fit. Nothing changed.`);
    const padded = new Uint8Array(Math.max(bytes.length, e.size)); padded.set(bytes);
    const sizeField = new Uint8Array(4); new DataView(sizeField.buffer).setUint32(0, bytes.length, false);
    const w = await gobH.createWritable({ keepExistingData: true });
    await w.write({ type: 'write', position: e.off, data: padded });
    await w.write({ type: 'write', position: e.at + 4, data: sizeField });
    await w.close();
  }

  if (UNDO) {
    const bak = new Uint8Array(await (await (await root.getFileHandle(BACKUP)).getFile()).arrayBuffer());
    unpack(bak);   // sanity check before writing it back
    await writeSlot(bak);
    console.log('Cricket 07: original players restored. Reload the page.');
    return;
  }

  // always edit the game's own file: the backup when an earlier run made one, else data.gob as it is
  const bakH = await root.getFileHandle(BACKUP, { create: true });
  const bakFile = await bakH.getFile();
  const fromBackup = bakFile.size > 0;
  const packed = new Uint8Array(await (fromBackup ? bakFile : gob.slice(e.off, e.off + e.size)).arrayBuffer());
  const db = unpack(packed);
  const dec = new TextDecoder('latin1'), enc = new TextEncoder();

  // check everything first, so a bad entry changes nothing
  for (const [row, alias, name, bat, bowl, donor] of PLAYERS) {
    if (!(donor >= 0 && 8 + donor * 360 + 360 <= db.length)) throw new Error(`Row ${row}: bad donor row ${donor}. Nothing changed.`);
    const i = 8 + row * 360;
    const cur = dec.decode(db.slice(i, i + 16)).split('\0')[0];
    if (cur !== alias) throw new Error(`Row ${row} holds "${cur}", expected "${alias}". Nothing changed.`);
    if (name.length > 15 || /[^\x20-\x7e]/.test(name)) throw new Error(`"${name}": names must be at most 15 plain characters.`);
    if (bat !== 'R' && bat !== 'L') throw new Error(`Row ${row}: bat must be 'R' or 'L'.`);
    if (!(bowl in BOWL)) throw new Error(`Row ${row}: bowl must be one of ${Object.keys(BOWL).join(', ')}.`);
  }

  const orig = db.slice();   // donors are read from the untouched file, since a donor may itself be renamed
  for (const [row, , name, bat, bowl, donor] of PLAYERS) {
    const i = 8 + row * 360, s = 8 + donor * 360;
    db.set(orig.subarray(s + 96, s + 128), i + 96);
    db[i + 128] = orig[s + 128] & 0xF0;
    db[i + 129] = orig[s + 129] & 0xFC;
    db.set(orig.subarray(s + 130, s + 133), i + 130);
    db.fill(0, i, i + 16);
    db.set(enc.encode(name), i);
    const code = BOWL[bowl];
    const spin = code < 4;
    const leftArm = spin ? (code & 1) === 1 : (code & 1) === 0;   // spin codes: odd = left arm; pace codes: even = left arm
    db[i + 128] = (db[i + 128] & 0xF0) | code;
    db[i + 129] = (db[i + 129] & ~3) | (bat === 'L' ? 1 : 0) | (leftArm ? 2 : 0);
    db[i + 118] = spin ? db[i + 118] | 0x82 : db[i + 118] & ~0x82;
  }

  const out = pack(db);
  const check = unpack(out);
  if (check.length !== db.length || check.some((b, k) => b !== db[k])) throw new Error('Compression self-check failed. Nothing changed.');

  // keep the untouched original once, so UNDO and later runs always start from the game's own file
  if (!fromBackup) { const w = await bakH.createWritable(); await w.write(packed); await w.close(); }

  await writeSlot(out);
  console.log(`Cricket 07: ${PLAYERS.length} national players updated (${out.length} of ${room} bytes). Reload the page.`);
})().catch((err) => console.error('Cricket 07 squads:', err.message));
