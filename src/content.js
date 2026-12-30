// Text content. PLACES: the name and note shown when you walk near a spot.
// STOPS: places you can jump to from the map. Coordinates are in metres, see README.
// [name, x, z, radius, note]
export const PLACES=[
['Alma Mater',10,-44,13,'Daniel Chester French, 1903. Campus legend favours whoever first spots the owl in her robes.'],
['Low Memorial Library',10,-82,36,'Charles McKim, 1897. It was the main library until Butler took over in 1934.'],
['Low Plaza',10,-26,24,'The front porch of the campus, with two fountains and a lot of warm granite in spring.'],
['The Sundial',9.6,22.3,9,'Given by the Class of 1885. A 16-ton granite sphere sat on it until it cracked and was taken away in 1946.'],
['College Walk',10,6,125,'West 116th Street, until the university closed it to cars. The trees are lit every December.'],
['Butler Library',10,112,48,'James Gamble Rogers, 1934. Fourteen columns, eight authors, very few free seats.'],
['South Field',10,60,55,'Lou Gehrig hit baseballs here as a student in the 1920s.'],
["St. Paul's Chapel",97,-98,28,'Howells & Stokes, 1907, with tiled Guastavino vaults inside.'],
['Philosophy Hall',110,-57,18,'The Thinker out front is a cast of the Rodin.'],
['Avery Hall',72,-138,22,'Home to one of the great architecture libraries.'],
['Earl Hall',-74,-98,22,'Opened in 1902 as a centre for student life.'],
['Buell Hall',68,-64,15,'Built 1885 for the Bloomingdale Asylum, it predates the campus around it.'],
['Pupin Hall',-50,-284,34,'A 1939 experiment in the basement was the first to split uranium in the United States.'],
['Havemeyer Hall',-76,-196,36,'Chemistry since 1898.'],['Mathematics Hall',-98,-138,22,'One of five buildings occupied in the spring of 1968.'],
['Hamilton Hall',96,36,26,'Columbia College, 1907. Alexander Hamilton (King’s College) stands guard.'],
['Alfred Lerner Hall',-76,122,32,'Bernard Tschumi, 1999. The glass ramps face the lawn.'],
['Uris Hall',10,-205,42,'1964, formerly the business school.'],['Northwest Corner Building',-95,-264,30,'Rafael Moneo, 2010. It spans a gymnasium without touching it.'],
['Dodge Fitness Center',-42,-210,13,'Built underground in 1974 after the plan for a gym in Morningside Park was abandoned. The doors are at the end of this sunken lane.'],['Pupin Plaza',-50,-256,24,'The roof of the gym. The lift in the stone kiosk goes down to it.'],
['Mudd Hall',85,-284,38,'Engineering. The floor you walk in on is not the first floor.'],
['Revson Plaza',145,-60,22,'A lawn on a bridge over Amsterdam Avenue.'],['Jerome Greene Hall',190,-42,34,'The law school.'],
['Barnard College',-195,-100,70,'Founded 1889, directly across Broadway.'],['Riverside Church',-272,-415,66,'Finished in 1930. Its carillon has 74 bells.'],
["Grant's Tomb",-361,-553,50,'General Grant National Memorial, 1897, the largest mausoleum in North America.'],
['St. John the Divine',250,324,105,'Begun in 1892 and still unfinished.'],['Morningside Drive',305,0,40,'The edge of the Heights. Harlem is a long way down.'],
['Pulitzer Hall',-76,32,24,'The journalism school.'],['Kent Hall',96,-19,24,'East Asian languages, and the Starr Library.'],['Dodge Hall',-76,-18,24,'Arts and music, with Miller Theatre below.']];
// Trees inside the gates, placed from the 2024 aerial photo (the city's tree census only covers the streets).
// [x, z, height in metres, kind 0-3]
export const TREES=[[-70,-150,17,0],[-58,-155,15,1],[-52,-146,16,3],[-72,-131,18,0],[-60,-127,16,1],[-50,-123,15,3],[-76,-141,14,1],[-64,-143,13,0],
[-22,-150,13,1],[-25,-131,19,0],[-26.8,-135.6,12,3],[-24,-118,15,1],[-26,-100,14,0],[-27,-84,13,3],[-25,-67,15,1],[-22,-60,12,0],
[45,-150,13,3],[43,-131,16,0],[36.8,-135.6,12,1],[58,-125,14,1],[58,-104,11,3],[58,-90,11,0],[44,-70,14,1],[40,-62,12,3],
[-50,-106,14,0],[-48,-92,13,1],[-56,-86,12,3],[-90,-112,13,1],[-92,-86,13,0],[-66,-74,17,0],[-52,-66,14,3],[-70,-62,13,1],[-65,-48,16,0],
[62,-112,12,1],[118,-104,13,0],[114,-84,12,3],[93,-66.5,15,0],[103,-48,14,1],[80,-45,12,3],[110,-67,13,1],[86,-74,11,0],
[64,50,14,1],[71,58,16,0],[80,52,13,3],[66,72,15,0],[78,80,14,1],[72,100,13,3],[64,104,12,0],[82,97,13,1],[72,120,12,0],[80,124,11,3],
[-62,54,15,0],[-48,58,14,1],[-60,74,16,3],[-46,80,13,0],[-56,84,14,1],[-70,62,12,3],[-60,93,12,1],[-46,95,11,0],
[-45,-261,10,3],[-38,-261,9,1],[-45,-254,10,1],[-38,-254,9,3],[-66,-241.5,8,1],[-37,-241,8,3],[-72,-271.6,5,1],[-39,-272,7,3],
[89.2,-155.8,7,1],[96.2,-147.8,7,3],[89.2,-139.8,7,1],[96.2,-131.8,7,3],[89.2,-123.8,7,1],[145,-70,8,1],[145,-52,8,3]];
export const STOPS=[['College Walk',10,6,0],['South Field',10,60,0],['Butler Library',10,103,3.14],['Low Plaza',10,-22,0],['Behind Low',10,-140,0],['Avery Court',95,-138,0],['Revson Plaza',145,-61,1.57],['Pupin Plaza',-54,-248,0],['Dodge gym',-41.8,-208,0],['Barnard gate',-148,-100,1.57],['Riverside Church',-312,-380,-1.2],["Grant's Tomb",-361,-518,0],['St. John the Divine',133,324,-1.57],['Morningside Drive',296,10,-1.57]];
