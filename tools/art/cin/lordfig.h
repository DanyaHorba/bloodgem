// Весперіт із бою (../lord/lord.c) для кат-сцен: ті самі форма, пози й матеріали. r.sh кладе їх без камери в /tmp/cin/lord_.h
#pragma once
#include "cin.h"
#include "/tmp/cin/lord_.h"
#define LID 40
// q у системі велетня: стоїть на y=0, дивиться в -z
static void lpose(const char*an,float u){pose(an,u);rig();}
static float lbody(V q){return kmap(q).d;}
