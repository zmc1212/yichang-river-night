// Metres in the Zhenjiang Pavilion grid. OSM outlines locate each lot, while
// the tower setbacks and heights follow oblique photographs of the riverfront.
export const bankId = 968026042;
export const churchId = 1074058774;
export const officeId = 1076764322;
export const longBankPodiumId = 1052497116;

export const towers = [
  {id:968026047,site:[-178.5,-244],size:[21,20],yaw:-.62,floors:11,type:'white'},
  {id:968026044,site:[-127,-238],size:[44,21],yaw:.81,floors:12,type:'white',step:2},
  {id:968026043,site:[-57,-207],size:[29,35],yaw:-.67,floors:13,type:'white',step:2},

  // The angle of the corner tower follows the intersection opposite the bank.
  {id:1052497115,site:[-29,-115],size:[33,40],yaw:-.585,floors:28,type:'corner',lit:true,
    outline:[[-.47,-.52],[.50,-.52],[.50,.10],[.36,.35],[.10,.50],[-.34,.50],[-.51,.17]]},
  {id:longBankPodiumId,site:[13,-74],size:[41,24],yaw:-.53,floors:27,type:'longbank',abovePodium:true},
  {id:longBankPodiumId,site:[47.8,-62],size:[23,24],yaw:-.32,floors:14,type:'curved',step:2,abovePodium:true,lit:true},
  {id:1052655404,site:[80,-238],size:[27,30],yaw:-.67,floors:22,type:'white',step:2},
  {id:1052655405,site:[112,-277],size:[29,29],yaw:-.67,floors:23,type:'deco'},

  // The leftmost river-facing office is modeled separately from these residences.
  {id:1076764320,site:[177,-87],size:[24.8,33.4],yaw:-.438,floors:32,type:'deco',step:2,tone:0},
  {id:1076764318,site:[127.5,-165.9],size:[33,17.5],yaw:-.31,floors:32,type:'deco',step:2,tone:1},
  {id:1076764317,site:[161.2,-155.3],size:[33.3,17.5],yaw:-.31,floors:33,type:'deco',step:2,tone:1},
  {id:1076764319,site:[198.6,-148.4],size:[28.2,22.8],yaw:.03,floors:32,type:'deco',step:2,tone:1},
  {id:1076764314,site:[170,-211],size:[28,23],yaw:-.22,floors:32,type:'deco',step:2,tone:0},
  {id:1076764315,site:[222.7,-197],size:[27,22],yaw:-.22,floors:33,type:'deco',step:1,tone:1},
  {id:1076764316,site:[224,-243],size:[30,17],yaw:-.31,floors:32,type:'deco',step:2,tone:0},
  {id:1076764313,site:[190.5,-254],size:[31.2,16.5],yaw:-.31,floors:33,type:'deco',step:1,tone:1},

  {id:1076764326,site:[219.4,-14.1],size:[21,19],yaw:-.336,floors:11,type:'white',step:2,tone:0},
  {id:1076764327,site:[226.8,-35.1],size:[19,18],yaw:-.337,floors:12,type:'white',step:2,tone:1},
  {id:1076764329,site:[235.7,-62.5],size:[21,17],yaw:-.408,floors:11,type:'white',step:1,tone:1},
  {id:1076764335,site:[261.5,-11.1],size:[22,17],yaw:-.49,floors:11,type:'white',step:2},
  {id:1076764336,site:[285.9,-25.2],size:[19,18],yaw:-.72,floors:12,type:'white',step:2,tone:1},
  {id:1076764341,site:[315.8,.7],size:[22,17],yaw:-.68,floors:10,type:'white',step:1,tone:0},
  {id:1076764343,site:[357.8,-36.8],size:[22,20],yaw:-.45,floors:11,type:'white',step:2,tone:1},
  {id:1076764344,site:[384.4,-45.4],size:[19,19],yaw:-.42,floors:10,type:'white',step:1,tone:0},
];

const remodeled = new Set([bankId,churchId,officeId,1076764321,...towers.map(tower=>tower.id)]);

export function replacesFootprint(id) {
  return remodeled.has(id);
}

export function waterfrontHeight(id) {
  // Lower riverside blocks share a human-scale cornice below the inland towers.
  if(id>=1076764324&&id<=1076764360)return (id%4===0?9:11)*3.10;
  return null;
}
