"""The second at which each Kerotan and GA-KO is shown, from the chapters of one YouTube video.
Video: JK8V9hsuEhs, "All 64 Kerotan and Ga-Ko Locations (With Timestamps)" by akhafasu. Read on 25 December 2026.
One chapter is one area, in story order, and each area holds exactly one frog and one duck."""
ID, BY = 'JK8V9hsuEhs', 'akhafasu'
AT = [('Dremuchij South', 0), ('Dremuchij Swampland', 25), ('Dremuchij North', 57), ('Dolinovodno', 84), ('Rassvet', 118),
      ('Dremuchij East', 156), ('Dremuchij North', 180), ('Dremuchij Swampland', 209), ('Dremuchij South', 236), ('Dolinovodno', 271), ('Rassvet', 288),
      ('Chyornyj Prud', 317), ('Bolshaya Past South', 352), ('Bolshaya Past Base', 384), ('Bolshaya Past Crevice', 412),
      ('Cave Branch', 470), ('Cave', 551), ('Cave Entrance', 586), ('Ponizovje South', 619), ('Ponizovje West', 648), ('Warehouse Exterior', 686), ('Warehouse', 716),
      ('Graniny Gorki South', 755), ('Outside Walls', 786), ('Inside Walls', 818), ('Lab 1F', 853), ('Lab B1 East', 887), ('Lab B1 West', 921),
      ('Svyatogornyj South', 956), ('Svyatogornyj West', 994), ('Svyatogornyj East', 1029), ('Sokrovenno South', 1060), ('Sokrovenno West', 1096), ('Sokrovenno North', 1129),
      ('Krasnogorje Tunnel', 1163), ('Mountain Base', 1199), ('Mountainside', 1236), ('Mountaintop', 1282), ('Behind Ruins', 1319), ('Mountaintop Ruins', 1365),
      ('Underground Tunnel', 1398), ('Groznyj Grad South', 1440), ('Groznyj Grad Northwest', 1485), ('Groznyj Grad Southeast', 1526), ('Torture Room', 1570), ('Groznyj Grad Northeast', 1607),
      ('East Wing', 1690), ('West Wing Corridor', 1727), ('Tikhogornyj', 1785), ('Behind Waterfall', 1829), ('Main Wing', 1866), ('Groznyj Grad', 1888), ('Main Wing B1', 1918),
      ('Runway South', 2040), ('Runway', 2083), ('Runway with the Shagohod', 2161), ('Rail Bridge', 2221), ('Rail Bridge, Shagohod', 2253), ('Rail Bridge North', 2298),
      ('Lazorevo South', 2413), ('Lazorevo North', 2471), ('Zaozyorje West', 2497), ('Zaozyorje East', 2534), ('Rokovoj Bereg', 2551)]


def clip(n):
  """The clip for frog and duck number n. Two of our numbers differ from the video's order: 33 and 34 are swapped, and 52 and 53 share a start."""
  i = {33: 34, 34: 33, 53: 52}.get(n, n)
  return dict(id=ID, at=AT[i - 1][1], by=BY, title='Kerotan and GA-KO in ' + AT[i - 1][0])
