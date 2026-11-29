// Positions use the same metre grid as the bridge and the terrain. The taller
// buildings are sited from overhead imagery and the published 32-storey
// schedule. Across Jiangnan Avenue, Wulong Yangguang steps down the lower slope.
export const hillsideHousing = [
  {site:[2081,1135],size:[38,19],yaw:-.94,floors:32,style:'ridge'},
  {site:[2128,1139],size:[34,19.8],yaw:-.91,floors:32,style:'ridge'},
  {site:[2174,1151],size:[36,18.6],yaw:-.88,floors:32,style:'ridge'},
  {site:[2222,1167],size:[32.5,19.5],yaw:-.91,floors:32,style:'ridge'},
  {site:[2274,1189],size:[36,20],yaw:-.92,floors:32,style:'ridge'},
  {site:[2326,1243],size:[33,18.5],yaw:-.72,floors:32,style:'ridge'},

  {site:[2003,1143],size:[32,24],yaw:-.10,floors:5,style:'pavilion'},
  {site:[2042,1138],size:[24,23],yaw:-.09,floors:4,style:'pavilion'},
  {site:[1984,1467],size:[40,18],yaw:.49,floors:11,style:'garden'},
  {site:[2024,1415],size:[39,18],yaw:.46,floors:17,style:'garden'},
  {site:[2074,1385],size:[37,18],yaw:.44,floors:17,style:'garden'},
  {site:[2125,1357],size:[35,18],yaw:.34,floors:17,style:'garden'},
  {site:[2172,1347],size:[37,18],yaw:.31,floors:17,style:'garden'},
  {site:[2217,1352],size:[38,18],yaw:.28,floors:16,style:'garden'},
  {site:[2266,1370],size:[36,18],yaw:.26,floors:11,style:'garden'},
  {site:[2048,1507],size:[38,18],yaw:.39,floors:11,style:'garden'},
  {site:[2091,1536],size:[37,18],yaw:.36,floors:17,style:'garden'},
  {site:[2129,1501],size:[39,19],yaw:.30,floors:17,style:'garden'},
  {site:[2169,1476],size:[35,18],yaw:.25,floors:18,style:'garden'},
  {site:[2209,1467],size:[38,19],yaw:.24,floors:17,style:'garden'},
  {site:[2272,1449],size:[39,18],yaw:.19,floors:11,style:'garden'},

  // 江南星城 is the more distant group at the bend of 五龙一路.
  {site:[1931,2006],size:[34,20],yaw:.22,floors:24,style:'garden'},
  {site:[1975,1992],size:[36,20],yaw:.17,floors:26,style:'garden'},
  {site:[2028,1975],size:[32,20],yaw:.26,floors:26,style:'garden'},
  {site:[2083,1955],size:[34,20],yaw:.32,floors:24,style:'garden'},
];

export const mappedHousing = [
  ...Array.from({length:9},(_,i)=>[1031898380+i, i===1||i===3?11:8, 'garden']),
  ...Array.from({length:6},(_,i)=>[1184622741+i, i===0||i===5?9:10, 'bridgehead']),
  ...Array.from({length:5},(_,i)=>[1550723624+i, i===4?5:6, 'bridgehead']),
  ...Array.from({length:8},(_,i)=>[1184622733+i, i===4?4:3, 'pavilion']),
  ...Array.from({length:10},(_,i)=>[1535327914+i, i%3===0?6:7, 'garden']),
  [1466143608,2,'bridgehead'],
  [1547606055,2,'pavilion'],
  [1547606056,3,'pavilion'],
];

// The new hospital phases across the street are shown as low background
// structures. The rounded four-storey entrance and the ten-storey ward refer
// to the existing Jiangnan campus.
export const wardId = 1464344954;
export const otherHospital = [[1464344953,5], [1464344955,4], [1535327913,3]];
export const outpatient = {site:[2544,1471],size:[54,27],yaw:.31};

export const streets = [
  [259448238,10.8,true], [397145927,10.8,true], // 江南大道
  [1149948835,10.8,true], [259448240,10.8,true],
  [1472147353,10.8,false], [1472147352,10.8,false],
  [971101013,9.2,true], [971101012,10.4,true], // 医院路、五龙一路
  [563560687,7.1,false], [724142044,7.1,false],
];
