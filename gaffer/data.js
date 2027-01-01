// Built 26 December 2026, second divisions, Portugal, the Netherlands, Belgium, Turkey and Vietnam added on the 28th. Squads: Wikipedia club pages (CC BY-SA 4.0). Birth dates and market values: transfermarkt-datasets (CC0), values to June 2026.
// Player strengths are estimates made for this game, not official ratings.
// clubs: name, country, tier, colours, ground, capacity, Europe (1 Champions League, 2 Europa League, -1 outside UEFA), nothing, first team of a reserve side
// The order never changes: careers know clubs and players by their place. New ones go to the end (see growth.js for careers that were there before).
// players: name|born|age|nation|position|club|value (thousand euros)|contract|foot|height|on loan from|last season apps,goals,assists|8 strengths|potential|1 = value estimated|ability correction|potential correction
// The two corrections (December 2026 review) are added to every strength and to the potential. Careers saved before the review get the same corrections.
window.GafferData = {
 asOf: '2026-12-26',
 clubs: [
  ["Arsenal", "ENG", 1, "#f00000", "#ffffff", "Emirates Stadium", 60704, 1],
  ["Aston Villa", "ENG", 1, "#69091c", "#bbd5f2", "Villa Park", 43205, 1],
  ["Bournemouth", "ENG", 1, "#da291c", "#111111", "Dean Court", 12357, 2],
  ["Brentford", "ENG", 1, "#d20000", "#ffffff", "Brentford Community Stadium", 17250, 0],
  ["Brighton", "ENG", 1, "#0057b8", "#ffffff", "American Express Stadium", 32500, 0],
  ["Chelsea", "ENG", 1, "#14349b", "#ffffff", "Stamford Bridge", 40044, 0],
  ["Coventry City", "ENG", 1, "#59cbe8", "#1b2a4a", "Coventry Building Society Arena", 32609, 0],
  ["Crystal Palace", "ENG", 1, "#1b458f", "#c4122e", "Selhurst Park", 25194, 2],
  ["Everton", "ENG", 1, "#003399", "#ffffff", "Hill Dickinson Stadium", 52769, 0],
  ["Fulham", "ENG", 1, "#ffffff", "#111111", "Craven Cottage", 28107, 0],
  ["Hull City", "ENG", 1, "#f5971d", "#111111", "MKM Stadium", 24983, 0],
  ["Ipswich Town", "ENG", 1, "#3a64a3", "#ffffff", "Portman Road", 30056, 0],
  ["Leeds United", "ENG", 1, "#ffffff", "#1d428a", "Elland Road", 37633, 0],
  ["Liverpool", "ENG", 1, "#8f1e32", "#ffffff", "Anfield", 61276, 1],
  ["Manchester City", "ENG", 1, "#98c6eb", "#ffffff", "Etihad Stadium", 61038, 1],
  ["Manchester United", "ENG", 1, "#ff0000", "#ffffff", "Old Trafford", 74158, 1],
  ["Newcastle United", "ENG", 1, "#111111", "#ffffff", "St James' Park", 52729, 0],
  ["Nottingham Forest", "ENG", 1, "#d70926", "#ffffff", "City Ground", 31212, 0],
  ["Sunderland", "ENG", 1, "#eb172b", "#ffffff", "Stadium of Light", 48095, 2],
  ["Tottenham", "ENG", 1, "#ffffff", "#132257", "Tottenham Hotspur Stadium", 62850, 0],
  ["West Ham United", "ENG", 2, "#1b4094", "#ffffff", "London Stadium", 62500, 0],
  ["Wolves", "ENG", 2, "#f4b125", "#000000", "Molineux Stadium", 31750, 0],
  ["Burnley", "ENG", 2, "#ffffff", "#111111", "Turf Moor", 21944, 0],
  ["Southampton", "ENG", 2, "#1b4094", "#ffffff", "St Mary's Stadium", 32384, 0],
  ["Middlesbrough", "ENG", 2, "#ff0000", "#ffffff", "Riverside Stadium", 33746, 0],
  ["Stoke City", "ENG", 2, "#ffffff", "#111111", "bet365 Stadium", 30089, 0],
  ["Swansea City", "ENG", 2, "#ffffff", "#111111", "Swansea.com Stadium", 21000, 0],
  ["Birmingham City", "ENG", 2, "#0000ff", "#ffffff", "St Andrew's", 29409, 0],
  ["Derby County", "ENG", 2, "#000000", "#ffffff", "Pride Park Stadium", 33597, 0],
  ["Watford", "ENG", 2, "#fdf200", "#ff0000", "Vicarage Road", 22200, 0],
  ["Norwich City", "ENG", 2, "#ffff00", "#009a40", "Carrow Road", 27150, 0],
  ["West Brom", "ENG", 2, "#091453", "#ffffff", "The Hawthorns", 26688, 0],
  ["Alavés", "ESP", 1, "#0761af", "#ffffff", "Mendizorroza", 19840, 0],
  ["Athletic Bilbao", "ESP", 1, "#ee2523", "#ffffff", "Estadio San Mamés", 53289, 0],
  ["Atlético Madrid", "ESP", 1, "#cb3524", "#ffffff", "Estadio Riyadh Air Metropolitano", 70813, 1],
  ["Barcelona", "ESP", 1, "#a50044", "#004d98", "Camp Nou", 62652, 1],
  ["Celta Vigo", "ESP", 1, "#8ac3ee", "#e5254e", "Balaídos", 24870, 2],
  ["Deportivo La Coruña", "ESP", 1, "#0000ff", "#ffffff", "Riazor", 32490, 0],
  ["Elche", "ESP", 1, "#ffffff", "#05642c", "Estadio Martínez Valero", 33732, 0],
  ["Espanyol", "ESP", 1, "#007fc8", "#ffffff", "RCDE Stadium", 40000, 0],
  ["Getafe", "ESP", 1, "#0000ff", "#ffffff", "Estadio Coliseum", 16500, 0],
  ["Levante", "ESP", 1, "#004d9d", "#b4053f", "Estadi Ciutat de València", 26354, 0],
  ["Málaga", "ESP", 1, "#1d8fd1", "#ffffff", "La Rosaleda", 30044, 0],
  ["Osasuna", "ESP", 1, "#1b4094", "#ffffff", "Estadio El Sadar", 23516, 0],
  ["Racing Santander", "ESP", 1, "#000000", "#ffffff", "El Sardinero", 22222, 0],
  ["Rayo Vallecano", "ESP", 1, "#ffffff", "#e53027", "Vallecas Stadium", 14708, 0],
  ["Real Betis", "ESP", 1, "#00954c", "#ffffff", "Estadio La Cartuja", 70000, 1],
  ["Real Madrid", "ESP", 1, "#ffffff", "#1a2f8f", "Bernabéu", 83186, 1],
  ["Real Sociedad", "ESP", 1, "#0067b1", "#ffffff", "Reale Arena", 40000, 2],
  ["Sevilla", "ESP", 1, "#ffffff", "#d00027", "Estadio Ramón Sánchez-Pizjuán", 42714, 0],
  ["Valencia", "ESP", 1, "#ffffff", "#111111", "Mestalla", 49430, 0],
  ["Villarreal", "ESP", 1, "#ffff00", "#111111", "Estadio de la Cerámica", 23008, 1],
  ["Girona", "ESP", 2, "#cd2534", "#ffffff", "Estadi Montilivi", 14624, 0],
  ["Mallorca", "ESP", 2, "#ff0000", "#000000", "Estadi Mallorca Son Moix", 25736, 0],
  ["Almería", "ESP", 2, "#ff0000", "#ffffff", "UD Almería Stadium", 18311, 0],
  ["Leganés", "ESP", 2, "#ffffff", "#111111", "Estadio Ontime Butarque", 14500, 0],
  ["Real Oviedo", "ESP", 2, "#0000dd", "#ffffff", "Estadio Carlos Tartiere", 30500, 0],
  ["Real Valladolid", "ESP", 2, "#ffffff", "#111111", "José Zorrilla Stadium", 27846, 0],
  ["Las Palmas", "ESP", 2, "#ffff00", "#0000ff", "Estadio Gran Canaria", 32400, 0],
  ["Albacete", "ESP", 2, "#ffffff", "#111111", "Estadio Carlos Belmonte", 17524, 0],
  ["Burgos", "ESP", 2, "#000000", "#ffffff", "Estadio Municipal El Plantío", 12194, 0],
  ["Eibar", "ESP", 2, "#192030", "#ffffff", "Estadio Municipal de Ipurúa", 8164, 0],
  ["Sporting Gijón", "ESP", 2, "#ffffff", "#111111", "Estadio Municipal El Molinón – Enrique Castro \"Qui", 29371, 0],
  ["Cádiz", "ESP", 2, "#ffee00", "#0000ff", "JP Financial Estadio", 20724, 0],
  ["Atalanta", "ITA", 1, "#1e71b8", "#111111", "New Balance Arena", 23439, 0],
  ["Bologna", "ITA", 1, "#a21c26", "#1a2f48", "Stadio Renato Dall'Ara", 36532, 0],
  ["Cagliari", "ITA", 1, "#a5112b", "#1d2f5e", "Unipol Domus", 16416, 0],
  ["Como", "ITA", 1, "#0a4c9e", "#ffffff", "Stadio Giuseppe Sinigaglia", 13602, 1],
  ["Fiorentina", "ITA", 1, "#50298a", "#ffffff", "Stadio Artemio Franchi", 43147, 0],
  ["Frosinone", "ITA", 1, "#f5d661", "#111111", "Stadio Benito Stirpe", 16227, 0],
  ["Genoa", "ITA", 1, "#a5112b", "#0b2240", "Stadio Luigi Ferraris", 33205, 0],
  ["Inter", "ITA", 1, "#0068a8", "#111111", "San Siro", 75817, 1],
  ["Juventus", "ITA", 1, "#111111", "#ffffff", "Juventus Stadium", 41507, 2],
  ["Lazio", "ITA", 1, "#87d8f7", "#ffffff", "Stadio Olimpico", 70634, 0],
  ["Lecce", "ITA", 1, "#fde000", "#d2122e", "Stadio Via del mare", 31533, 0],
  ["AC Milan", "ITA", 1, "#fb090b", "#111111", "San Siro", 75817, 2],
  ["Monza", "ITA", 1, "#e1001a", "#ffffff", "Stadio Brianteo", 17102, 0],
  ["Napoli", "ITA", 1, "#12a0d7", "#ffffff", "Stadio Diego Armando Maradona", 54732, 1],
  ["Parma", "ITA", 1, "#ffffff", "#1b4094", "Stadio Ennio Tardini", 27906, 0],
  ["Roma", "ITA", 1, "#8e1f2f", "#f0bc42", "Stadio Olimpico", 70634, 1],
  ["Sassuolo", "ITA", 1, "#00a752", "#111111", "Mapei Stadium – Città del Tricolore", 21584, 0],
  ["Torino", "ITA", 1, "#8a1e03", "#ffffff", "Stadio Olimpico Grande Torino", 27958, 0],
  ["Udinese", "ITA", 1, "#ffffff", "#111111", "Bluenergy Stadium - Stadio Friuli", 25132, 0],
  ["Venezia", "ITA", 1, "#111111", "#f58220", "Stadio Pier Luigi Penzo", 12048, 0],
  ["Sampdoria", "ITA", 2, "#00a550", "#000000", "Stadio Comunale Luigi Ferraris", 33205, 0],
  ["Pisa", "ITA", 2, "#000000", "#ffffff", "Cetilar® Arena", 12508, 0],
  ["Hellas Verona", "ITA", 2, "#203664", "#ffffff", "Stadio Marcantonio Bentegodi", 39211, 0],
  ["Palermo", "ITA", 2, "#ffb8ca", "#111111", "Stadio Renzo Barbera", 36365, 0],
  ["Cremonese", "ITA", 2, "#1b4094", "#ffffff", "Stadio Giovanni Zini", 15191, 0],
  ["Padova", "ITA", 2, "#ffffff", "#111111", "Stadio Comunale Euganeo", 32420, 0],
  ["Cesena", "ITA", 2, "#000000", "#ffffff", "Orogel Stadium - Dino Manuzzi", 20194, 0],
  ["Avellino", "ITA", 2, "#3d8776", "#ffffff", "Stadio Partenio-Adriano Lombardi", 26000, 0],
  ["Modena", "ITA", 2, "#ffec00", "#000040", "Stadio Alberto Braglia", 21092, 0],
  ["Catanzaro", "ITA", 2, "#ffff00", "#ff0000", "Stadio Nicola Ceravolo", 14650, 0],
  ["Ascoli", "ITA", 2, "#000000", "#ffffff", "Stadio Cino e Lillo Del Duca", 12461, 0],
  ["Empoli", "ITA", 2, "#0055ff", "#ffffff", "Stadio Carlo Castellani – Computer Gross Arena", 16800, 0],
  ["Augsburg", "GER", 1, "#ffffff", "#ba3733", "WWK Arena", 30660, 0],
  ["Union Berlin", "GER", 1, "#eb1923", "#ffffff", "Stadion An der Alten Försterei", 22012, 0],
  ["Werder Bremen", "GER", 1, "#1d9053", "#ffffff", "Weserstadion", 42100, 0],
  ["Borussia Dortmund", "GER", 1, "#fde100", "#111111", "Signal Iduna Park", 81365, 1],
  ["Elversberg", "GER", 1, "#ffffff", "#111111", "Ursapharm-Arena", 14221, 0],
  ["Eintracht Frankfurt", "GER", 1, "#111111", "#e1000f", "Deutsche Bank Park", 60100, 0],
  ["Freiburg", "GER", 1, "#d9101a", "#111111", "Europa-Park Stadion", 34700, 0],
  ["Hamburg", "GER", 1, "#ffffff", "#0f4f9e", "Volksparkstadion", 57000, 0],
  ["Hoffenheim", "GER", 1, "#0000ff", "#ffffff", "SNP Arena", 30150, 2],
  ["Köln", "GER", 1, "#ffffff", "#ed1c24", "RheinEnergieStadion", 50000, 0],
  ["RB Leipzig", "GER", 1, "#ffffff", "#dd0741", "Red Bull Arena", 47800, 1],
  ["Bayer Leverkusen", "GER", 1, "#e32221", "#111111", "BayArena", 30210, 2],
  ["Mainz", "GER", 1, "#c3141e", "#ffffff", "MEWA Arena", 33305, 0],
  ["Gladbach", "GER", 1, "#ffffff", "#111111", "Borussia-Park", 54057, 0],
  ["Bayern Munich", "GER", 1, "#dc052d", "#ffffff", "Allianz Arena", 75024, 1],
  ["Paderborn", "GER", 1, "#000000", "#ffffff", "Home Deluxe Arena", 15000, 0],
  ["Schalke 04", "GER", 1, "#004d9d", "#ffffff", "Veltins-Arena", 62273, 0],
  ["Stuttgart", "GER", 1, "#ffffff", "#e32219", "MHPArena", 60449, 1],
  ["Wolfsburg", "GER", 2, "#1a3a2f", "#ffffff", "Volkswagen Arena", 30000, 0],
  ["St. Pauli", "GER", 2, "#3d2e27", "#ffffff", "Millerntor-Stadion", 29546, 0],
  ["Heidenheim", "GER", 2, "#ff0000", "#ffffff", "Voith-Arena", 15000, 0],
  ["Bochum", "GER", 2, "#313055", "#ffffff", "Vonovia Ruhrstadion", 27599, 0],
  ["Kaiserslautern", "GER", 2, "#ff0019", "#ffffff", "Fritz-Walter-Stadion", 49327, 0],
  ["Darmstadt", "GER", 2, "#0000ff", "#ffffff", "Merck-Stadion am Böllenfalltor", 17810, 0],
  ["Hertha Berlin", "GER", 2, "#040404", "#ffffff", "Olympiastadion", 74475, 0],
  ["Holstein Kiel", "GER", 2, "#0042ff", "#ffffff", "Holstein-Stadion", 15034, 0],
  ["Greuther Fürth", "GER", 2, "#01744d", "#ffefdd", "Sportpark Ronhof  Thomas Sommer", 16626, 0],
  ["Nürnberg", "GER", 2, "#900000", "#ffffff", "Max-Morlock-Stadion", 50000, 0],
  ["Eintracht Braunschweig", "GER", 2, "#ffdd00", "#0044ff", "Eintracht-Stadion", 23325, 0],
  ["Hannover", "GER", 2, "#ff0c0b", "#000000", "Heinz von Heiden Arena", 49000, 0],
  ["Dynamo Dresden", "GER", 2, "#ffcc00", "#000000", "Rudolf-Harbig-Stadion", 32085, 0],
  ["Magdeburg", "GER", 2, "#0000ff", "#ffffff", "Avnet Arena", 30098, 0],
  ["Angers", "FRA", 1, "#000000", "#ffffff", "Stade Raymond Kopa", 18752, 0],
  ["Auxerre", "FRA", 1, "#ffffff", "#111111", "Stade de l'Abbé-Deschamps", 18541, 0],
  ["Brest", "FRA", 1, "#ef0000", "#ffffff", "Stade Francis-Le Blé", 15220, 0],
  ["Le Havre", "FRA", 1, "#8ed6f9", "#0d2142", "Stade Océane", 25178, 0],
  ["Le Mans", "FRA", 1, "#ff0000", "#ffff00", "Stade Marie-Marvingt", 25064, 0],
  ["Lens", "FRA", 1, "#ec1c24", "#fff200", "Stade Bollaert-Delelis", 38223, 1],
  ["Lille", "FRA", 1, "#e01e13", "#24216a", "Stade Pierre-Mauroy", 50186, 1],
  ["Lorient", "FRA", 1, "#ffffff", "#111111", "Stade du Moustoir", 18110, 0],
  ["Lyon", "FRA", 1, "#ffffff", "#1a4a9b", "Parc Olympique Lyonnais", 59186, 2],
  ["Marseille", "FRA", 1, "#ffffff", "#2faee0", "Stade Vélodrome", 67394, 2],
  ["Monaco", "FRA", 1, "#e51b22", "#ffffff", "Stade Louis II", 16360, 0],
  ["Nice", "FRA", 1, "#d6001c", "#111111", "Allianz Riviera", 36178, 0],
  ["Paris FC", "FRA", 1, "#000060", "#ffffff", "Stade Jean-Bouin", 20000, 0],
  ["Paris Saint-Germain", "FRA", 1, "#0b2a5b", "#da291c", "Parc des Princes", 47929, 1],
  ["Rennes", "FRA", 1, "#ff0000", "#000000", "Roazhon Park", 29778, 2],
  ["Strasbourg", "FRA", 1, "#0000dd", "#ffffff", "Stade de la Meinau", 32300, 0],
  ["Toulouse", "FRA", 1, "#3c0082", "#ffffff", "Stadium de Toulouse", 33150, 0],
  ["Troyes", "FRA", 1, "#0000ff", "#ffffff", "Stade de l'Aube", 20400, 0],
  ["Nantes", "FRA", 2, "#ffff00", "#00b211", "Stade de la Beaujoire", 35322, 0],
  ["Saint-Étienne", "FRA", 2, "#19995c", "#ffffff", "Stade Geoffroy-Guichard", 41965, 0],
  ["Metz", "FRA", 2, "#1b4094", "#ffffff", "Stade Saint-Symphorien", 28786, 0],
  ["Reims", "FRA", 2, "#ff0000", "#ffffff", "Stade Auguste-Delaune", 21029, 0],
  ["Clermont", "FRA", 2, "#1b4094", "#ffffff", "Stade Gabriel-Montpied", 11980, 0],
  ["Nancy", "FRA", 2, "#ffffff", "#111111", "Stade Marcel Picot", 20087, 0],
  ["Montpellier", "FRA", 2, "#000055", "#ff6600", "Stade de la Mosson", 33556, 0],
  ["Grenoble", "FRA", 2, "#1b4094", "#ffffff", "Stade des Alpes", 20068, 0],
  ["Dunkerque", "FRA", 2, "#000066", "#ffffff", "Stade Marcel-Tribut", 4933, 0],
  ["Red Star", "FRA", 2, "#0c6646", "#ffffff", "Stade Bauer", 5600, 0],
  ["Pau", "FRA", 2, "#1b4094", "#ffffff", "Nouste Camp", 4031, 0],
  ["Dijon", "FRA", 2, "#ff0000", "#ffffff", "Stade Gaston Gérard", 15459, 0],
  ["Sochaux", "FRA", 2, "#fffe2a", "#0b1031", "Stade Auguste Bonal", 20005, 0],
  ["Laval", "FRA", 2, "#ff6000", "#ffffff", "Stade Francis Le Basser", 11107, 0],
  ["AEK Athens", "OTH", 3, "#000000", "#ffffff", "Agia Sophia Stadium", 31100, 1],
  ["AZ", "NED", 1, "#d4021d", "#ffffff", "AFAS Stadion", 19500, 2],
  ["Ajax", "NED", 1, "#ffffff", "#d2122e", "Johan Cruyff Arena", 55865, 0],
  ["Al Ahly", "OTH", 3, "#cc0000", "#ffffff", "Cairo International Stadium", 75000, -1],
  ["Al-Ahli", "OTH", 3, "#ffffff", "#111111", "King Abdullah Sports City  Prince Abdullah Al-Fais", 62345, -1],
  ["Al-Hilal", "OTH", 3, "#0000df", "#ffffff", "Kingdom Arena", 26000, -1],
  ["Al-Ittihad", "OTH", 3, "#ffdd00", "#000000", "King Abdullah Sports City Stadium  Prince Abdullah", 66345, -1],
  ["Al-Nassr", "OTH", 3, "#fdd116", "#1d4e9e", "Al-Awwal Park", 26004, -1],
  ["Al-Qadsiah", "OTH", 3, "#fc1c14", "#ffffff", "Aramco Stadium", 47000, -1],
  ["Anderlecht", "BEL", 1, "#5c2195", "#ffffff", "Lotto Park", 22500, 2],
  ["Basel", "OTH", 3, "#0000ff", "#ffffff", "St. Jakob-Park", 38512, 0],
  ["Benfica", "POR", 1, "#e83030", "#ffffff", "Estádio da Luz", 68100, 2],
  ["Beşiktaş", "TUR", 1, "#111111", "#ffffff", "Beşiktaş Stadyumu", 42684, 2],
  ["Boca Juniors", "OTH", 3, "#1b4094", "#ffffff", "Estadio Alberto J. Armando", 57200, -1],
  ["Bodø/Glimt", "OTH", 3, "#ffdd00", "#111111", "Aspmyra Stadion,Bodø", 8270, 1],
  ["Botafogo", "OTH", 3, "#000000", "#ffffff", "Estádio Olímpico Nilton Santos", 46831, -1],
  ["Braga", "POR", 1, "#d4021d", "#ffffff", "Estádio Municipal de Braga", 30286, 0],
  ["Celtic", "OTH", 3, "#018749", "#ffffff", "Celtic Park", 15000, 2],
  ["Chicago Fire", "OTH", 3, "#ff0000", "#ffffff", "Soldier FieldChicago, Illinois", 61500, -1],
  ["Club América", "OTH", 3, "#ffffff", "#111111", "Estadio Azteca", 87523, -1],
  ["Club Brugge", "BEL", 1, "#0b4ea2", "#111111", "Jan Breydel Stadium", 29062, 1],
  ["Copenhagen", "OTH", 3, "#ffffff", "#111111", "Parken Stadium", 38065, 0],
  ["Corinthians", "OTH", 3, "#000000", "#fcfaf5", "Neo Química Arena", 48205, -1],
  ["Dinamo Zagreb", "OTH", 3, "#0000fe", "#ffffff", "Stadion Maksimir", 24851, 2],
  ["Dynamo Kyiv", "OTH", 3, "#176fc1", "#ffffff", "Olimpiyskiy National Sports ComplexValeriy Lobanov", 70050, 0],
  ["Fenerbahçe", "TUR", 1, "#ffed00", "#163962", "Şükrü Saracoğlu Stadyumu", 47911, 1],
  ["Ferencváros", "OTH", 3, "#ffffff", "#111111", "Ferencváros Stadion", 23700, 2],
  ["Feyenoord", "NED", 1, "#d4021d", "#ffffff", "De Kuip", 47500, 1],
  ["Flamengo", "OTH", 3, "#ff0000", "#000000", "Maracanã", 78838, -1],
  ["Fluminense", "OTH", 3, "#800000", "#ffffff", "Maracanã", 78838, -1],
  ["Galatasaray", "TUR", 1, "#fdb912", "#a90432", "Rams Park", 53387, 1],
  ["Hapoel Be'er Sheva", "OTH", 3, "#ff0000", "#ffffff", "Turner Stadium, Be'er Sheva", 16126, 2],
  ["Hearts", "OTH", 3, "#601f2e", "#ffffff", "Tynecastle Park, Edinburgh", 15000, 0],
  ["Inter Miami", "OTH", 3, "#f7b5cd", "#111111", "Nu StadiumMiami, Florida", 26700, -1],
  ["LA Galaxy", "OTH", 3, "#ffffff", "#111111", "Dignity Health Sports ParkCarson, California", 27000, -1],
  ["LAFC", "OTH", 3, "#000000", "#ffffff", "Los Angeles, California", 22000, -1],
  ["LASK", "OTH", 3, "#ffdd00", "#111111", "Raiffeisen Arena", 19080, 1],
  ["Lech Poznań", "OTH", 3, "#0000ff", "#ffffff", "Poznań Stadium", 42837, 2],
  ["Midtjylland", "OTH", 3, "#000000", "#ffffff", "MCH Arena", 12055, 0],
  ["NEC Nijmegen", "NED", 1, "#d4021d", "#00843d", "Goffertstadion", 12650, 2],
  ["New York City", "OTH", 3, "#abcae9", "#111111", "Yankee Stadium The Bronx, New YorkCiti Field Queen", 15000, -1],
  ["Olympiacos", "OTH", 3, "#ff0000", "#ffffff", "Georgios Karaiskakis Stadium", 33334, 2],
  ["Omonia", "OTH", 3, "#ffffff", "#111111", "GSP Stadium", 22859, 2],
  ["PAOK", "OTH", 3, "#ffffff", "#111111", "Toumba Stadium", 28703, 0],
  ["PSV", "NED", 1, "#ed1c24", "#ffffff", "Philips Stadion", 35000, 1],
  ["Palmeiras", "OTH", 3, "#035f30", "#ffffff", "Nubank Parque", 43713, -1],
  ["Panathinaikos", "OTH", 3, "#1b6a64", "#ffffff", "Athens Olympic Stadium", 69618, 0],
  ["Porto", "POR", 1, "#00428c", "#ffffff", "Estádio do Dragão", 50033, 1],
  ["Qarabağ", "OTH", 3, "#000000", "#ffffff", "Azersun Arena", 5800, 0],
  ["RB Salzburg", "OTH", 3, "#ffffff", "#111111", "Red Bull Arena", 30188, 2],
  ["Rangers", "OTH", 3, "#0000ff", "#ffffff", "Ibrox Stadium", 51700, 0],
  ["Red Star Belgrade", "OTH", 3, "#1b4094", "#ffffff", "Rajko Mitić Stadium", 51755, 0],
  ["River Plate", "OTH", 3, "#000000", "#ffffff", "Estadio Monumental", 85018, -1],
  ["Sabah", "OTH", 3, "#000000", "#ffffff", "Sabah Arena", 6500, 1],
  ["Santos", "OTH", 3, "#ffffff", "#111111", "Vila Belmiro", 16068, -1],
  ["Shakhtar Donetsk", "OTH", 3, "#fd7d28", "#000000", "Arena Lviv, Lviv OblastStamford Bridge, London (Eu", 34915, 1],
  ["Slavia Prague", "OTH", 3, "#ffffff", "#111111", "Fortuna Arena", 19370, 1],
  ["Slovan Bratislava", "OTH", 3, "#1b4094", "#ffffff", "Tehelné pole", 22500, 1],
  ["Sparta Prague", "OTH", 3, "#8a1014", "#ffffff", "epet ARENA", 18349, 2],
  ["Sporting CP", "POR", 1, "#008057", "#ffffff", "Estádio José Alvalade", 52707, 1],
  ["Sturm Graz", "OTH", 3, "#000000", "#ffffff", "Merkur Arena", 16364, 2],
  ["Thun", "OTH", 3, "#ff0000", "#ffffff", "Stockhorn Arena", 10000, 0],
  ["Trabzonspor", "TUR", 1, "#7a1f3d", "#61b6e4", "Papara Park", 41131, 0],
  ["Twente", "NED", 1, "#d4021d", "#ffffff", "De Grolsch Veste", 30205, 0],
  ["Union SG", "BEL", 1, "#ffe000", "#0b2a7a", "Joseph Marien Stadium", 9400, 2],
  ["Viking", "OTH", 3, "#061528", "#ffffff", "Viking Stadion, Stavanger", 15900, 1],
  ["Vissel Kobe", "OTH", 3, "#5f0101", "#ffffff", "Noevir Stadium KobeHyōgo-ku, Kōbe, Hyōgo", 30134, -1],
  ["Young Boys", "OTH", 3, "#ffee00", "#000000", "Wankdorf Stadium", 32000, 0],
  ["Blackburn Rovers", "ENG", 2, "#0a5cb8", "#ffffff", "Ewood Park", 31367, 0],
  ["Bolton Wanderers", "ENG", 2, "#ffffff", "#1b2a5b", "Toughsheet Community Stadium", 28723, 0],
  ["Bristol City", "ENG", 2, "#e21c38", "#ffffff", "Ashton Gate", 26462, 0],
  ["Cardiff City", "ENG", 2, "#0070b5", "#ffffff", "Cardiff City Stadium", 33280, 0],
  ["Charlton Athletic", "ENG", 2, "#d4021d", "#ffffff", "The Valley", 27111, 0],
  ["Lincoln City", "ENG", 2, "#c8102e", "#111111", "Sincil Bank", 11400, 0],
  ["Millwall", "ENG", 2, "#001d5e", "#ffffff", "The Den", 20146, 0],
  ["Portsmouth", "ENG", 2, "#1d3f94", "#ffffff", "Fratton Park", 20867, 0],
  ["Preston North End", "ENG", 2, "#ffffff", "#14234b", "Deepdale", 23408, 0],
  ["Queens Park Rangers", "ENG", 2, "#1d5ba4", "#ffffff", "Loftus Road", 18439, 0],
  ["Sheffield United", "ENG", 2, "#ec2227", "#111111", "Bramall Lane", 32050, 0],
  ["Wrexham", "ENG", 2, "#d2122e", "#ffffff", "Racecourse Ground", 10771, 0],
  ["Leicester City", "ENG", 3, "#0053a0", "#ffffff", "King Power Stadium", 32259, 0],
  ["Sheffield Wednesday", "ENG", 3, "#1d5ba4", "#ffffff", "Hillsborough", 39732, 0],
  ["Oxford United", "ENG", 3, "#ffd800", "#14234b", "Kassam Stadium", 12500, 0],
  ["Andorra", "ESP", 2, "#1d3f94", "#f4c400", "Nou Estadi Encamp", 5000, 0],
  ["Castellón", "ESP", 2, "#ffffff", "#111111", "Castalia", 15500, 0],
  ["Celta Fortuna", "ESP", 2, "#8ac3ee", "#ffffff", "Balaídos", 24870, 0, null, "Celta Vigo"],
  ["Ceuta", "ESP", 2, "#ffffff", "#111111", "Alfonso Murube", 6500, 0],
  ["Córdoba", "ESP", 2, "#00873e", "#ffffff", "Nuevo Arcángel", 20989, 0],
  ["Eldense", "ESP", 2, "#b5122b", "#1d3f94", "Pepico Amat", 5776, 0],
  ["Granada", "ESP", 2, "#c8102e", "#ffffff", "Nuevo Los Cármenes", 19336, 0],
  ["Real Sociedad B", "ESP", 2, "#0067b1", "#ffffff", "Zubieta", 2500, 0, null, "Real Sociedad"],
  ["Sabadell", "ESP", 2, "#2a5caa", "#ffffff", "Nova Creu Alta", 11908, 0],
  ["Tenerife", "ESP", 2, "#ffffff", "#0a3a8a", "Heliodoro Rodríguez López", 22824, 0],
  ["Real Zaragoza", "ESP", 3, "#ffffff", "#1d3f94", "La Romareda", 33608, 0],
  ["Huesca", "ESP", 3, "#1d3f94", "#a61b2b", "El Alcoraz", 9100, 0],
  ["Mirandés", "ESP", 3, "#d4021d", "#111111", "Anduva", 5759, 0],
  ["Cultural Leonesa", "ESP", 3, "#ffffff", "#a61b2b", "Reino de León", 13346, 0],
  ["Arezzo", "ITA", 2, "#7b1733", "#ffffff", "Stadio Città di Arezzo", 13128, 0],
  ["Benevento", "ITA", 2, "#f4c300", "#d4021d", "Stadio Ciro Vigorito", 16867, 0],
  ["Carrarese", "ITA", 2, "#6ab2e7", "#ffd200", "Stadio dei Marmi", 4194, 0],
  ["Juve Stabia", "ITA", 2, "#ffd800", "#123a8c", "Stadio Romeo Menti", 7642, 0],
  ["Mantova", "ITA", 2, "#ffffff", "#d4021d", "Stadio Danilo Martelli", 14884, 0],
  ["Südtirol", "ITA", 2, "#ffffff", "#c8102e", "Stadio Druso", 5539, 0],
  ["Vicenza", "ITA", 2, "#d4021d", "#ffffff", "Stadio Romeo Menti", 12000, 0],
  ["Virtus Entella", "ITA", 2, "#7ab6e8", "#ffffff", "Stadio Comunale", 5535, 0],
  ["Bari", "ITA", 3, "#ffffff", "#d4021d", "Stadio San Nicola", 58270, 0],
  ["Spezia", "ITA", 3, "#ffffff", "#111111", "Stadio Alberto Picco", 11466, 0],
  ["Reggiana", "ITA", 3, "#7b1733", "#ffffff", "Mapei Stadium", 21525, 0],
  ["Arminia Bielefeld", "GER", 2, "#004e95", "#ffffff", "SchücoArena", 27332, 0],
  ["Energie Cottbus", "GER", 2, "#e30613", "#ffffff", "LEAG Energie Stadion", 22528, 0],
  ["Karlsruhe", "GER", 2, "#005ca9", "#ffffff", "BBBank Wildpark", 34302, 0],
  ["Osnabrück", "GER", 2, "#5a2d82", "#ffffff", "Bremer Brücke", 15741, 0],
  ["Düsseldorf", "GER", 3, "#d4021d", "#ffffff", "Merkur Spiel-Arena", 54600, 0],
  ["Münster", "GER", 3, "#006f45", "#ffffff", "Preußenstadion", 12794, 0],
  ["Annecy", "FRA", 2, "#d4021d", "#ffffff", "Parc des Sports", 15660, 0],
  ["Boulogne", "FRA", 2, "#d4021d", "#111111", "Stade de la Libération", 9534, 0],
  ["Guingamp", "FRA", 2, "#c8102e", "#111111", "Stade de Roudourou", 18378, 0],
  ["Rodez", "FRA", 2, "#b5122b", "#ffd800", "Stade Paul-Lignon", 6761, 0],
  ["Bastia", "FRA", 3, "#0b4ea2", "#ffffff", "Stade Armand-Cesari", 16048, 0],
  ["Amiens", "FRA", 3, "#ffffff", "#111111", "Stade de la Licorne", 12097, 0],
  ["Académico de Viseu", "POR", 1, "#111111", "#ffffff", "Estádio do Fontelo", 6912, 0],
  ["Alverca", "POR", 1, "#d4021d", "#123a8c", "Complexo Desportivo de Alverca", 6932, 0],
  ["Arouca", "POR", 1, "#ffd800", "#123a8c", "Estádio Municipal de Arouca", 5000, 0],
  ["Casa Pia", "POR", 1, "#111111", "#ffffff", "Estádio Municipal de Rio Maior", 7000, 0],
  ["Estoril", "POR", 1, "#ffd800", "#123a8c", "Estádio António Coimbra da Mota", 5094, 0],
  ["Estrela da Amadora", "POR", 1, "#c8102e", "#00843d", "Estádio José Gomes", 9288, 0],
  ["Famalicão", "POR", 1, "#ffffff", "#123a8c", "Estádio Municipal de Famalicão", 5186, 0],
  ["Gil Vicente", "POR", 1, "#d4021d", "#123a8c", "Estádio Cidade de Barcelos", 12046, 0],
  ["Marítimo", "POR", 1, "#00843d", "#d4021d", "Estádio do Marítimo", 10600, 0],
  ["Moreirense", "POR", 1, "#00843d", "#ffffff", "Parque Joaquim de Almeida Freitas", 6150, 0],
  ["Nacional", "POR", 1, "#ffffff", "#111111", "Estádio da Madeira", 5200, 0],
  ["Rio Ave", "POR", 1, "#00843d", "#ffffff", "Estádio dos Arcos", 5300, 0],
  ["Santa Clara", "POR", 1, "#d4021d", "#ffffff", "Estádio de São Miguel", 12500, 0],
  ["Vitória de Guimarães", "POR", 1, "#ffffff", "#111111", "Estádio D. Afonso Henriques", 30029, 0],
  ["Tondela", "POR", 2, "#00843d", "#ffd800", "Estádio João Cardoso", 5000, 0],
  ["AVS", "POR", 2, "#d4021d", "#ffffff", "Estádio do CD Aves", 6230, 0],
  ["Torreense", "POR", 2, "#1d3f94", "#a61b2b", "Estádio Manuel Marques", 2431, 2],
  ["ADO Den Haag", "NED", 1, "#00843d", "#ffd800", "Werktalent Stadion", 15000, 0],
  ["Cambuur", "NED", 1, "#ffd800", "#123a8c", "Kooi Stadion", 15000, 0],
  ["Excelsior", "NED", 1, "#d4021d", "#111111", "Van Donge & De Roo Stadion", 4500, 0],
  ["Fortuna Sittard", "NED", 1, "#ffd800", "#00843d", "Fortuna Sittard Stadion", 12000, 0],
  ["Go Ahead Eagles", "NED", 1, "#d4021d", "#ffd800", "De Adelaarshorst", 10000, 0],
  ["Groningen", "NED", 1, "#ffffff", "#00843d", "Euroborg", 22550, 0],
  ["Heerenveen", "NED", 1, "#1d5ba4", "#ffffff", "Abe Lenstra Stadion", 26100, 0],
  ["PEC Zwolle", "NED", 1, "#1d5ba4", "#ffffff", "MAC³PARK stadion", 14000, 0],
  ["Sparta Rotterdam", "NED", 1, "#d4021d", "#ffffff", "Het Kasteel", 11026, 0],
  ["Telstar", "NED", 1, "#ffffff", "#111111", "BUKO Stadion", 5338, 0],
  ["Utrecht", "NED", 1, "#d4021d", "#ffffff", "Stadion Galgenwaard", 23750, 0],
  ["Willem II", "NED", 1, "#123a8c", "#d4021d", "Koning Willem II Stadion", 15220, 0],
  ["Heracles", "NED", 2, "#111111", "#ffffff", "Asito Stadion", 12080, 0],
  ["NAC Breda", "NED", 2, "#ffd800", "#111111", "Rat Verlegh Stadion", 19000, 0],
  ["Volendam", "NED", 2, "#f37021", "#111111", "Kras Stadion", 7384, 0],
  ["Antwerp", "BEL", 1, "#d4021d", "#ffffff", "Bosuilstadion", 21000, 0],
  ["Beveren", "BEL", 1, "#ffd800", "#1d5ba4", "Freethiel Stadion", 8190, 0],
  ["Cercle Brugge", "BEL", 1, "#00843d", "#111111", "Jan Breydel Stadium", 29042, 0],
  ["Charleroi", "BEL", 1, "#111111", "#ffffff", "Stade du Pays de Charleroi", 14000, 0],
  ["Genk", "BEL", 1, "#1d5ba4", "#ffffff", "Cegeka Arena", 24956, 0],
  ["Gent", "BEL", 1, "#0b4ea2", "#ffffff", "Planet Group Arena", 20000, 0],
  ["Kortrijk", "BEL", 1, "#d4021d", "#ffffff", "Guldensporen Stadion", 9399, 0],
  ["La Louvière", "BEL", 1, "#00843d", "#ffffff", "Easi Arena", 8050, 0],
  ["Lommel", "BEL", 1, "#00843d", "#ffffff", "Soevereinstadion", 8000, 0],
  ["Mechelen", "BEL", 1, "#ffd800", "#d4021d", "AFAS-stadion", 16700, 0],
  ["OH Leuven", "BEL", 1, "#ffffff", "#111111", "Den Dreef", 10000, 0],
  ["Sint-Truiden", "BEL", 1, "#ffd800", "#123a8c", "Stayen", 14600, 0],
  ["Standard Liège", "BEL", 1, "#d4021d", "#ffffff", "Stade Maurice Dufrasne", 30023, 0],
  ["Westerlo", "BEL", 1, "#ffd800", "#123a8c", "Het Kuipje", 8035, 0],
  ["Zulte Waregem", "BEL", 1, "#00843d", "#c8102e", "Regenboogstadion", 12500, 0],
  ["Dender", "BEL", 2, "#123a8c", "#ffffff", "Dender Football Complex", 6429, 0],
  ["Beerschot", "BEL", 2, "#5a2d82", "#ffffff", "Olympisch Stadion", 12771, 0],
  ["Alanyaspor", "TUR", 1, "#f37021", "#00843d", "Alanya Oba Stadyumu", 9789, 0],
  ["Amed", "TUR", 1, "#00843d", "#d4021d", "Diyarbakır Stadyumu", 30480, 0],
  ["Başakşehir", "TUR", 1, "#f37021", "#14234b", "Fatih Terim Stadyumu", 17067, 0],
  ["Çorum", "TUR", 1, "#d4021d", "#111111", "Çorum Şehir Stadyumu", 13119, 0],
  ["Erzurumspor", "TUR", 1, "#1d5ba4", "#ffffff", "Kazım Karabekir Stadyumu", 20347, 0],
  ["Eyüpspor", "TUR", 1, "#6b2c91", "#ffd800", "Necmi Kadıoğlu Stadyumu", 4274, 0],
  ["Gaziantep", "TUR", 1, "#d4021d", "#111111", "Gaziantep Stadyumu", 30320, 0],
  ["Gençlerbirliği", "TUR", 1, "#d4021d", "#111111", "Eryaman Stadyumu", 20672, 0],
  ["Göztepe", "TUR", 1, "#ffd800", "#d4021d", "Gürsel Aksel Stadyumu", 23376, 0],
  ["Kasımpaşa", "TUR", 1, "#123a8c", "#ffffff", "Recep Tayyip Erdoğan Stadyumu", 13797, 0],
  ["Kocaelispor", "TUR", 1, "#00843d", "#111111", "Kocaeli Stadyumu", 34829, 0],
  ["Konyaspor", "TUR", 1, "#00843d", "#ffffff", "Konya Büyükşehir Stadyumu", 41135, 0],
  ["Rizespor", "TUR", 1, "#00843d", "#1d5ba4", "Rize Şehir Stadyumu", 14879, 0],
  ["Samsunspor", "TUR", 1, "#d4021d", "#ffffff", "Samsun 19 Mayıs Stadyumu", 34346, 0],
  ["Antalyaspor", "TUR", 2, "#d4021d", "#ffffff", "Antalya Stadyumu", 32537, 0],
  ["Kayserispor", "TUR", 2, "#ffd800", "#d4021d", "Kadir Has Stadyumu", 32864, 0],
  ["Fatih Karagümrük", "TUR", 2, "#d4021d", "#111111", "Atatürk Olimpiyat Stadyumu", 74753, 0],
  ["Hà Nội", "VIE", 1, "#6b2c91", "#ffffff", "Sân Hàng Đẫy", 22500, -1],
  ["Công An Hà Nội", "VIE", 1, "#c8102e", "#ffd800", "Sân Hàng Đẫy", 22500, -1],
  ["Thể Công Viettel", "VIE", 1, "#d4021d", "#ffffff", "Sân Mỹ Đình", 40200, -1],
  ["Công An TP.HCM", "VIE", 1, "#e4002b", "#14234b", "Sân Thống Nhất", 14450, -1],
  ["Nam Định", "VIE", 1, "#ffffff", "#1d5ba4", "Sân Thiên Trường", 30000, -1],
  ["Ninh Bình", "VIE", 1, "#ffd800", "#00843d", "Sân Ninh Bình", 25000, -1],
  ["Hoàng Anh Gia Lai", "VIE", 1, "#f4b400", "#d4021d", "Sân Pleiku", 12000, -1],
  ["Sông Lam Nghệ An", "VIE", 1, "#ffd800", "#1d5ba4", "Sân Vinh", 18000, -1],
  ["SHB Đà Nẵng", "VIE", 1, "#f37021", "#ffffff", "Sân Chi Lăng", 20500, -1],
  ["Hải Phòng", "VIE", 1, "#d4021d", "#ffffff", "Sân Lạch Tray", 30000, -1],
  ["Đông Á Thanh Hóa", "VIE", 1, "#ffd800", "#1d3f94", "Sân Thanh Hóa", 12000, -1],
  ["Hồng Lĩnh Hà Tĩnh", "VIE", 1, "#c8102e", "#ffffff", "Sân Hà Tĩnh", 20000, -1],
  ["Đồng Nai", "VIE", 1, "#1d5ba4", "#ffffff", "Sân Bình Phước", 10000, -1],
  ["Bắc Ninh", "VIE", 1, "#00843d", "#ffffff", "Sân Bắc Ninh", 7000, -1],
  ["Becamex TP.HCM", "VIE", 2, "#6b2c91", "#ffffff", "Sân Gò Đậu", 18250, -1],
  ["PVF-CAND", "VIE", 2, "#d4021d", "#ffffff", "Sân PVF", 4600, -1],
 ],
 players: `
David Raya|1995-09-15|31|ESP|GK|0|30000|2027|right|186||50,0,0|90,88,90,81,83,86,82,65|88|0|-0.8|-1
William Saliba|2001-03-24|25|FRA|CB|0|100000|2029|right|192||51,1,1|82,50,76,70,92,91,94,80|89|0|-0.6|-1
Cristhian Mosquera|2004-06-27|22|ESP|CB|0|40000|2029|right|191||34,0,0|69,48,77,71,87,89,88,73|90|0|-4.1|-5
Ben White|1997-10-08|29|ENG|RB|0|30000|2027|right|186||30,1,2|81,61,82,79,85,77,83,89|83|0|-0.6|-1
Piero Hincapié|2002-01-09|24|ECU|CB|0|50000|2030|left|183||43,1,2|75,49,78,77,90,84,89,82|91|0|-2.8|-7
Gabriel Magalhães|1997-12-19|29|BRA|CB|0|75000|2028|left|190||53,4,5|74,47,78,70,90,90,93,83|87|0|2|2
Bukayo Saka|2001-09-05|25|ENG|RW|0|110000|2029|left|178||51,11,11|92,80,89,95,50,64,75,86|89|0|-0.9|-1
Martin Ødegaard|1998-12-17|28|NOR|AM|0|65000|2027|left|178||37,1,10|82,80,91,91,51,70,63,83|86|0|-0.1|0
Eberechi Eze|1998-06-29|28|ENG|AM|0|65000|2028|right|178||55,10,6|86,83,87,93,53,65,74,84|87|0|-2.7|-3
Jurriën Timber|2001-06-17|25|NED|RB|0|70000|2027|right|179||43,4,7|92,64,85,84,89,77,82,89|87|0|-2.1|-2
Kepa Arrizabalaga|1994-10-03|32|ESP|GK|0|5000|2027|right|188||12,0,0|78,80,85,74,77,77,69,58|80|0|-1.6|-2
Viktor Gyökeres|1998-06-04|28|SWE|ST|0|65000|2029|right|189||57,22,5|92,87,77,78,40,89,92,81|86|0|-0.3|0
Ezri Konsa|1997-10-23|29|ENG|CB|0|40000|2027|right|180||50,2,1|82,47,75,71,88,80,91,82|84|0|-1.5|-1
Christos Tzolis|2002-01-30|24|GRE|LW|0|40000|2028|right|179||50,21,29|86,80,90,85,47,64,73,82|85|0|-3.3|-2
Noni Madueke|2002-03-10|24|ENG|RW|0|50000|2029|left|182||47,8,5|90,85,82,85,47,68,74,78|87|0|-3.9|-3
Mikel Merino|1996-06-22|30|ESP|CM|0|25000|2027|left|188||37,6,3|70,82,86,83,79,77,86,89|83|0|-0.2|0
Kai Havertz|1999-06-11|27|GER|ST|0|55000|2027|left|193||26,8,5|82,87,82,79,42,89,92,82|85|0|-2.1|-2
Illan Meslier|2000-03-02|26|FRA|GK|0|8000|2027|left|197|||78,78,81,70,82,75,72,56|78|0|-2.2|-2
Riccardo Calafiori|2002-05-19|24|ITA|LB|0|55000|2028|left|188||36,1,3|87,64,85,81,84,88,86,92|89|0|-2.1|-5
Martín Zubimendi|1999-02-02|27|ESP|DM|0|75000|2029|right|181||56,6,3|76,73,86,84,92,82,87,90|87|0|-2.3|-2
Bruno Guimarães|1997-11-16|29|BRA|CM|0|70000|2027|right|182||44,9,11|79,81,93,89,80,78,83,89|87|0|-2|-2
Declan Rice|1999-01-14|27|ENG|CM|0|120000|2027|right|188||56,5,12|81,79,93,91,81,85,94,94|89|0|-0.8|-1
Myles Lewis-Skelly|2006-09-26|20|ENG|LB|0|45000|2029|left|178||35,0,4|86,60,82,86,83,73,72,89|91|0|-6.2|-5
Zion Suzuki|2002-08-21|24|JPN|GK|1|20000|2028|right|190||25,0,0|84,82,83,80,85,77,79,63|86|0|-4.1|-6
Matty Cash|1997-08-07|29|POL|RB|1|22000|2028|right|185||48,3,5|84,63,80,82,83,76,79,81|82|0|-1.6|-2
Victor Lindelöf|1994-07-17|32|SWE|CB|1|5000|2026|right|187||30,0,1|67,41,71,67,82,79,81,72|78|0|-0.4|0
Taylor Harwood-Bellis|2002-01-30|24|ENG|CB|1|20000|2027|right|188|||72,46,70,67,85,82,85,80|83|0|-5|-5
Tyrone Mings|1993-03-13|33|ENG|CB|1|3000|2026|left|196||21,1,1|60,45,73,61,79,85,83,64|77|0|-0.4|0
Ross Barkley|1993-12-05|33|ENG|CM|1|4000|2026|right|189||23,3,1|61,75,82,83,70,77,87,80|78|0|-0.2|0
John McGinn|1994-10-18|32|SCO|CM|1|13000|2027|left|178||46,11,7|72,81,89,86,74,69,79,83|83|0|-2.7|-3
Boubacar Kamara|1999-11-23|27|FRA|DM|1|40000|2029|right|184||26,1,4|73,70,86,79,85,81,86,85|84|0|-2.6|-3
Emiliano Buendía|1996-12-25|30|ARG|LW|1|16000|2026|right|172||53,10,8|87,80,79,84,45,51,62,80|82|0|-1.3|-1
Nicolas Jackson|2001-06-20|25|SEN|ST|1|40000|2032|right|187||43,13,6|83,85,79,81,42,84,87,75|83|0|-4.5|-4
Matteo Ruggeri|2002-07-11|24|ITA|LB|1|28000|2029|left|187||47,0,7|85,66,83,82,80,78,83,89|85|0|-3.5|-4
Pau Torres|1997-01-16|29|ESP|CB|1|20000|2027|left|192||35,0,1|70,47,75,67,84,86,86,72|82|0|-1.7|-2
Alejandro Garnacho|2004-07-01|22|ARG|LW|1|28000|2031|right|180|5|42,8,4|86,77,77,87,49,65,66,86|85|0|-5.3|-4
Tammy Abraham|1997-10-02|29|ENG|ST|1|18000|2029|right|194||40,15,3|77,82,72,76,37,83,90,77|80|0|-2.2|-2
Ibrahim Mbaye|2008-01-24|18|SEN|RW|1|30000|2027|right|175||38,5,4|88,77,75,79,43,53,55,79|89|0|-6.4|-2
Ian Maatsen|2002-03-10|24|NED|LB|1|30000|2029|left|178||43,1,2|83,60,82,81,82,73,81,90|83|0|-2.8|-2
Amadou Onana|2001-08-16|25|BEL|DM|1|45000|2028|right|195||39,2,0|71,71,81,74,88,88,92,86|84|0|-4|-4
Lamare Bogarde|2004-01-05|22|NED|DM|1|18000|2027|right|185||44,0,0|71,66,76,76,83,79,88,83|84|0|-5.7|-2
Leon Goretzka|1995-02-06|31|GER|CM|1|12000|2029|right|189||50,5,5|71,75,85,85,72,77,82,87|81|0|-0.2|0
Aaron Wan-Bissaka|1997-11-26|29|COD|RB|1|15000|2030|right|183|20|33,0,3|77,57,77,84,80,74,79,84|79|0|0.7|1
João Gomes|2001-02-12|25|BRA|CM|1|40000|2029|right|176||41,1,3|82,77,89,89,80,66,77,85|84|0|-5.5|-5
Brian Madjo|2009-01-12|17|ENG|ST|1|12000|2031|right|193||5,0,0|74,75,62,67,38,83,74,65|85|0|-8.9|0
Marco Bizot|1991-03-10|35|NED|GK|1|1500|2026|right|193||14,0,0|79,77,80,71,77,77,79,58|78|0|-1.8|-2
James Wright|2004-12-02|22|ENG|GK|1|200|2026|right|188|||65,64,59,58,60,59,57,41|67|0|-5.9|-1
Johan Manzambi|2005-10-14|21|SUI|CM|1|50000|2029|right|182||49,10,10|80,81,90,82,79,75,86,90|91|0|-8|-4
Alysson|2006-05-05|20|BRA|RW|1|10000|2030|left|184||3,0,0|81,72,74,78,40,60,67,76|85|0|-8.5|-3
Modou Kéba Cissé|2005-08-04|21|SEN|CB|1|6000|2028||191|||62,42,68,61,79,77,79,68|82|0|-8.5|-4
George Hemmings|2007-04-03|19|ENG|CM|1|4500|2027|both|0||4,0,0|71,64,74,76,69,59,67,73|79|1|-9.6|0
Đorđe Petrović|1999-10-08|27|SRB|GK|2|28000|2029|right|194||40,0,0|84,82,87,79,89,86,80,65|85|0|-4.7|-5
Julián Araujo|2001-08-13|25|MEX|RB|2|8000|2028|right|176||14,1,0|80,61,69,77,80,65,70,79|77|0|-1.8|-2
Adrien Truffert|2001-11-20|25|FRA|LB|2|30000|2029|left|176||39,1,5|83,65,83,88,84,73,77,83|83|0|-2.4|-2
Lewis Cook|1997-02-03|29|ENG|CM|2|11000|2027|right|175||19,0,1|66,73,85,79,74,60,69,81|78|0|-1.1|-1
James Hill|2002-01-10|24|ENG|CB|2|23000|2028|right|184||31,0,3|78,44,74,69,87,78,82,75|85|0|-4|-5
Julio Soler|2005-02-16|21|ARG|LB|2|8000|2028|left|175||5,0,0|79,56,75,81,75,62,69,80|84|0|-7.9|-7
David Brooks|1997-07-08|29|WAL|RW|2|12000|2028|left|173||33,2,3|85,69,69,87,42,49,59,73|78|0|-0.5|0
Alex Scott|2003-08-21|23|ENG|CM|2|50000|2027|right|178||39,4,1|80,76,87,92,76,76,81,92|91|0|-5.9|-5
Evanilson|1999-10-06|27|BRA|ST|2|35000|2028|both|183||38,6,4|92,81,78,82,38,86,82,86|84|0|-3.5|-4
Ryan Christie|1995-02-22|31|SCO|CM|2|8000|2028|left|178||30,2,0|74,75,85,79,72,67,74,81|79|0|0.2|0
Ben Gannon-Doak|2005-11-11|21|SCO|RW|2|15000|2029|right|173||12,0,1|85,73,75,82,41,50,64,77|85|0|-7.3|-3
Tyler Adams|1999-02-14|27|USA|DM|2|25000|2027|right|175||28,2,2|73,65,83,80,85,67,82,85|82|0|-2.7|-3
António Silva|2003-10-30|23|POR|CB|2|25000|2026|right|187||37,1,1|74,48,74,69,86,82,84,71|86|0|-4.7|-5
Adam Smith|1991-04-29|35|ENG|RB|2|300|2026|right|174||23,0,2|67,49,73,78,70,59,63,59|68|0|0.7|1
Marcus Tavernier|1999-03-22|27|ENG|AM|2|25000|2028|left|178||35,8,4|84,82,85,79,49,61,72,84|82|0|-2.1|-2
Fraser Forster|1988-03-17|38|ENG|GK|2|400|2026|right|201|||70,71,73,68,81,73,64,55|72|0|-0.3|0
Bafodé Diakité|2001-01-06|25|FRA|CB|2|25000|2029|right|184||20,0,0|73,46,74,73,88,77,83,75|82|0|-2.8|-3
Justin Kluivert|1999-05-05|27|NED|AM|2|25000|2027|both|173||22,2,0|80,81,81,87,51,56,68,81|82|0|-2.5|-3
Michele Di Gregorio|1997-07-27|29|ITA|GK|2|10000|2028|right|187|72|38,0,0|79,79,83,80,79,75,79,61|80|0|0.2|0
Amine Adli|2000-05-10|26|MAR|LW|2|20000|2029|left|180||34,3,3|83,81,75,83,45,60,70,80|80|0|-2.1|-2
Eli Junior Kroupi|2006-06-23|20|FRA|ST|2|70000|2029|right|179||35,13,0|91,88,73,82,35,83,79,83|93|0|-6.2|-3
Juanlu Sánchez|2003-08-15|23|ESP|RB|2|10000|2028|right|186||35,0,3|80,58,75,78,76,74,79,82|81|0|-4.3|-3
Alex Tóth|2005-10-23|21|HUN|CM|2|12000|2030|right|181||20,1,3|73,69,82,81,71,68,77,82|84|0|-7.3|-3
Max Aarons|2000-01-04|26|ENG|RB|2|2500|2028|right|177||30,1,0|76,52,66,69,73,59,64,78|71|0|-0|0
Daniel Jebbison|2003-08-13|23|CAN|ST|2|6000|2028|right|190||2,0,0|74,77,68,74,34,75,79,70|79|0|-5.1|-4
Álvaro Rodríguez|2004-07-14|22|URU|ST|2|10000|2028|left|193||36,7,5|75,76,72,74,38,88,89,75|83|0|-6|-5
Rayan|2006-08-03|20|BRA|RW|2|60000|2030|left|187||17,5,3|87,83,80,86,49,72,80,85|91|0|-8.2|-2
Veljko Milosavljević|2007-06-28|19|SRB|CB|2|20000|2029|right|192||12,0,0|75,44,72,62,81,80,85,70|87|0|-8.9|-4
Caoimhín Kelleher|1998-11-23|28|IRL|GK|3|28000|2029|right|188||38,0,0|85,88,84,79,84,87,82,62|85|0|-4.9|-5
Aaron Hickey|2002-06-10|24|SCO|RB|3|16000|2027|both|185||27,1,0|80,58,72,78,83,76,82,86|83|0|-3.6|-5
Rico Henry|1997-07-08|29|JAM|LB|3|13000|2026|left|170||30,0,0|89,56,76,81,77,62,64,81|79|0|-0.8|-1
Sepp van den Berg|2001-12-20|25|NED|CB|3|32000|2028|right|192||38,0,2|73,46,74,66,84,91,91,79|83|0|-2.6|-2
Yehor Yarmolyuk|2004-03-01|22|UKR|CM|3|32000|2030|right|180||42,1,2|80,72,84,88,81,71,78,92|88|0|-5.7|-4
Kevin Schade|2001-11-27|25|GER|LW|3|35000|2027|right|185||39,8,4|89,80,81,86,47,71,77,79|84|0|-5|-5
Mathias Jensen|1996-01-01|30|DEN|CM|3|10000|2026|right|180||42,5,3|69,67,85,79,70,66,83,88|79|0|0.2|0
Igor Thiago|2001-06-26|25|BRA|ST|3|65000|2030|right|190||41,25,1|81,91,73,79,37,92,93,80|86|0|-4.3|-4
Josh Dasilva|1998-10-23|28|ENG|CM|3|1500|2026|left|184||2,0,0|65,60,73,69,63,58,71,73|69|0|0.2|0
Dango Ouattara|2002-02-11|24|BFA|RW|3|35000|2029|left|177||41,7,10|92,80,81,85,42,53,67,81|86|0|-4.9|-3
Hákon Valdimarsson|2001-10-13|25|ISL|GK|3|2500|2029|right|195||7,0,0|68,74,78,69,76,73,69,51|73|0|-0.6|-1
Callum Wilson|1992-02-27|34|ENG|ST|3|4000|2026|right|180||35,7,1|76,83,74,83,36,71,77,66|79|0|-4|-4
Fábio Carvalho|2002-08-30|24|POR|AM|3|8000|2028|right|170||9,3,1|80,77,75,82,47,46,55,71|79|0|-3.4|-2
Antoni Milambo|2005-04-03|21|NED|AM|3|15000|2029|right|179||3,0,0|79,76,82,81,42,65,67,73|86|0|-7.7|-5
Mamadou Sangaré|2002-06-26|24|MLI|CM|3|40000|2029|left|181||31,3,4|81,75,90,81,78,71,81,89|87|0|-5.7|-4
Jaidon Anthony|1999-12-01|27|ENG|LW|3|20000|2029|right|183||38,9,4|87,80,78,81,43,60,70,81|81|0|-2.7|-3
Kristoffer Ajer|1998-04-17|28|NOR|CB|3|18000|2029|right|198||33,0,2|63,43,70,67,83,90,85,72|81|0|-2.7|-3
Nathan Collins|2001-04-30|25|IRL|CB|3|30000|2028|right|193||41,2,3|74,46,72,69,84,90,91,76|83|0|-4.2|-4
Keane Lewis-Potter|2001-02-22|25|ENG|LW|3|25000|2030|right|170||41,5,4|89,77,80,83,44,55,60,85|82|0|-2.2|-2
Mikkel Damsgaard|2000-07-03|26|DEN|AM|3|30000|2029|right|180||37,4,4|83,78,87,84,54,62,74,81|83|0|-2.1|-2
El Hadji Malick Diouf|2004-12-28|21|SEN|LB|3|28000|2029|left|177||41,0,5|88,62,81,85,81,72,74,85|87|0|-6.8|-3
Vitaly Janelt|1998-05-10|28|GER|DM|3|16000|2029|left|184||30,1,4|71,67,77,77,83,77,85,81|80|0|-2.2|-3
Ellery Balcombe|1999-10-15|27|ENG|GK|3|400|2026|right|190|||66,65,64,60,69,61,61,47|65|0|1.3|1
Michael Kayode|2004-07-10|22|ITA|RB|3|40000|2031|right|179||44,1,2|86,67,84,83,86,76,78,88|89|0|-6.5|-5
Kim Ji-soo|2004-12-24|22|KOR|CB|3|1800|2027|both|192||1,1,0|59,35,61,57,71,75,78,65|74|0|-6.8|-1
Gustavo Nunes|2005-11-20|21|BRA|LW|3|8100|2029|right|173||2,0,0|81,72,74,79,42,52,56,72|80|1|-7.8|0
Jannik Schuster|2006-05-16|20|AUT|CB|3|18000|2030|right|190||4,0,0|72,48,72,64,80,85,84,72|86|0|-8.5|-2
Kaye Furo|2007-02-06|19|BEL|ST|3|8000|2030|right|190||10,1,0|75,74,67,75,34,77,75,70|82|0|-8.9|0
Benjamin Fredrick|2005-05-28|21|NGA|CB|3|600|2029|right|187||14,0,0|51,34,59,51,69,66,66,63|70|0|-8.3|0
Bart Verbruggen|2002-08-18|24|NED|GK|4|40000|2027|right|193||41,0,0|87,86,88,79,89,83,82,64|87|0|-4.4|-4
Jaouen Hadjam|2003-03-26|23|ALG|LB|4|7000|2027|left|185||12,0,0|78,56,75,75,75,76,76,80|78|0|-4.9|-1
Pascal Struijk|1999-08-11|27|NED|CB|4|22000|2030|left|190||37,0,1|75,48,69,69,86,82,87,80|82|0|-3.1|-3
Lewis Dunk|1991-11-21|35|ENG|CB|4|3500|2026|right|192||34,1,0|60,42,74,67,83,86,90,67|81|0|-3.8|-4
Kaoru Mitoma|1997-05-20|29|JPN|LW|4|22000|2026|right|178||27,3,1|90,77,75,83,45,58,68,76|81|0|-0.1|0
Jack Hinshelwood|2005-04-11|21|ENG|DM|4|28000|2028|right|182||30,4,4|70,69,84,79,81,77,85,86|88|0|-6.1|-5
Stefanos Tzimas|2006-01-06|20|GRE|ST|4|18000|2029|both|186||12,3,2|83,82,67,73,37,77,79,76|86|0|-8|-3
Georginio Rutter|2002-04-20|24|FRA|ST|4|30000|2027|left|182||35,3,4|87,80,80,85,41,81,84,77|85|0|-2.9|-2
Yankuba Minteh|2004-07-22|22|GAM|RW|4|45000|2028|left|180||36,3,4|89,76,83,89,49,62,75,81|92|0|-5.3|-7
Promise David|2001-07-03|25|CAN|ST|4|17000|2028|right|195|224|34,12,3|75,84,67,73,37,84,90,78|80|0|-2.2|-2
Pascal Groß|1991-06-15|35|GER|CM|4|2500|2026|right|181||40,1,5|66,70,87,81,70,65,75,77|78|0|-0.1|0
Chema Andrés|2005-04-25|21|ESP|DM|4|20000|2029|right|190||38,4,2|66,66,81,73,81,85,89,83|86|0|-7|-3
Ibrahim Osman|2004-11-29|22|GHA|LW|4|7000|2028|right|179||15,0,2|74,73,77,81,42,56,58,76|82|0|-6.4|-5
Charalampos Kostoulas|2007-05-30|19|GRE|ST|4|25000|2029|right|185||26,2,1|84,79,74,79,35,79,76,74|87|0|-7|-3
Costinha|2000-03-26|26|POR|RB|4|7000|2030|right|181||29,1,0|81,55,70,76,76,67,73,80|76|0|-1|-1
Olivier Boscagli|1997-11-18|29|FRA|CB|4|15000|2029|left|181||17,1,1|75,46,76,70,87,71,78,70|80|0|-1.9|-2
Jason Steele|1990-08-18|36|ENG|GK|4|500|2026|right|188||5,0,0|74,75,75,69,70,71,69,55|73|0|-1|-1
Ferdi Kadıoğlu|1999-10-07|27|TUR|LB|4|35000|2027|right|174||44,1,0|89,63,82,83,85,69,75,88|84|0|-4|-4
Diego Gómez|2003-03-27|23|PAR|CM|4|25000|2029|right|183||40,10,1|78,78,81,83,78,76,84,91|87|0|-4.5|-7
Yasin Ayari|2003-10-06|23|SWE|CM|4|35000|2026|right|172||35,6,3|82,74,89,85,76,65,75,89|87|0|-4.2|-4
Mats Wieffer|1999-11-16|27|NED|RB|4|25000|2028|right|189||28,2,3|82,62,82,82,81,82,86,85|82|0|-2.5|-3
Evan Ferguson|2004-10-19|22|IRL|ST|4|20000|2028|right|188||22,5,2|82,82,69,79,38,81,85,77|85|0|-6.7|-4
Maxim De Cuyper|2000-12-22|26|BEL|LB|4|22000|2029|left|182||34,2,3|81,64,80,82,82,78,83,83|81|0|-2.3|-2
Michael Svoboda|1998-10-15|28|AUT|CB|4|900|2028|right|195|||57,35,59,55,67,75,72,65|67|0|0.2|0
Matt O'Riley|2000-11-21|26|DEN|CM|4|18000|2028|left|189||29,2,3|70,72,85,82,70,73,84,89|80|0|-2.4|-2
Malick Yalcouyé|2005-11-18|21|CIV|CM|4|12000|2028|right|169||3,0,0|78,70,81,83,72,57,67,84|84|0|-7.9|-3
Zadok Yohanna|2007-06-29|19|NGA|RW|4|500|2028|left|184|||64,61,60,62,31,45,55,64|70|0|-7.8|3
Tom McGill|2000-03-25|26|CAN|GK|4|500|2026|right|185|||69,67,66,59,61,65,62,47|66|0|1.1|1
Femi Azeez|2001-06-05|25|NGA|CM|4|9000|2027||0|||73,72,82,79,65,66,77,82|77|1|-2.2|-2
Luka Vušković|2007-02-24|19|CRO|CB|4|60000|2029|right|193||31,6,1|73,55,76,73,88,83,88,83|92|0|-5|-2
Emiliano Martínez|1992-09-02|34|ARG|GK|5|12000|2028|right|195||46,0,1|90,85,90,78,88,82,80,63|87|0|-3.2|-3
Marco Palestra|2005-03-03|21|ITA|RB|5|35000|2032|both|186||37,1,4|85,65,81,77,86,82,85,85|91|0|-6.1|-7
Wesley Fofana|2000-12-17|26|FRA|CB|5|28000|2028|right|188||37,0,2|75,51,74,71,85,85,85,77|82|0|-2.2|-2
Valentín Barco|2004-07-23|22|ARG|CM|5|40000|2028|left|172||30,2,4|80,76,88,91,76,66,76,84|89|0|-6.5|-5
Maxence Lacroix|2000-04-06|26|FRA|CB|5|50000|2028|right|190||42,1,2|76,48,85,72,87,88,89,80|86|0|-3.6|-4
Levi Colwill|2003-02-26|23|ENG|CB|5|50000|2028|left|187||5,0,1|76,48,78,71,88,84,91,86|91|0|-4.1|-5
Pedro Neto|2000-03-09|26|POR|RW|5|60000|2030|left|174||57,10,11|92,79,85,91,46,56,73,84|87|0|-3.5|-4
João Pedro|2001-09-26|25|BRA|ST|5|80000|2032|right|186||52,23,9|88,89,83,87,44,86,89,83|88|0|-3.7|-4
Cole Palmer|2002-05-06|24|ENG|AM|5|100000|2032|left|185||36,14,4|89,94,89,86,55,68,78,85|92|0|-1.1|-4
Jamie Gittens|2004-08-08|22|ENG|LW|5|30000|2031|right|178||27,1,5|88,76,84,84,46,57,64,85|89|0|-6.5|-6
Jordan Henderson|1990-06-17|36|ENG|DM|5|1200|2026|right|182||35,1,3|56,64,80,71,78,70,82,70|75|0|-1.4|-1
Morgan Rogers|2002-07-26|24|ENG|AM|5|90000|2030|right|187||57,13,11|85,85,90,91,57,76,82,87|93|0|-4.1|-6
Danny Welbeck|1990-11-26|36|ENG|ST|5|3000|2026|right|185||40,14,2|71,85,74,77,39,81,80,66|79|0|-0.4|0
Jorrel Hato|2006-03-07|20|NED|LB|5|40000|2031|left|182||35,2,1|84,64,80,81,85,72,80,86|90|0|-5.6|-4
Emmanuel Emegha|2003-02-03|23|NED|ST|5|25000|2032|right|196||12,6,2|79,86,70,72,38,87,87,76|86|0|-5.1|-5
Geovany Quenda|2007-04-30|19|POR|RW|5|42000|2033|left|172||28,6,7|88,74,85,84,44,52,56,81|92|0|-4.8|-5
Reece James|1999-12-08|27|ENG|RB|5|60000|2031|right|180||42,2,7|89,61,84,86,86,82,82,91|86|0|-2.1|-2
Moisés Caicedo|2001-11-02|25|ECU|DM|5|100000|2032|right|178||54,5,1|77,72,90,84,89,79,92,94|88|0|-1.1|-1
Malo Gusto|2003-05-19|23|FRA|RB|5|35000|2029|right|178||53,3,6|86,63,84,83,83,72,79,91|86|0|-3.8|-4
Teddy Sharman-Lowe|2003-03-30|23|ENG|GK|5|500|2027|right|189|||68,64,67,59,68,65,67,54|71|0|-4|-4
Pep Chavarría|1998-04-10|28|ESP|LB|5|10000|2029|left|174||36,1,2|83,60,74,80,76,68,69,83|78|0|-1.4|-2
Aarón Anselmino|2005-04-29|21|ARG|CB|5|10000|2030|right|186||13,1,1|74,42,71,64,80,80,77,71|83|0|-7.9|-4
Reggie Watson|2010-01-26|16|ENG|CM|5|8750|2027||0|||69,62,76,76,63,58,54,73|81|1|-9.6|3
Mahdi Nicoll-Jazuli|2010-01-06|16|ENG|CM|5|8750|2029||0|||68,64,73,73,68,60,57,75|81|1|-9.4|3
Josh Acheampong|2006-05-05|20|ENG|RB|5|25000|2028|right|190||30,2,0|88,63,77,75,78,81,81,87|89|0|-7|-5
Olutayo Subuloye|2007-12-18|19|ENG|CB|5|8750|2028||0|||69,44,63,61,81,75,73,69|82|1|-9.6|-2
Mike Penders|2005-07-31|21|BEL|GK|5|25000|2031|left|200||35,0,0|86,81,85,75,91,76,83,59|90|0|-6.8|-7
Estêvão|2007-04-24|19|BRA|RW|5|80000|2032|left|178||37,9,4|97,80,77,86,49,56,61,86|96|0|-4.9|-4
Gabriel Slonina|2004-05-15|22|USA|GK|5|3000|2027|right|193|||73,76,73,72,80,71,70,53|80|0|-7|-5
Roméo Lavia|2004-01-06|22|BEL|DM|5|22000|2029|right|181||20,0,0|75,69,78,79,81,83,88,86|84|0|-6.1|-2
Oliver Dovin|2002-07-11|24|SWE|GK|6|2000|2027|right|188|||76,69,76,65,65,72,68,54|74|0|-2.6|-3
Ethan Pinnock|1993-05-29|33|JAM|CB|6|3000|2026|left|194||8,0,0|57,39,69,67,80,82,87,63|78|0|-1.2|-2
Jay Dasilva|1998-04-22|28|WAL|LB|6|9000|2026|left|170||1,0,0|88,56,73,74,78,64,60,78|77|0|-2.2|-2
Bobby Thomas|2001-01-30|25|ENG|CB|6|2000|2029|right|186|||63,41,62,61,74,70,74,68|71|0|-0.9|-1
Jack Rudoni|2001-06-14|25|ENG|CM|6|3150|2027||0|||70,68,72,79,66,57,69,78|72|1|-0.9|-1
Matt Grimes|1995-07-15|31|ENG|CM|6|7000|2027|left|178|||67,71,85,78,71,61,76,84|78|0|-0.6|-1
Tatsuhiro Sakamoto|1996-10-22|30|JPN|LW|6|1800|2027|left|170|||75,69,60,79,33,41,48,67|71|0|0.8|1
Caleb Yirenkyi|2006-01-15|20|GHA|CM|6|10000|2029|right|182||28,3,5|70,68,82,77,70,67,71,81|83|0|-7.8|-2
Ellis Simms|2001-01-05|25|ENG|ST|6|6000|2026|right|191|||76,75,64,74,37,79,81,73|75|0|-1.7|-2
Ephron Mason-Clark|1999-08-25|27|JAM|ST|6|3150|2026||0|||76,71,66,75,27,71,72,71|72|1|-0.9|-1
Haji Wright|1998-03-27|28|USA|ST|6|16000|2026|right|191||4,1,1|81,81,66,76,35,81,87,79|80|0|-2.9|-3
Stephen Mfuni|2008-02-12|18|ENG|CB|6|1750|2027|left|193|14|1,0,0|56,31,57,50,71,73,62,58|74|1|-10.8|3
Ben Wilson|1992-08-09|34|ENG|GK|6|1750|2026||0|||79,76,79,73,76,78,75,54|77|1|-2|-1
Taiwo Awoniyi|1997-08-12|29|NGA|ST|6|8000|2026|right|183||18,4,2|80,78,64,77,36,71,79,74|76|0|-1.4|-1
Frank Onyeka|1998-01-01|28|NGA|CM|6|8000|2029|right|183||13,0,2|72,70,79,78,70,69,77,81|76|0|-1.4|-1
Loum Tchaouna|2003-09-08|23|FRA|RW|6|13000|2029|left|180||32,3,1|87,76,73,79,44,56,70,76|81|0|-4.6|-1
Carl Rushworth|2001-07-02|25|ENG|GK|6|16000|2026|left|191|||81,84,81,75,85,80,79,62|82|0|-3.1|-4
Kaine Kesler-Hayden|2002-10-23|24|ENG|RB|6|2200|2028|right|175|||76,56,70,71,68,60,62,76|74|0|-2.4|-4
Jake Bidwell|1993-03-21|33|ENG|CB|6|1750|2027||0|||60,43,67,63,79,77,79,64|75|1|-0.7|-1
Joel Latibeaudiere|2000-01-06|26|JAM|CB|6|3000|2026|right|180||1,0,0|67,46,70,62,76,71,73,63|73|0|-1.5|-2
Brandon Thomas-Asante|1998-12-29|27|GHA|ST|6|3150|2027|right|182||4,0,1|73,75,63,74,37,69,68,71|72|1|-1|-1
Aurèle Amenda|2003-07-31|23|SUI|CB|6|10000|2028|right|194||29,0,0|64,39,74,62,78,86,83,74|79|0|-4.9|-1
Dan Bentley|1993-07-13|33|ENG|GK|6|800|2026||193||3,0,0|75,75,72,61,75,72,71,57|73|0|0.6|1
Luke Woolfenden|1998-10-21|28|ENG|CB|6|2000|2027|right|193|||62,38,62,55,73,73,76,67|71|0|-0.9|-1
Milan van Ewijk|2000-09-08|26|NED|RB|6|5000|2028|right|175|||77,54,75,75,75,59,71,76|74|0|-1.6|-1
Josh Eccles|2000-04-06|26|ENG|CM|6|3150|2026||0|||67,66,78,72,66,60,66,78|72|1|-1.1|-1
Victor Torp|1999-07-30|27|DEN|CM|6|1200|2028|right|178|||65,58,73,70,62,57,60,74|68|0|-0|0
Yann Gboho|2001-01-14|25|CIV|LW|6|18000|2026|right|178||31,8,3|84,75,76,86,45,57,67,75|80|0|-2.4|-2
Gustavo Hamer|1997-06-24|29|NED|CM|6|15000|2026|right|169|||78,73,85,83,73,54,65,82|79|0|-1.8|-1
Sidiki Cherif|2006-12-15|20|GUI|ST|6|18000|2029|right|188||33,6,1|82,79,68,81,37,82,77,72|88|0|-7.6|-6
Dean Henderson|1997-03-12|29|ENG|GK|7|28000|2027|right|188||40,0,0|87,84,87,79,80,82,77,64|85|0|-3.6|-4
Tyrick Mitchell|1999-09-01|27|ENG|LB|7|25000|2026|left|181||42,1,2|84,63,76,86,84,73,81,86|82|0|-3.4|-3
Chadi Riad|2003-06-17|23|MAR|CB|7|15000|2028|left|186||12,0,2|68,43,75,67,86,77,77,71|83|0|-5.6|-5
Axel Disasi|1998-03-11|28|FRA|CB|7|15000|2028|right|191|5|17,1,0|67,45,69,68,82,82,90,75|80|0|-3|-3
Jaydee Canvot|2006-07-29|20|FRA|CB|7|28000|2028|right|188||26,0,0|71,50,72,70,87,80,82,75|87|0|-7.3|-3
Ismaïla Sarr|1998-02-25|28|SEN|RW|7|40000|2028|right|185||40,15,4|94,84,84,80,45,66,77,83|85|0|-3.6|-4
Jefferson Lerma|1994-10-25|32|COL|DM|7|6000|2026|right|180||40,0,6|62,63,89,77,76,70,75,86|79|0|-0.2|0
Eddie Nketiah|1999-05-30|27|ENG|ST|7|10000|2028|right|175||14,2,0|81,81,68,77,34,70,70,73|77|0|-0.2|0
Yeremy Pino|2002-10-20|24|ESP|RW|7|30000|2029|right|174||42,4,4|91,75,78,86,44,54,64,80|85|0|-2.4|-2
Dwight McNeil|1999-11-22|27|ENG|LW|7|18000|2026|left|183||25,0,1|86,75,73,84,49,66,71,82|80|0|-4.2|-4
Zavier Gozo|2007-03-22|19|USA|RW|7|6000|2026|right|180|||81,67,71,75,38,51,56,74|82|0|-9.9|-2
Jean-Philippe Mateta|1997-06-28|29|FRA|ST|7|30000|2026|right|192||39,14,0|81,84,72,79,34,83,91,79|82|0|-0.2|0
Takehiro Tomiyasu|1998-11-05|28|JPN|CB|7|5000|2029|right|187||9,0,0|64,44,64,62,79,78,77,67|75|0|-1.9|-2
Daichi Kamada|1996-08-05|30|JPN|AM|7|10000|2026|right|180||35,2,1|79,75,77,87,49,65,67,76|79|0|-0|0
Will Hughes|1995-04-17|31|ENG|CM|7|5000|2026|left|185||37,0,1|70,68,81,80,72,67,75,80|77|0|1|1
Adam Wharton|2004-02-06|22|ENG|DM|7|70000|2028|left|182||39,1,6|81,72,91,79,88,84,90,87|95|0|-6|-7
Honest Ahanor|2008-02-23|18|ITA|CB|7|30000|2027|left|184|64|35,1,0|70,52,74,68,85,82,72,76|91|0|-6.9|-3
Jørgen Strand Larsen|2000-02-06|26|NOR|ST|7|40000|2029|right|193||41,9,2|83,87,76,77,41,88,85,81|84|0|-5.9|-6
Quinten Timber|2001-06-17|25|NED|CM|7|25000|2029|right|176||40,4,4|76,77,84,87,76,64,78,90|82|0|-2.2|-2
Darío Osorio|2004-01-24|22|CHI|RW|7|15000|2029|left|184|198|37,6,10|84,79,76,79,43,64,71,76|85|0|-5.7|-4
Anan Khalaili|2004-09-03|22|ISR|RW|7|23000|2027|right|183||47,6,5|89,77,76,85,38,60,76,80|86|0|-6.5|-4
Chris Richards|2000-03-28|26|USA|CB|7|28000|2026|right|189||40,2,0|70,44,74,68,88,83,87,79|83|0|-3|-3
Cheick Doucouré|2000-01-08|26|MLI|DM|7|10000|2028|right|180|||70,65,78,80,80,75,76,76|77|0|-2.3|-2
Evann Guessand|2001-07-01|25|CIV|RW|7|25000|2029|right|188|1|34,4,1|87,77,78,85,46,61,72,75|82|0|-2.1|-2
Óscar Mingueza|1999-05-13|27|ESP|RB|7|18000|2029|right|184||47,1,6|82,60,79,82,80,73,82,86|81|0|-2.6|-3
Remi Matthews|1994-02-10|32|ENG|GK|7|200|2026|right|183|||64,69,67,62,60,64,64,46|65|0|3|3
Ben Chilwell|1996-12-21|30|ENG|LB|7|10000|2026|left|180||20,0,2|82,57,75,80,78,74,73,88|79|0|-6|-6
Walter Benítez|1993-01-19|33|ARG|GK|7|4000|2027|right|191||5,0,0|83,78,80,70,85,81,75,52|80|0|-1|-1
Jordan Pickford|1994-03-07|32|ENG|GK|8|13000|2028|left|185||42,0,0|85,86,89,78,78,84,80,60|85|0|-1.7|-2
Ainsley Maitland-Niles|1997-08-29|29|ENG|RB|8|10000|2026|right|180||38,2,4|84,59,76,74,78,73,73,82|78|0|-0.8|-1
Jarrad Branthwaite|2002-06-27|24|ENG|CB|8|40000|2029|left|195||10,1,1|69,50,72,68,86,90,92,78|85|0|-2.9|-2
Michael Keane|1993-01-11|33|ENG|CB|8|3000|2026|right|188||35,3,1|64,44,76,64,78,82,84,63|77|0|-0|0
James Tarkowski|1992-11-19|34|ENG|CB|8|5000|2027|right|185||40,2,3|69,49,78,72,85,81,84,66|81|0|-0.3|0
Kiernan Dewsbury-Hall|1998-09-06|28|ENG|CM|8|35000|2029|left|176||35,8,6|72,80,90,87,72,68,75,89|83|0|-2.1|-2
Jack Grealish|1995-09-10|31|ENG|LW|8|20000|2026|right|180|14|22,2,6|78,74,84,95,47,62,71,81|83|0|-3.3|-3
Thierno Barry|2002-10-21|24|FRA|ST|8|30000|2028|right|195||41,8,0|81,83,71,79,38,91,89,78|85|0|-6.5|-3
Mark Travers|1999-05-18|27|IRL|GK|8|3000|2028|right|191||2,0,0|74,76,74,68,76,70,69,51|74|0|-1|-1
Jake O'Brien|2001-05-15|25|IRL|RB|8|18000|2027|right|197||40,1,1|81,59,77,79,81,87,88,86|81|0|-2.7|-3
Vitalii Mykolenko|1999-05-29|27|UKR|LB|8|25000|2028|left|180||36,0,1|86,59,79,80,82,75,81,91|82|0|-5.5|-5
Tyrique George|2006-02-04|20|ENG|LW|8|20000|2029|right|181||22,3,1|87,75,78,80,43,62,65,79|88|0|-8|-6
Tyler Dibling|2006-02-17|20|ENG|RW|8|17000|2028|left|178||17,0,0|84,72,75,84,41,54,65,76|84|0|-6.9|-2
Brennan Johnson|2001-05-23|25|WAL|RW|8|30000|2029|right|186||41,4,1|90,79,83,80,46,65,77,84|82|0|-4.5|-4
Christian Nørgaard|1994-03-10|32|DEN|DM|8|5000|2026|right|187||20,0,3|63,62,84,71,78,77,81,77|78|0|0.2|0
Charly Alcaraz|2002-11-30|24|ARG|CM|8|15000|2026|right|176||22,1,1|80,74,82,82,73,63,74,84|82|0|-3.6|-5
Hayden Hackney|2002-06-26|24|ENG|CM|8|7200|2028||0|||73,67,81,78,70,67,70,81|77|1|-3.8|-1
Tom King|1995-03-09|31|WAL|GK|8|100|2026|right|194|||60,62,61,58,65,60,56,41|61|0|4.3|4
Merlin Röhl|2002-07-05|24|GER|AM|8|16000|2028|right|192||20,1,0|73,83,82,80,44,73,78,72|81|0|-3.9|-1
James Garner|2001-03-13|25|ENG|DM|8|45000|2029|right|182||41,3,7|75,66,88,77,89,80,85,85|85|0|-6.1|-6
Harrison Armstrong|2007-01-19|19|ENG|CM|8|12000|2027|right|185||15,0,2|72,69,78,82,66,70,72,83|85|0|-8.3|-3
Bernd Leno|1992-03-04|34|GER|GK|9|6000|2026|right|190||38,0,0|84,82,88,79,81,83,80,67|84|0|-2.8|-3
Kenny Tete|1995-10-09|31|NED|RB|9|8000|2027|right|180||23,1,0|79,57,75,83,77,72,74,91|79|0|0|0
Calvin Bassey|1999-12-31|26|NGA|CB|9|28000|2026|left|185||38,1,1|73,48,77,67,90,82,80,75|83|0|-4.4|-4
Jorge Cuenca|1999-11-17|27|ESP|CB|9|8000|2027|left|190||22,0,0|69,38,65,63,80,79,82,71|77|0|-1.9|-2
Joachim Andersen|1996-05-31|30|DEN|CB|9|20000|2028|right|192||35,0,1|72,50,69,70,83,93,90,74|83|0|-3.7|-4
Harrison Reed|1995-01-27|31|ENG|CM|9|2000|2026|right|181||14,2,1|61,63,80,73,67,61,73,74|72|0|1.6|2
Gonzalo García|2004-03-24|22|ESP|ST|9|30000|2029|both|182||42,10,3|82,87,72,80,38,79,79,81|87|0|-5.2|-5
César Palacios|2004-11-11|22|ESP|AM|9|7500|2026|right|182||7,0,0|76,78,77,78,47,60,65,67|81|0|-6.4|-4
Rodrigo Muniz|2001-05-04|25|BRA|ST|9|20000|2029|right|186||25,1,1|78,84,67,80,32,80,80,80|80|0|-2.3|-2
Tom Cairney|1991-01-20|35|SCO|CM|9|500|2026|left|185||29,2,1|54,65,81,71,64,67,71,69|71|0|-0.1|0
Kevin|2003-01-04|23|BRA|LW|9|25000|2029|right|176||36,8,6|89,78,77,84,45,56,68,76|84|0|-4.5|-2
Oscar Bobb|2003-07-12|23|NOR|RW|9|28000|2030|left|177||34,0,1|88,77,77,87,46,58,66,77|85|0|-4.4|-2
Hugo Larsson|2004-06-27|22|SWE|CM|9|28000|2028|right|187|101|34,2,3|78,77,87,80,74,74,85,88|87|0|-5.5|-3
Sander Berge|1998-02-14|28|NOR|DM|9|25000|2028|right|195||41,0,1|68,66,79,74,84,90,91,88|82|0|-2.5|-2
Alex Iwobi|1996-05-03|30|NGA|LW|9|20000|2027|right|183||39,4,5|87,77,80,87,46,63,79,81|83|0|-3|-3
Jonah Kusi-Asare|2007-07-04|19|SWE|ST|9|3000|2030|right|196||11,0,0|69,70,56,67,31,78,76,69|78|0|-9.7|-2
Shea Charles|2003-11-05|23|NIR|DM|9|15000|2026|right|189||5,2,0|63,63,81,73,80,82,88,83|82|0|-5.7|-3
Manuel Ángel|2004-03-15|22|ESP|CM|9|5000|2026|right|170||7,0,0|73,65,76,83,65,54,71,82|80|0|-6.6|-4
Timothy Castagne|1995-12-05|31|BEL|RB|9|8000|2026|right|185||39,0,1|77,57,81,79,80,82,79,80|79|0|0.3|0
David Affengruber|2001-03-19|25|AUT|CB|9|20000|2026|right|185||39,1,2|71,42,72,71,88,78,84,80|82|0|-3.5|-4
Benjamin Lecomte|1991-04-26|35|FRA|GK|9|800|2026|left|186||7,0,0|74,77,78,76,70,73,70,56|75|0|-1.5|-1
Josh King|2007-01-03|19|ENG|AM|9|25000|2028|right|173||38,2,2|88,76,76,85,52,65,62,79|89|0|-6.8|-4
Ryan Sessegnon|2000-05-18|26|ENG|LB|9|22000|2026|left|178||31,3,3|87,66,83,82,76,71,75,88|81|0|-2.3|-2
Emile Smith Rowe|2000-07-28|26|ENG|AM|9|20000|2028|right|182||43,5,0|78,82,78,86,53,70,73,78|81|0|-3.7|-4
Antonee Robinson|1997-08-08|29|USA|LB|9|22000|2027|left|183||28,1,1|83,58,73,81,85,74,78,85|81|0|-1.1|-1
Jack Butland|1993-03-10|33|ENG|GK|10|1500|2027|right|196||48,0,0|81,73,74,70,84,73,72,56|77|0|0.1|0
Lewie Coyle|1995-10-15|31|ENG|CB|10|2025|2028||0|||64,39,64,60,78,71,75,67|73|1|0.5|0
Ryan Giles|2000-01-26|26|ENG|LB|10|4500|2026|left|183|||79,55,72,75,73,67,70,75|74|0|-1.4|-2
Charlie Hughes|2003-10-16|23|ENG|CB|10|2025|2027||0|||62,40,68,59,74,73,69,62|73|1|-5|1
Hidemasa Morita|1995-05-10|31|JPN|CM|10|8000|2029|right|177||45,1,5|73,69,83,84,74,64,74,83|79|0|0.1|0
Semi Ajayi|1993-11-09|33|NGA|CB|10|700|2026|right|193|||51,41,65,55,72,78,78,58|71|0|0.8|0
Sorba Thomas|1999-01-25|27|WAL|LW|10|14000|2027|right|185||2,0,0|80,75,78,83,40,61,67,81|79|0|-2.8|-3
Eliot Matazo|2002-02-15|24|BEL|CM|10|2000|2027|right|170|||72,61,72,75,66,49,59,75|74|0|-2.1|-3
Oli McBurnie|1996-06-04|30|SCO|ST|10|2500|2027|right|188|||74,72,68,71,30,75,79,65|73|0|0.4|0
Mohamed Belloumi|2002-06-01|24|ALG|RW|10|4000|2027|left|177|||80,68,71,75,42,48,55,75|74|0|-3|1
Joe Gelhardt|2002-05-04|24|ENG|ST|10|7000|2026|left|179|||82,78,65,77,30,66,73,73|79|0|-3.5|-2
Dillon Phillips|1995-06-11|31|ENG|GK|10|450|2027|right|188|||68,66,71,64,66,65,62,46|68|0|2.6|2
Jens Hjertø-Dahl|2005-10-31|21|NOR|CM|10|10000|2028|both|194|||69,72,81,72,75,78,79,82|84|0|-7.7|-3
John Egan|1992-10-20|34|IRL|CB|10|1000|2026|right|185||3,0,0|55,39,69,60,80,70,75,62|73|0|-1.3|-1
Paddy McNair|1995-04-27|31|NIR|CB|10|1500|2026|right|189||1,0,0|57,38,69,61,73,79,73,69|72|0|0.7|0
Brooke Norton-Cuffy|2004-01-12|22|ENG|RB|10|15000|2028|right|181||29,2,1|81,56,74,79,82,71,76,84|85|0|-6.1|-6
Konstantinos Tzolakis|2002-11-08|24|GRE|GK|10|18000|2026|both|193||36,0,0|81,84,87,74,84,78,79,61|86|0|-4.2|-6
Óscar Zambrano|2004-04-20|22|ECU|CM|10|2025|2026||0|||64,61,74,74,61,57,68,78|73|1|-6.3|0
Elliot Stroud|2002-06-22|24|SWE|LW|10|5000|2027|left|185||3,0,0|81,71,70,75,43,57,66,74|77|0|-3.1|-1
Lucas Herrington|2007-09-05|19|AUS|CB|10|4500|2028|right|193||1,0,0|63,37,63,59,74,78,75,70|80|0|-10.2|-2
Matt Targett|1995-09-18|31|ENG|LB|10|3000|2026|left|183||1,0,0|72,54,74,76,78,67,71,76|75|0|0.2|0
Darko Gyabi|2004-02-18|22|ENG|CM|10|2000|2027|right|196|||61,61,78,62,68,71,75,74|74|0|-6.5|-1
Matt Crooks|1994-01-20|32|ENG|AM|10|1500|2028|right|191|||64,70,77,74,42,65,67,70|72|0|0.3|1
Kieran Dowell|1997-10-10|29|ENG|AM|10|1500|2026|left|183||7,1,0|75,65,70,70,37,61,60,68|69|0|1.2|1
Regan Slater|1999-09-11|27|ENG|DM|10|3500|2028|right|171|||68,58,74,66,76,61,70,79|73|0|-1.2|-1
Ilyas Ansah|2004-11-08|22|GER|ST|10|12000|2029|right|197||36,5,3|81,77,69,73,34,88,83,74|83|0|-5.8|-4
Lucas Gourna-Douath|2003-08-05|23|FRA|DM|10|6000|2026|right|185||16,0,0|65,60,74,72,76,76,86,77|78|0|-4.8|-2
Nobel Mendy|2004-09-03|22|SEN|CB|10|7500|2029|left|187||25,2,0|69,43,66,62,80,78,81,70|80|0|-6.5|-2
Abdülkadir Ömür|1999-06-25|27|TUR|RW|10|1500|2026|left|168||25,0,2|72,66,64,74,34,37,47,68|69|0|0.7|0
Christos Mouzakitis|2006-12-25|20|GRE|CM|10|25000|2028|left|180||34,1,2|79,73,83,88,74,70,73,84|87|0|-7.1|-2
Tim Iroegbunam|2003-06-30|23|ENG|CM|10|18000|2026|right|183||31,0,3|75,72,86,80,73,70,77,86|85|0|-4.9|-4
Robinio Vaz|2007-02-17|19|FRA|ST|10|18000|2029|right|185|79|32,5,4|77,82,77,77,32,73,70,74|85|0|-7.8|-3
Mohamed-Ali Cho|2004-01-19|22|FRA|RW|10|15000|2027|left|182||31,5,4|81,80,76,81,44,63,65,80|82|0|-6.1|-2
Alex Palmer|1996-08-10|30|ENG|GK|11|900|2027|right|191|||70,70,71,67,70,70,66,53|70|0|1.5|2
Darnell Furlong|1995-10-31|31|ENG|RB|11|3500|2027|right|183|||75,54,79,73,76,76,78,74|75|0|0.1|0
Leif Davis|1999-12-31|26|ENG|LB|11|20000|2028|left|182|||86,59,78,78,79,71,77,88|80|0|-3.1|-3
Cédric Kipré|1996-12-09|30|CIV|CB|11|2200|2029|right|193|||60,40,65,52,74,80,79,70|73|0|0|0
Azor Matusiwa|1998-04-28|28|NED|DM|11|11000|2028|right|173|||71,65,80,81,78,68,74,84|78|0|-2.4|-3
Issa Diop|1997-01-09|29|MAR|CB|11|8000|2026|right|194||20,1,0|63,45,63,64,78,86,86,72|77|0|-1.1|-1
Abdul Fatawu|2004-03-08|22|GHA|RW|11|20000|2028|left|177||3,0,0|89,76,80,80,41,57,66,83|87|0|-7.1|-5
Sindre Walle Egeli|2006-06-21|20|NOR|RW|11|250|2029|left|182||8,2,2|60,58,62,60,26,38,53,59|66|0|-5.9|1
Zian Flemming|1998-08-01|28|NED|ST|11|12000|2028|right|185||32,12,0|76,82,69,74,38,80,81,77|78|0|-1.9|-1
Julio Enciso|2004-01-23|22|PAR|AM|11|25000|2028|right|173||30,3,8|86,74,85,86,47,60,70,81|87|0|-6.1|-4
Jaden Philogene|2002-02-08|24|ENG|LW|11|18000|2028|right|181|||83,77,79,83,40,63,71,78|83|0|-4.6|-4
Florentino Luís|1999-08-19|27|POR|DM|11|16000|2027|right|184||40,1,2|66,59,78,74,83,78,84,84|79|0|-1.8|-1
Jack Taylor|1998-06-23|28|IRL|CM|11|3000|2027|right|185||3,0,0|66,74,73,76,64,64,71,76|72|0|-0.8|-1
Emersonn|2004-07-16|22|BRA|ST|11|8000|2030|right|193||30,7,2|76,78,67,74,30,80,80,70|81|0|-6|-4
Kasey McAteer|2001-11-22|25|IRL|RW|11|10000|2028|right|177||3,0,0|84,73,74,80,38,57,66,76|78|0|-2.5|-3
Saša Lukić|1996-08-13|30|SER|CM|11|10000|2026|right|182||30,2,3|75,69,83,82,73,69,75,84|79|0|-0.3|0
Jacob Greaves|2000-09-12|26|ENG|CB|11|16000|2028|left|193|||66,48,69,65,83,84,87,77|80|0|-3.5|-3
Exequiel Palacios|1998-10-05|28|ARG|CM|11|25000|2029|right|177||26,0,1|76,71,87,81,75,65,82,90|82|0|-1.6|-2
Dara O'Shea|1999-03-04|27|IRL|CB|11|16000|2029|right|189||1,0,0|67,50,74,67,83,84,82,73|80|0|-3.3|-3
David Button|1989-02-27|37|ENG|GK|11|250|2028|right|191|||69,74,71,63,71,70,68,52|70|0|-0.3|0
Christian Walton|1995-11-09|31|ENG|GK|11|900|2027|left|195|||71,67,73,67,76,73,68,51|71|0|1.5|2
Chuba Akpom|1995-10-09|31|ENG|ST|11|6000|2027|right|183|||76,82,70,75,38,72,80,72|78|0|-0.5|-1
Marcelino Núñez|2000-03-01|26|CHI|CM|11|14000|2028|right|173||1,1,0|74,75,83,82,72,59,68,86|79|0|-2.8|-3
Anis Mehmeti|2001-01-09|25|ALB|AM|11|4950|2028|right|180||4,1,0|76,72,77,76,47,61,66,70|74|1|-1.6|-1
Kjell Scherpen|2000-01-23|26|NED|GK|11|8000|2027|right|206||40,0,0|78,82,77,75,86,75,72,56|79|0|-1.9|-2
Daizen Maeda|1997-10-20|29|JPN|LW|11|13000|2026|right|173||46,9,9|86,75,74,84,41,48,63,73|80|0|-1.4|-2
Abdoul Ouattara|2005-10-22|21|CIV|RB|11|15000|2028||180||30,2,1|82,65,76,78,78,71,75,86|84|0|-7|-4
Jack Clarke|2000-11-23|26|ENG|LW|11|15000|2028|right|181|||87,77,72,81,41,61,65,76|79|0|-2.9|-3
James Trafford|2002-10-10|24|ENG|GK|12|25000|2029|right|192||16,0,0|87,85,82,80,82,79,83,60|85|0|-5.6|-3
Jayden Bogle|2000-07-27|26|ENG|RB|12|15000|2027|right|178||39,2,4|86,58,80,78,80,70,78,79|80|0|-2.5|-3
Gabriel Gudmundsson|1999-04-29|27|SWE|LB|12|20000|2028|left|181||38,1,1|77,57,83,84,81,71,78,91|81|0|-2.7|-3
Ethan Ampadu|2000-09-14|26|WAL|DM|12|30000|2029|right|182||40,1,1|74,68,83,81,86,79,82,87|83|0|-2.5|-2
Tarik Muharemović|2003-02-28|23|BIH|CB|12|25000|2030|left|192||35,2,2|69,51,71,73,84,90,89,80|86|0|-5.5|-4
Joe Rodon|1997-10-22|29|WAL|CB|12|18000|2027|right|193||38,2,0|67,48,73,59,85,86,84,77|81|0|-2|-2
Daniel James|1997-11-10|29|WAL|RW|12|10000|2028|right|171||21,0,0|85,70,72,83,44,50,56,78|78|0|-1|-1
Sean Longstaff|1997-10-30|29|ENG|CM|12|15000|2028|right|187||28,3,2|72,75,85,77,75,73,84,79|79|0|-1|-1
Dominic Calvert-Lewin|1997-03-16|29|ENG|ST|12|22000|2027|right|189||39,15,1|85,83,72,75,42,87,84,75|82|0|-2.7|-3
Harry Wilson|1997-03-22|29|WAL|RW|12|25000|2029|left|173||41,11,8|90,77,79,84,48,53,63,82|82|0|-1.4|-1
Brenden Aaronson|2000-10-22|26|USA|AM|12|22000|2026|right|177||43,4,5|84,84,80,85,47,64,69,80|82|0|-3|-3
Lukas Nmecha|1998-12-14|28|GER|ST|12|10000|2026|right|185||37,7,3|82,79,72,71,38,78,77,76|77|0|-1.4|-1
Jaka Bijol|1999-02-05|27|SVN|CB|12|20000|2029|right|190||31,1,3|70,48,72,62,83,82,91,72|81|0|-2.5|-3
Michael Zetterer|1995-07-12|31|GER|GK|12|4000|2028|both|187||29,0,0|79,80,79,69,75,75,75,55|78|0|0.9|1
Anton Stach|1998-11-15|28|GER|DM|12|28000|2028|right|194||34,5,3|69,74,83,77,80,88,92,86|82|0|-2|-2
Noah Okafor|2000-05-24|26|SUI|LW|12|25000|2028|right|185||34,8,3|87,84,73,83,49,65,73,80|82|0|-2.4|-2
Alex Cairns|1993-01-04|33|ENG|GK|12|50|2027|right|183|||66,58,61,58,53,58,56,40|60|0|4.1|5
Ao Tanaka|1998-09-10|28|JPN|CM|12|13000|2027|right|180||35,4,0|73,75,83,82,70,65,71,84|79|0|-1.7|-2
Jean-Mattéo Bahoya|2005-05-07|21|FRA|LW|12|25000|2028|right|180|101|37,4,4|87,78,78,83,46,60,70,79|85|0|-6.4|-1
James Justin|1998-02-23|28|ENG|RB|12|12000|2028|both|183||34,3,1|84,61,74,72,80,76,71,84|78|0|-1.7|-1
Melvin Bard|2000-11-06|26|FRA|LB|12|10000|2027|left|173|139|37,2,1|83,55,78,83,77,65,69,80|78|0|-2.2|-2
Nico Elvedi|1996-09-30|30|SUI|CB|12|8000|2026|right|189||39,2,3|68,45,74,60,82,79,84,76|79|0|-0.6|-1
Ilia Gruev|2000-05-06|26|BUL|DM|12|12000|2026|left|185||26,0,3|69,62,81,75,77,80,86,80|78|0|-1.9|-2
Jayden Lienou|2008-04-08|18|WAL|LB|12|4500|2027|left|0|||78,45,68,73,69,62,60,73|82|1|-10.4|-2
Alisson Becker|1992-10-02|34|BRA|GK|13|15000|2026|right|193||38,0,0|90,85,89,82,89,88,81,68|88|0|-0.9|-1
Joe Gomez|1997-05-23|29|ENG|CB|13|13000|2026|right|188||33,0,2|72,47,75,66,81,80,84,76|79|0|-1.2|-1
Wataru Endo|1993-02-09|33|JPN|DM|13|4000|2026|right|178||12,0,1|62,60,82,75,80,71,84,78|78|0|-0.4|0
Virgil van Dijk|1991-07-08|35|NED|CB|13|15000|2026|right|195||58,9,4|63,55,82,71,88,94,94,74|86|0|0.7|1
Jérémy Jacquet|2005-07-13|21|FRA|CB|13|55000|2030|right|190||19,0,0|75,48,77,74,87,88,90,81|92|0|-7|-4
Milos Kerkez|2003-11-07|23|HUN|LB|13|35000|2029|left|180||48,2,2|88,65,79,81,84,77,81,91|88|0|-4.8|-6
Florian Wirtz|2003-05-03|23|GER|AM|13|100000|2029|right|177||52,7,12|88,83,93,92,55,61,74,84|95|0|-1.4|-7
Dominik Szoboszlai|2000-10-25|26|HUN|AM|13|100000|2027|right|187||53,13,12|88,83,96,87,57,73,78,89|89|0|-1.6|-2
Alexander Isak|1999-09-21|27|SWE|ST|13|85000|2030|right|190||25,5,4|91,87,80,88,38,85,90,82|87|0|-0.3|0
Alexis Mac Allister|1998-12-24|28|ARG|CM|13|70000|2027|right|176||58,5,7|82,75,94,89,79,69,82,91|87|0|-1.8|-2
Conor Bradley|2003-07-09|23|NIR|RB|13|25000|2028|right|181||21,0,2|84,60,80,80,85,74,79,81|86|0|-3.8|-5
Federico Chiesa|1997-10-25|29|ITA|RW|13|13000|2027|right|175||36,3,3|87,75,81,77,39,54,62,74|79|0|-0.7|-1
Giovanni Leoni|2006-12-21|20|ITA|CB|13|25000|2030|right|196||1,0,0|69,45,75,72,80,88,89,76|87|0|-8.2|-2
Cody Gakpo|1999-05-07|27|NED|LW|13|60000|2029|right|193||55,11,7|90,83,84,87,46,78,85,84|86|0|-3.1|-3
Kostas Tsimikas|1996-05-12|30|GRE|LB|13|4500|2026|left|179||25,0,1|78,60,77,78,72,67,72,81|75|0|0.8|1
Hugo Ekitike|2002-06-20|24|FRA|ST|13|80000|2030|right|190||45,17,6|92,87,77,88,43,86,90,80|91|0|-2.3|-5
Víctor Muñoz|2003-07-13|23|ESP|LW|13|30000|2028|right|173||36,7,5|94,77,76,84,46,54,69,81|87|0|-4.4|-5
Giorgi Mamardashvili|2000-09-29|26|GEO|GK|13|28000|2030|left|197||20,0,0|85,79,86,78,90,84,81,62|84|0|-2|-2
Freddie Woodman|1997-03-04|29|ENG|GK|13|3000|2026|right|188||4,0,0|72,77,74,71,75,73,75,52|74|0|0.2|0
Bradley Barcola|2002-09-02|24|FRA|LW|13|70000|2027|right|187||52,14,9|94,83,84,87,50,69,69,87|89|0|-2.7|-2
Jeremie Frimpong|2000-12-10|26|NED|RB|13|35000|2029|right|172||35,2,2|87,65,82,83,83,73,77,86|83|0|-2|-2
Ronald Araújo|1999-03-07|27|URU|CB|13|20000|2030|right|192|35|38,4,0|68,50,66,68,84,88,88,72|81|0|0.7|1
Ryan Gravenberch|2002-05-16|24|NED|DM|13|80000|2031|right|190||53,6,8|72,69,85,89,86,90,93,94|90|0|-1.7|-2
Trey Nyoni|2007-06-30|19|ENG|CM|13|8000|2029|right|180||14,0,0|70,67,81,76,66,64,66,78|84|0|-9|-3
Luke Chambers|2004-06-24|22|ENG|CB|13|1500|2027|left|181|||61,34,64,65,74,67,68,64|76|0|-6.9|-4
James McConnell|2004-09-13|22|ENG|DM|13|2000|2029|right|180||7,0,0|59,59,71,70,72,60,73,71|74|0|-6.1|0
Vítězslav Jaroš|2001-07-23|25|CZE|GK|13|5000|2027|right|190||26,0,0|80,76,80,70,72,67,74,54|77|0|-1.2|-2
Lewis Koumas|2005-09-19|21|WAL|LW|13|4000|2027|right|182||3,0,0|77,75,67,74,39,52,63,70|79|0|-8|-2
Rio Ngumoha|2008-08-29|18|ENG|LW|13|30000|2027|right|170||29,2,1|92,73,69,82,41,47,48,74|90|0|-6.4|-3
Jayden Danns|2006-01-16|20|ENG|ST|13|800|2027|right|183||1,0,0|69,67,59,63,26,61,62,59|70|0|-9.3|2
Harvey Davies|2003-09-03|23|ENG|GK|13|500|2026|left|190||1,0,0|67,69,64,59,66,66,63,48|71|0|-3.8|-3
Harvey Elliott|2003-04-04|23|ENG|AM|50|20000|2026|left|170|13|11,1,0|84,75,82,86,52,55,62,79|83|0|-3.6|-3
Ármin Pécsi|2005-02-24|21|HUN|GK|13|9000|2029|right|190|||84,76,79,70,74,78,74,56|83|1|-8|-3
Calvin Ramsay|2003-07-31|23|SCO|RB|13|1500|2026|right|177||2,0,0|71,52,67,66,71,59,63,75|72|0|-4.5|0
Ifeanyi Ndukwe|2008-03-03|18|AUT|CB|41|3000|2030|both|198|13||63,39,59,53,68,77,79,61|78|0|-11.2|1
Gianluigi Donnarumma|1999-02-25|27|ITA|GK|14|45000|2029|right|196||46,0,0|89,87,87,82,88,87,82,63|87|0|1.7|2
Rúben Dias|1997-05-14|29|POR|CB|14|55000|2028|right|187||36,2,0|83,55,83,69,88,87,91,78|86|0|0.6|1
Elliot Anderson|2002-11-06|24|ENG|CM|14|75000|2029|right|179||53,4,6|89,80,91,89,76,73,86,92|91|0|-4.8|-4
Marc Guéhi|2000-07-13|26|ENG|CB|14|70000|2030|right|182||49,5,4|84,54,77,72,92,88,88,86|88|0|-2.7|-3
Iliman Ndiaye|2000-03-06|26|SEN|RW|14|55000|2028|right|180||42,8,5|92,76,83,91,48,63,70,83|86|0|-3.7|-4
Mateo Kovačić|1994-05-06|32|CRO|CM|14|10000|2026|right|178||11,0,2|73,72,89,83,74,67,78,80|81|0|-0.9|-1
Erling Haaland|2000-07-21|26|NOR|ST|14|200000|2033|left|195||54,43,9|89,96,78,81,42,94,94,86|91|0|0.3|0
Rayan Cherki|2003-08-17|23|FRA|AM|14|90000|2029|both|177||55,10,16|84,83,95,92,53,66,72,78|91|0|-3.2|-3
Jérémy Doku|2002-05-27|24|BEL|LW|14|75000|2027|right|173||49,8,14|97,78,81,92,52,55,67,84|91|0|-2.1|-4
Marcus Bettinelli|1992-05-24|34|ENG|GK|14|300|2026|right|193|||73,67,68,65,71,69,64,45|69|0|-3.4|-3
Enzo Fernández|2001-01-17|25|ARG|CM|14|90000|2031|right|178||58,15,8|85,86,96,86,75,78,80,91|88|0|-2.8|-3
Rayan Aït-Nouri|2001-06-06|25|ALG|LB|14|40000|2029|left|180||37,0,6|86,58,85,85,83,77,78,87|84|0|-3.7|-4
Vitor Reis|2006-01-12|20|BRA|CB|14|30000|2028|right|186||38,1,1|77,46,77,64,87,82,81,76|89|0|-8.4|-5
Joško Gvardiol|2002-01-23|24|CRO|CB|14|70000|2027|left|185||29,2,5|80,52,77,77,93,82,87,83|90|0|-1.8|-4
Matheus Nunes|1998-08-27|28|POR|RB|14|50000|2027|right|183||50,1,9|91,65,90,86,82,79,81,85|85|0|-4.4|-4
Gerónimo Rulli|1992-05-20|34|ARG|GK|14|6000|2026|right|189||38,0,0|85,87,83,77,85,82,83,58|84|0|-6|-6
Ayyoub Bouaddi|2007-10-02|19|MAR|CM|14|50000|2028|right|185||42,0,1|75,72,85,89,81,78,81,88|95|0|-6.2|-7
Nico O'Reilly|2005-03-21|21|ENG|LB|14|70000|2029|left|193||55,9,6|88,68,90,82,85,91,90,87|94|0|-5.3|-5
Allan|2004-04-19|22|BRA|RW|14|20000|2028|left|174||1,0,0|90,72,78,83,44,55,62,82|84|0|-6.7|-4
Antoine Semenyo|2000-01-07|26|GHA|RW|14|80000|2030|right|185||50,20,6|91,88,85,89,46,69,77,84|88|0|-3.8|-4
Abdukodir Khusanov|2004-02-29|22|UZB|CB|14|50000|2028|right|186||39,0,0|77,47,76,69,92,85,87,77|92|0|-5.1|-6
Phil Foden|2000-05-28|26|ENG|AM|14|70000|2026|left|171||51,11,7|86,85,84,97,49,62,59,84|87|0|-0.9|-1
Ryan McAidoo|2008-06-24|18|ENG|RW|14|12500|2027|left|174||2,1,0|80,70,72,79,42,47,52,76|86|1|-12|-2
Kaden Braithwaite|2008-02-08|18|ENG|CB|14|12500|2028||194|||68,48,66,58,80,80,72,69|87|1|-15.4|-3
Floyd Samba|2009-01-15|17|GER|CM|14|12500|2026|right|183|||70,70,77,76,66,63,66,79|84|1|-16.5|1
Rico Lewis|2004-11-21|22|ENG|RB|14|28000|2029|right|170||22,2,3|89,62,82,86,79,62,77,85|85|0|-5.1|-1
Claudio Echeverri|2006-01-02|20|ARG|AM|171|15000|2027|right|170|14|28,1,2|81,71,82,83,49,55,56,75|86|0|-7.7|-4
Jeremy Monga|2009-07-10|17|ENG|LW|26|625|2026|right|179|14||62,57,64,60,24,38,39,62|72|1|-7.5|2
Sverre Nypan|2006-12-19|20|NOR|CM|14|13000|2026|both|182||1,0,0|72,67,84,77,71,71,70,83|84|0|-9.4|-3
Kalvin Phillips|1995-12-02|31|ENG|DM|14|2500|2027|right|179||1,0,0|63,63,77,70,74,73,77,72|74|0|-2.5|-3
Max Alleyne|2005-07-21|21|ENG|CB|22|8000|2029|both|185|14|8,1,0|70,44,70,64,79,77,80,68|83|0|-8.1|-4
Pierce Charles|2005-07-21|21|NIR|GK|14|900|2026|right|186||2,0,0|71,64,70,63,68,66,67,50|73|0|-4|-1
Omar Marmoush|1999-02-07|27|EGY|ST|19|50000|2028|right|183|14|45,10,3|92,86,78,85,39,75,81,81|85|0|-1.6|-2
Senne Lammens|2002-07-07|24|BEL|GK|15|35000|2029|right|193||37,0,0|88,84,87,78,89,81,83,61|87|0|-3.8|-3
Diogo Dalot|1999-03-18|27|POR|RB|15|30000|2027|right|184||37,1,3|85,66,83,78,86,74,81,84|83|0|-3.1|-3
Noussair Mazraoui|1997-11-14|29|MAR|RB|15|18000|2027|right|183||30,0,1|84,60,77,75,80,75,75,90|80|0|-0.1|0
Matthijs de Ligt|1999-08-12|27|NED|CB|15|30000|2028|right|189||14,1,0|73,46,74,71,86,87,86,73|83|0|-0.1|0
Harry Maguire|1993-03-05|33|ENG|CB|15|8000|2026|right|194||25,2,2|50,50,75,65,83,94,90,68|81|0|-1.4|-1
Lisandro Martínez|1998-01-18|28|ARG|CB|15|40000|2026|left|175||21,0,0|83,50,77,74,93,75,77,84|84|0|-1.4|-1
Mason Mount|1999-01-10|27|ENG|AM|15|25000|2027|right|181||25,3,1|84,77,84,85,46,64,73,79|82|0|-3.8|-4
Bruno Fernandes|1994-09-08|32|POR|AM|15|35000|2026|right|183||40,9,23|81,83,94,88,57,73,74,89|87|0|0.5|1
Marcus Rashford|1997-10-31|29|ENG|LW|15|40000|2027|right|185||52,15,14|97,77,84,80,48,66,72,77|84|0|-1.6|-2
Matheus Cunha|1999-05-27|27|BRA|ST|15|75000|2029|right|183||38,13,4|87,88,82,91,41,85,88,80|87|0|-3.4|-3
Joshua Zirkzee|2001-05-22|25|NED|ST|15|20000|2028|right|193||26,2,1|78,82,71,76,38,87,87,76|80|0|-3.5|-3
Karl Darlow|1990-10-08|36|WAL|GK|15|200|2028|right|190||24,0,0|69,68,70,71,71,66,65,46|69|0|1.8|2
Patrick Dorgu|2004-10-26|22|DEN|LW|15|35000|2029|left|185||28,4,4|84,81,86,84,50,67,72,80|88|0|-5.1|-5
Leny Yoro|2005-11-13|21|FRA|CB|15|50000|2028|right|190||33,0,2|72,52,75,73,88,88,88,78|93|0|-5.6|-6
Amad Diallo|2002-07-11|24|CIV|RW|15|45000|2029|left|173||41,6,5|95,78,78,89,51,56,65,79|87|0|-3.9|-2
Andrey Santos|2004-05-03|22|BRA|CM|15|40000|2029|right|180||46,3,4|75,76,89,89,75,72,85,86|90|0|-5.8|-5
Youri Tielemans|1997-05-07|29|BEL|CM|15|30000|2027|right|176||37,1,7|76,80,87,87,73,64,77,86|82|0|0.5|1
Bryan Mbeumo|1999-08-07|27|CMR|RW|15|75000|2029|left|171||39,12,4|97,89,77,88,47,57,66,82|87|0|-3.3|-3
Carlos Baleba|2004-01-03|22|CMR|DM|15|55000|2027|left|179||40,0,0|77,71,88,85,84,80,87,90|90|0|-5.1|-4
Tom Heaton|1986-04-15|40|ENG|GK|15|100|2026|right|188|||66,63,70,60,65,66,63,46|66|0|2.4|2
Luke Shaw|1995-07-12|31|ENG|LB|15|8000|2026|left|178||38,1,1|79,62,78,80,84,68,75,78|79|0|-0.5|0
Manuel Ugarte|2001-04-11|25|URU|DM|15|25000|2028|right|182||27,0,0|75,69,83,80,82,81,85,83|82|0|-4.7|-5
Ayden Heaven|2006-09-22|20|ENG|CB|15|30000|2028|left|189||18,0,1|78,48,73,68,85,83,83,73|89|0|-7.3|-5
Benjamin Šeško|2003-05-31|23|SVN|ST|15|75000|2029|right|195||32,12,1|91,84,73,81,43,94,94,82|89|0|-4.8|-2
Shea Lacey|2007-04-14|19|ENG|RW|15|7500|2028|left|167||4,0,0|76,70,74,78,38,40,47,76|82|1|-9.1|-1
Kobbie Mainoo|2005-04-19|21|ENG|CM|15|70000|2030|right|184||30,1,3|78,80,91,87,77,78,86,90|94|0|-5.7|-5
Jack Fletcher|2007-03-19|19|ENG|AM|15|1000|2026|left|0||3,0,0|68,61,67,67,37,50,55,61|75|0|-9.6|-1
Tyler Fletcher|2007-03-19|19|SCO|CM|15|7500|2026|right|183||2,0,0|71,66,80,73,68,66,74,77|82|1|-9.4|0
Harry Amass|2007-03-16|19|ENG|LB|15|5000|2028|left|181|||81,49,71,67,74,63,65,70|82|0|-9.8|-4
Dermot Mee|2002-11-20|24|NIR|GK|15|200|2028|right|183|||65,63,63,58,54,58,55,39|64|0|-0.6|0
Nick Pope|1992-04-19|34|ENG|GK|16|5000|2026|right|198||36,0,1|85,82,82,76,89,77,75,61|83|0|-2.9|-3
Tino Livramento|2002-11-12|24|ENG|RB|16|45000|2027|right|182||26,0,1|85,67,82,88,83,76,81,91|88|0|-3.2|-4
Lewis Hall|2004-09-08|22|ENG|LB|16|40000|2028|left|179||46,1,2|87,61,78,83,87,75,83,91|89|0|-3.5|-3
Sven Botman|2000-01-12|26|NED|CB|16|35000|2029|left|193||38,2,1|71,47,78,65,86,89,91,81|84|0|-3.3|-3
Fabian Schär|1991-12-20|35|SUI|CB|16|4000|2026|right|186||21,1,0|65,48,76,72,82,86,86,70|81|0|-1.6|-2
Nico González|2002-01-03|24|ESP|DM|16|40000|2028|right|188||41,2,0|70,71,79,77,88,91,91,85|87|0|-3.6|-3
Joelinton|1996-08-14|30|BRA|CM|16|25000|2027|right|186||42,6,2|71,75,86,89,79,77,87,90|84|0|-2.8|-3
Aladji Bamba|2006-07-14|20|FRA|DM|16|18000|2029|right|181||23,0,2|72,62,86,75,77,76,76,82|85|0|-7.6|-3
Yoane Wissa|1996-09-03|30|COD|ST|16|25000|2028|right|176||31,6,2|82,87,75,86,36,74,83,86|83|0|-3.4|-3
William Osula|2003-08-04|23|DEN|ST|16|28000|2028|right|191||35,9,1|85,83,67,84,38,86,81,75|85|0|-4.5|-2
Harvey Barnes|1997-12-09|29|ENG|LW|16|32000|2027|right|182||57,16,6|82,84,80,88,52,66,68,83|83|0|-3.4|-3
Malick Thiaw|2001-08-08|25|GER|CB|16|45000|2028|right|194||55,5,1|74,53,78,68,87,92,90,77|85|0|-4.4|-4
Sean Steur|2008-01-11|18|NED|CM|16|7000|2030|both|183||23,1,2|65,67,75,76,67,66,68,77|80|0|-9|3
Bazoumana Touré|2006-03-02|20|CIV|LW|16|40000|2027|left|178||37,7,12|86,81,82,85,47,57,62,81|89|0|-5.9|-2
Anthony Elanga|2002-04-27|24|SWE|RW|16|32000|2029|right|178||52,5,2|90,78,76,85,46,60,71,83|86|0|-2.7|-4
Matias Fernandez-Pardo|2005-02-03|21|BEL|ST|16|35000|2028|right|188||43,8,7|80,85,74,81,39,85,91,79|90|0|-6.1|-6
Lukáš Horníček|2002-07-13|24|CZE|GK|16|18000|2027|right|198||55,0,0|82,82,83,79,90,81,82,58|84|0|-4.3|-4
Jacob Murphy|1995-02-24|31|ENG|RW|16|12000|2026|right|179||46,4,5|85,79,77,83,48,59,69,81|81|0|-0.1|0
Ewen Jaouen|2005-12-29|20|FRA|GK|16|11250|2027||0|||81,78,78,77,78,79,76,58|84|1|-8.8|-5
Joe Willock|1999-08-20|27|ENG|CM|16|14000|2026|right|186||39,1,3|68,71,88,76,76,72,77,79|79|0|-1.9|-2
Mark Gillespie|1992-03-27|34|ENG|GK|16|100|2026|right|191|||64,66,66,57,65,63,62,48|64|0|2|2
Aidan Harris|2006-12-16|20|ENG|GK|16|200|2028|left|0|||65,62,57,52,62,59,59,43|68|0|-7|0
Dan Burn|1992-05-09|34|ENG|CB|16|4000|2026|left|201||44,2,6|59,50,79,64,79,91,90,72|80|0|-0.2|0
Amar Dedić|2002-08-18|24|BIH|RB|16|16000|2029|right|180||42,1,5|78,61,81,79,83,72,78,83|83|0|-3.8|-5
Jacob Ramsey|2001-05-28|25|ENG|CM|16|35000|2029|right|180||43,2,3|80,75,88,85,80,69,76,84|83|0|-4|-4
Lewis Miley|2006-05-01|20|ENG|CM|16|25000|2031|right|189||34,3,4|77,73,85,81,74,74,81,83|87|0|-6.8|-3
Ousmane Diomande|2003-12-04|23|CIV|CB|17|42000|2029|right|190||30,1,1|79,55,77,71,86,88,85,84|90|0|-4.1|-6
Neco Williams|2001-04-13|25|WAL|LB|17|28000|2028|right|183||53,2,4|83,66,83,83,82,77,84,88|83|0|-3.8|-4
Murillo|2002-07-04|24|BRA|CB|17|50000|2029|left|180||39,2,0|78,53,80,72,92,82,83,82|91|0|-2.7|-7
Ibrahim Sangaré|1997-12-02|29|CIV|DM|17|20000|2027|right|191||50,2,4|65,63,82,76,79,84,94,87|81|0|-1.5|-1
Callum Hudson-Odoi|2000-11-07|26|ENG|LW|17|30000|2027|right|178||43,6,4|89,77,78,85,46,60,67,86|82|0|-3.4|-3
Nicolás Domínguez|1998-06-28|28|ARG|CM|17|15000|2027|right|179||41,2,1|70,71,82,88,70,68,78,85|79|0|-1.8|-1
Chris Wood|1991-12-07|35|NZL|ST|17|5000|2026|right|191||23,5,2|74,85,76,80,36,85,86,69|82|0|-1.5|-2
Morgan Gibbs-White|2000-01-27|26|ENG|AM|17|70000|2027|right|171||53,18,7|90,85,88,91,52,62,68,85|87|0|-4.1|-4
Igor Jesus|2001-02-25|25|BRA|ST|17|25000|2028|right|179||52,16,5|84,84,79,84,36,79,77,79|82|0|-2.8|-2
John Victor|1996-02-13|30|BRA|GK|17|5000|2027|right|197||9,0,0|77,70,83,74,84,80,72,53|78|0|-0.2|0
Dan Ndoye|2000-10-25|26|SUI|RW|17|32000|2029|right|184||40,2,2|94,73,77,86,46,61,71,81|83|0|-2|-2
Arnaud Kalimuendo|2002-01-20|24|FRA|ST|17|25000|2029|right|178||33,8,1|79,88,68,84,39,73,78,77|83|0|-3.5|-2
Liam Delap|2003-02-08|23|ENG|ST|17|28000|2030|right|186||42,2,4|86,79,79,80,41,89,87,82|87|0|-5.1|-6
Xaver Schlager|1997-09-28|29|AUT|CM|17|10000|2027|left|174||33,3,2|71,72,80,84,71,57,72,83|78|0|-0.4|-1
Ryan Yates|1997-11-21|29|ENG|CM|17|7000|2027|right|190||35,2,4|69,72,82,75,69,71,75,75|76|0|0.4|0
Jair Cunha|2005-03-07|21|BRA|CB|17|15000|2029|both|198||15,0,0|62,44,68,64,80,88,89,74|84|0|-7.8|-4
James McAtee|2002-10-18|24|ENG|AM|17|18000|2029|left|180||26,1,2|82,77,84,82,46,63,70,76|81|0|-4|-3
Luca Netz|2003-05-15|23|GER|LB|17|8000|2029|left|184||24,0,2|79,58,75,74,76,72,70,86|80|0|-4.7|-4
Matz Sels|1992-02-26|34|BEL|GK|17|3500|2027|right|188||38,0,0|82,84,83,76,79,74,80,57|81|0|-1.2|-1
Daniel Muñoz|1996-05-26|30|COL|RB|17|22000|2027|right|180||37,6,3|88,62,78,83,85,72,83,85|83|0|-1.3|-1
Nikola Milenković|1997-10-12|29|SRB|CB|17|28000|2028|right|195||53,1,1|72,49,70,65,83,92,91,80|83|0|-1.4|-2
Steven Benda|1998-10-01|28|GER|GK|17|1000|2027|right|192||3,0,0|66,73,69,64,73,67,65,48|69|0|0.4|0
Ola Aina|1996-10-08|30|NGA|RB|17|18000|2027|right|184||26,0,1|84,62,80,81,81,78,85,84|82|0|-0.9|-1
Nicolò Savona|2003-03-19|23|ITA|RB|17|15000|2029|right|192||20,2,2|80,59,77,76,81,80,80,82|82|0|-4.9|-3
Aaron Bott|2004-09-06|22|ENG|GK|17|8100|2026|right|188|||79,76,83,71,75,79,76,54|81|1|-6.8|-4
Keehan Willows|2005-10-01|21|ENG|GK|17|8100|2027||0|||82,75,77,71,81,76,72,58|84|1|-8|-5
Matthew Orr|2007-04-16|19|NIR|CB|17|4500|2028||0|||69,39,62,61,77,71,70,66|80|1|-10.1|-2
Jimmy Sinclair|2006-08-11|20|ENG|RW|17|8100|2026|right|177||2,0,0|84,73,72,76,37,50,59,69|83|1|-8.9|-5
Grady McDonnell|2008-02-17|18|IRL|CM|17|4500|2027||0|||69,65,76,71,66,62,58,73|81|1|-10.4|-1
Archie Whitehall|2006-05-21|20|ENG|CM|17|8100|2028||0|||69,69,82,72,70,62,67,83|81|1|-8.8|-2
Kevin Danso|1998-09-19|28|AUT|CB|18|20000|2029|right|190|19|39,0,0|67,49,73,67,83,84,88,71|81|0|-2.3|-3
Dan Ballard|1999-09-22|27|NIR|CB|18|20000|2028|right|187||31,2,2|70,48,78,69,86,78,82,75|81|0|-2.8|-3
Dayann Methalie|2006-02-15|20|FRA|LB|18|18000|2029|left|188||27,2,2|81,63,78,78,79,80,79,80|87|0|-7.6|-6
Chemsdine Talbi|2005-05-09|21|MAR|RW|18|25000|2029|right|175||33,4,2|87,75,76,86,47,56,72,82|89|0|-6.7|-5
Alan Browne|1995-04-15|31|IRL|CM|18|7650|2028||0|||69,75,83,83,75,64,73,80|79|1|-0.7|-1
Brian Brobbey|2002-02-01|24|NED|ST|18|30000|2028|right|181||35,10,1|85,86,69,82,37,78,82,78|86|0|-3.7|-5
Nilson Angulo|2003-06-19|23|ECU|LW|18|17000|2029|right|184||39,8,7|88,78,75,82,47,64,72,76|82|0|-5.4|-3
Chris Rigg|2007-06-18|19|ENG|AM|18|25000|2029|left|177||20,1,1|81,72,82,86,47,57,65,75|86|0|-7.5|-2
Thomas Meunier|1991-09-12|35|BEL|RB|18|1500|2026|right|190||35,2,4|71,55,81,74,77,80,82,76|76|0|-1|-1
Luke O'Nien|1994-11-21|32|ENG|CB|18|700|2026|right|174||15,0,1|63,37,69,64,77,56,69,61|70|0|1.3|1
Romaine Mundle|2003-04-24|23|ENG|LW|18|7000|2027|right|172||16,0,0|80,73,69,81,38,47,61,74|81|0|-4.7|-5
Omar Alderete|1996-12-26|30|PAR|CB|18|13000|2028|left|190||37,1,1|67,52,74,69,84,84,85,76|81|0|-2|-2
Reinildo|1994-01-21|32|MOZ|LB|18|4000|2026|left|180||28,0,2|78,56,80,79,77,72,75,73|77|0|0.3|0
Wilson Isidor|2000-08-27|26|HAI|ST|18|18000|2027|right|184||39,7,0|85,83,66,79,38,79,74,80|80|0|-2.2|-2
Habib Diarra|2004-01-03|22|SEN|CM|18|35000|2029|right|178||28,4,3|79,80,85,87,78,71,76,88|87|0|-5.2|-3
Nordi Mukiele|1997-11-01|29|FRA|RB|18|16000|2028|right|187||35,3,4|86,64,80,76,79,79,79,84|80|0|-1.7|-1
Simon Moore|1990-05-19|36|ENG|GK|18|75|2026|right|191|||63,68,67,65,58,60,63,45|64|0|1.6|2
Robin Roefs|2003-01-17|23|NED|GK|18|28000|2029|left|193||37,0,0|84,87,85,77,87,82,84,62|86|0|-3.5|-4
Noah Sadiki|2004-12-17|22|COD|CM|18|35000|2029|right|165||42,0,1|82,75,87,89,80,60,71,91|89|0|-7|-5
Enzo Le Fée|2000-02-03|26|FRA|CM|18|28000|2028|right|173||40,6,6|82,73,89,85,74,66,77,88|83|0|-2.7|-3
Jules Ahoka|2006-05-08|20|COD|DM|18|300|2028||0||2,0,0|58,47,58,56,63,57,58,66|68|0|-6.4|2
Melker Ellborg|2003-05-22|23|SWE|GK|18|3000|2029|right|191||11,0,0|75,73,76,72,71,72,67,49|75|0|-4.5|-2
Trai Hume|2002-03-18|24|NIR|RB|18|22000|2029|right|180||40,2,1|87,59,80,79,82,74,75,85|84|0|-3.9|-4
Granit Xhaka|1992-09-27|34|SUI|DM|18|8000|2027|left|183||39,2,6|58,65,97,80,81,79,87,77|83|0|-0.2|0
Jocelin Ta Bi|2005-02-09|21|CIV|RW|18|2500|2029|left|175||2,0,0|75,68,69,74,39,41,54,68|76|0|-8.2|-2
Malick Fofana|2005-03-31|21|BEL|LW|18|30000|2027|right|169||16,2,1|92,78,76,83,46,55,61,81|86|0|-3|-2
Abdoullah Ba|2003-07-31|23|MTN|RW|18|1500|2026|right|180|||73,69,67,70,36,48,55,64|71|0|-4.5|0
Juan Riquelme Angulo|2008-01-12|18|ECU|ST|18|4250|2029||0|||71,73,64,67,26,69,69,68|80|1|-10.4|0
Andy Robertson|1994-03-11|32|SCO|LB|19|7000|2029|left|178||39,3,2|79,61,80,79,82,73,72,81|79|0|1.6|2
Tosin Adarabioyo|1997-09-24|29|ENG|CB|19|16000|2027|right|197||30,2,0|67,44,72,57,81,86,89,79|80|0|-1.4|-1
Marcos Senesi|1997-05-10|29|ARG|CB|19|25000|2029|left|184||40,0,6|74,48,78,69,87,82,81,77|82|0|-1.7|-1
Jan Paul van Hecke|2000-06-08|26|NED|CB|19|45000|2028|right|189||43,4,3|77,54,79,71,88,87,90,82|86|0|-4.5|-5
Xavi Simons|2003-04-21|23|NED|AM|19|40000|2029|right|179||43,6,7|82,83,86,86,50,64,67,82|88|0|-1.7|-3
Conor Gallagher|2000-02-06|26|ENG|CM|19|32000|2030|right|182||45,4,2|83,78,84,88,75,72,82,88|83|0|-5.9|-6
Richarlison|1997-05-10|29|BRA|ST|19|25000|2026|right|184||43,12,5|83,84,75,79,35,79,82,76|82|0|-2.6|-3
James Maddison|1996-11-23|30|ENG|AM|19|20000|2027|right|175||3,0,0|80,75,83,90,50,64,63,83|82|0|-0.1|0
Mathys Tel|2005-04-27|21|FRA|ST|19|22000|2030|right|183||38,4,2|83,81,67,85,37,79,81,79|86|0|-6.7|-2
Destiny Udogie|2002-11-28|24|ITA|LB|19|30000|2029|left|188||28,0,1|82,60,83,78,83,81,88,89|86|0|-3.6|-6
Archie Gray|2006-03-12|20|ENG|DM|19|35000|2029|right|187||35,2,3|74,70,82,79,83,88,88,82|89|0|-6.2|-5
Lucas Bergvall|2006-02-02|20|SWE|CM|19|35000|2030|right|187||36,1,6|78,76,89,81,72,76,81,85|88|0|-5|-3
Sandro Tonali|2000-05-08|26|ITA|DM|19|80000|2031|right|181||53,3,7|74,73,87,86,91,78,90,91|88|0|-2.5|-3
Sávio|2004-04-10|22|BRA|LW|19|35000|2030|left|176||37,4,3|90,78,78,88,46,54,68,79|88|0|-4.4|-5
Mateus Fernandes|2004-07-10|22|POR|CM|19|50000|2030|right|180||39,5,4|84,79,87,90,78,72,85,91|90|0|-5.4|-4
Dominic Solanke|1997-09-14|29|ENG|ST|19|28000|2029|right|186||20,6,0|83,83,69,84,33,84,82,78|82|0|-2.1|-2
Mohammed Kudus|2000-08-02|26|GHA|RW|19|50000|2030|left|177||26,3,6|95,76,81,86,47,65,71,81|84|0|-3.4|-3
Dejan Kulusevski|2000-04-25|26|SWE|AM|19|17000|2027|left|186|||82,76,80,85,48,67,75,77|80|0|1.8|2
Pedro Porro|1999-09-13|27|ESP|RB|19|35000|2030|right|173||48,2,6|89,60,83,86,82,71,73,90|84|0|-0.8|-1
Mykhailo Mudryk|2001-01-05|25|UKR|LW|19|18000|2030|right|175|5||84,79,82,80,44,58,65,78|80|0|-7.3|-7
Wilson Odobert|2004-11-28|22|FRA|LW|19|18000|2028|right|182||33,2,5|89,75,83,77,51,66,69,78|86|0|-6|-5
Rodrigo Bentancur|1997-06-25|29|URU|DM|19|20000|2028|right|187||37,1,1|77,69,79,79,84,79,87,82|81|0|-2.4|-2
Antonín Kinský|2003-03-13|23|CZE|GK|19|15000|2030|right|190||10,0,0|81,81,82,77,87,79,76,61|85|0|-5.7|-6
Ben Davies|1993-04-24|33|WAL|CB|19|3000|2026|left|181||5,1,0|66,47,66,67,83,79,78,70|78|0|-1|-1
Micky van de Ven|2001-04-19|25|NED|CB|19|50000|2028|left|193||47,7,1|85,54,72,69,88,89,91,76|86|0|-2.8|-3
Martin Dúbravka|1989-01-15|37|SVK|GK|19|500|2026|right|191||35,0,0|75,75,74,66,76,72,66,52|74|0|-0.3|0
Brandon Austin|1999-01-08|27|USA|GK|19|500|2028|right|188|||66,69,65,60,64,66,56,46|66|0|1.3|1
Jun'ai Byfield|2008-12-06|18|ENG|CB|19|5000|2026||185||3,0,0|64,41,65,54,78,70,67,61|83|1|-10.5|-2
Luca Williams-Barnett|2008-10-01|18|ENG|AM|19|5000|2028|both|179||1,0,0|74,63,74,75,44,53,52,70|82|1|-9.9|-3
Guglielmo Vicario|1996-10-07|30|ITA|GK|72|18000|2027|right|194|19|43,0,0|88,85,82,80,84,82,79,63|84|0|-2.4|-2
Kōta Takai|2004-09-04|22|JPN|CB|19|5000|2029|right|192||8,0,0|65,41,66,59,77,77,81,71|79|0|-6.8|-2
Pape Matar Sarr|2002-09-14|24|SEN|CM|72|30000|2029|right|185|19|39,2,4|75,75,89,83,72,76,84,88|84|0|-3.6|-3
Souza|2006-06-16|20|BRA|LB|207|12000|2030|left|183|19|4,0,0|78,57,79,78,77,71,77,78|84|0|-8.5|-3
Mikey Moore|2007-08-11|19|ENG|LW|105|18000|2029|right|180|19|39,6,2|84,72,77,80,41,58,63,80|85|0|-7.8|-3
Radu Drăgușin|2002-02-03|24|ROU|CB|68|16000|2026|right|191|19|11,0,0|69,46,69,66,84,81,85,76|82|0|-4.4|-3
Yang Min-hyeok|2006-04-16|20|KOR|RW|19|3000|2028|right|176||2,0,0|81,69,64,70,34,46,58,72|79|0|-9.1|-1
Mads Hermansen|2000-07-11|26|DEN|GK|20|15000|2029|right|187||19,0,1|81,83,86,74,77,77,82,64|81|0|-2.6|-2
Kyle Walker-Peters|1997-04-13|29|ENG|RB|20|12000|2027|right|173||28,1,1|84,58,78,76,79,64,69,83|79|0|-1|-1
Maximilian Kilman|1997-05-23|29|ENG|CB|20|13000|2030|left|194||25,0,0|65,44,72,60,82,81,87,77|79|0|-1.4|-1
Edson Álvarez|1997-10-24|29|MEX|DM|20|15000|2027|right|190||20,0,1|64,66,78,74,80,85,87,84|79|0|-1.2|-1
Morato|2001-06-30|25|BRA|CB|20|14000|2028|left|192|17|37,1,0|65,51,71,64,82,85,83,73|79|0|-2.1|-2
Arne Engels|2003-09-08|23|BEL|CM|20|20000|2027|right|185||36,5,5|72,74,85,85,74,67,79,84|83|0|-4.8|-4
Joël Piroe|1999-08-02|27|SUR|ST|20|10000|2026|left|185|12|21,1,0|77,80,68,75,32,77,77,78|77|0|-1.6|-1
Manor Solomon|1999-07-24|27|ISR|LW|20|8000|2027|right|170||28,3,5|83,68,74,81,39,45,56,73|76|0|-1.1|-1
Taty Castellanos|1998-10-03|28|ARG|ST|20|28000|2029|right|178||34,9,3|88,83,68,87,40,76,78,79|82|0|-2.1|-2
Divine Mukasa|2007-08-22|19|ENG|AM|20|2500|2029|left|180|14|7,0,2|72,68,72,69,41,48,55,68|76|1|-10.1|1
Konstantinos Mavropanos|1997-12-11|29|GRE|CB|20|18000|2027|right|194||35,3,0|65,50,69,67,84,84,91,75|81|0|-2|-2
Mohamadou Kanté|2005-09-20|21|MLI|DM|20|1000|2030|right|189||14,0,0|58,49,67,67,65,70,75,70|71|0|-7.8|1
Adama Boiro|2002-06-22|24|ESP|LB|20|2500|2028|left|183|33|24,0,0|76,53,64,74,70,69,69,78|72|0|-2.2|1
Pablo|2004-01-02|22|BRA|ST|20|18000|2029|right|184||30,10,2|81,84,69,78,34,77,81,75|87|0|-6.4|-7
Jarrod Bowen|1996-12-20|30|ENG|RW|20|30000|2029|left|176||42,11,12|92,81,84,86,42,57,64,80|85|0|-1.9|-2
Keiber Lamadrid|2003-11-18|23|VEN|LW|20|1200|2029|left|177||1,0,0|73,68,64,68,36,47,48,69|72|0|-4.1|-1
Maxwel Cornet|1996-09-27|30|CIV|LW|20|2000|2026|left|179||8,0,0|74,71,69,74,41,48,57,71|72|0|1|1
Alphonse Areola|1993-02-27|33|FRA|GK|20|4000|2026|right|195||24,0,1|82,84,78,76,80,79,73,57|80|0|-0.9|0
Soungoutou Magassa|2003-10-08|23|FRA|DM|20|17000|2030|right|190||26,1,1|65,65,83,71,79,87,89,81|85|0|-4.9|-5
Tomáš Souček|1995-02-27|31|CZE|DM|20|10000|2026|right|192||42,6,0|61,65,80,73,81,83,90,84|80|0|-0.1|0
Oliver Scarles|2005-12-12|21|ENG|LB|20|10000|2027|left|180||17,0,1|77,58,78,77,79,63,73,82|84|0|-7.8|-5
Joël Veltman|1992-01-15|34|NED|RB|20|1500|2027|right|184||28,1,1|69,61,77,77,79,69,74,74|75|0|-0.8|-1
Edvin Austbø|2005-05-01|21|NOR|LW|20|9000|2027|right|172||2,2,0|86,70,74,78,38,49,56,75|84|0|-7.9|-4
Finlay Herrick|2006-01-18|20|ENG|GK|20|4500|2027||187||1,0,0|80,74,70,69,75,75,76,50|81|1|-9|-3
Airidas Golambeckis|2007-11-04|19|ENG|CB|20|2500|2028||0|||58,34,62,54,71,73,75,71|79|1|-10.5|-2
Lewis Orford|2006-02-18|20|ENG|CM|20|300|2028|right|182||2,0,0|56,57,63,61,56,53,54,66|66|0|-6.6|2
Ezra Mayers|2007-01-16|19|ENG|CB|20|2000|2027|left|183||10,0,1|60,39,61,61,75,64,64,65|78|0|-10.3|-1
Joshua Ajala|2006-11-13|20|ENG|ST|20|4500|2027|right|0|||77,72,61,76,32,74,71,67|78|1|-9.1|0
José Sá|1993-01-17|33|POR|GK|21|3500|2026|right|192||24,0,0|81,82,77,79,82,74,75,56|80|0|-0.5|-1
Kieran Trippier|1990-09-19|36|ENG|RB|21|1500|2027|right|173||37,0,4|72,56,80,85,80,59,67,74|77|0|1.4|1
Hugo Bueno|2002-09-18|24|ESP|LB|21|12000|2027|left|180||38,1,2|84,59,79,75,79,68,71,80|81|0|-3.1|-2
Marshall Munetsi|1996-06-22|30|ZIM|CM|21|15000|2027|right|188||30,6,3|72,80,87,80,70,77,84,85|81|0|-1.2|-1
André|2001-07-16|25|BRA|DM|21|25000|2029|right|176||39,1,0|74,70,81,83,87,74,82,84|83|0|-3|-3
Jordan James|2004-07-02|22|WAL|CM|21|12000|2027|right|182|142||73,69,84,76,69,70,78,88|82|0|-6.8|-4
Raúl Jiménez|1991-05-05|35|MEX|ST|21|3000|2027|right|188||45,11,3|68,85,76,74,39,85,83,66|79|0|-1.3|-1
Adam Armstrong|1997-02-10|29|ENG|ST|21|6000|2028|right|173||19,2,2|81,76,71,81,37,66,66,75|75|0|-0.3|0
Bertrand Traoré|1995-09-06|31|BFA|RW|21|4000|2029|left|181||16,1,0|79,71,78,78,44,54,63,71|76|0|0.4|0
Boubacar Traoré|2001-08-20|25|MLI|DM|21|4000|2026|right|183||20,1,0|58,66,76,71,72,77,77,76|73|0|-0.6|0
João Virgínia|1999-10-10|27|POR|GK|21|800|2027|left|192||4,0,0|70,69,69,63,67,65,65,41|68|0|0.3|1
Sean Neave|2007-05-27|19|ENG|ST|21|1500|2027||184|16|2,0,0|67,67,65,65,25,70,66,64|76|1|-10.6|-1
Yerson Mosquera|2001-05-02|25|COL|CB|21|12000|2029|right|188||31,0,0|70,43,66,62,83,80,83,73|79|0|-2.2|-2
Rafiki Saïd|2000-03-15|26|COM|LW|21|5000|2028|right|180||37,8,5|79,69,72,77,32,52,62,78|74|0|-0.5|0
Tommy Doyle|2001-10-17|25|ENG|CM|21|7000|2027|right|172||4,0,1|73,72,80,80,64,62,68,82|76|0|-1.8|-2
Rodrigo Gomes|2003-07-07|23|POR|LW|21|15000|2028|right|175||27,5,0|84,82,74,79,45,53,66,78|84|0|-4.7|-5
Tawanda Chirewa|2003-10-12|23|ZIM|AM|21|450|2026|right|181||5,0,0|64,58,67,65,34,44,58,64|65|0|-3.5|1
Toti Gomes|1999-01-16|27|POR|CB|21|18000|2028|left|187||22,0,0|69,47,72,68,84,81,85,78|80|0|-2.8|-2
John Ruddy|1986-10-24|40|ENG|GK|21|100|2029|right|192|||69,67,63,62,69,65,62,45|66|0|1.5|2
Jean-Ricner Bellegarde|1998-06-27|28|HAI|CM|21|16000|2027|right|170||34,1,1|77,72,82,84,78,63,74,83|80|0|-2.2|-2
Fer López|2004-05-24|22|ESP|AM|21|16000|2029|left|188||35,2,2|80,77,80,83,46,68,78,74|82|0|-5.9|-3
Enso González|2005-01-20|21|PAR|LW|21|2500|2028|left|169|||74,66,69,75,39,39,52,74|78|0|-8.1|-4
Ghislain Konan|1995-12-27|30|CIV|LB|21|3000|2028|left|176||32,0,0|76,57,70,75,77,68,67,77|74|0|0.3|1
Nasser Djiga|2002-11-15|24|BFA|CB|21|6000|2029|right|192||35,0,0|64,40,65,57,80,82,77,67|79|0|-3.3|-4
Mateus Mané|2007-09-16|19|POR|AM|21|20000|2028|right|175||30,3,2|84,75,77,85,47,54,64,73|86|0|-7.8|-3
Ladislav Krejčí|1999-04-20|27|CZE|CB|21|22000|2029|left|191||37,3,1|73,48,73,68,84,87,85,74|82|0|-2.9|-3
Jackson Tchatchoua|2001-09-14|25|CMR|RB|21|12000|2029|right|180||36,0,2|79,58,76,75,81,71,73,83|78|0|-1.5|-1
Tom Edozie|2006-05-18|20|ENG|RW|21|2700|2027|right|178||3,1,0|77,64,67,74,36,48,51,67|78|1|-9.1|-2
Max Weiß|2004-06-15|22|GER|GK|22|4000|2028|right|190||7,0,0|77,73,79,70,75,72,77,53|79|0|-6.9|-2
Kyle Walker|1990-05-28|36|ENG|RB|22|1500|2026|right|183||36,0,2|74,53,80,76,82,71,79,70|77|0|-1.8|-2
Reo Hatate|1997-11-21|29|JPN|CM|22|10000|2027|right|172||42,5,3|75,73,83,78,72,62,67,80|77|0|-0.2|0
Bashir Humphreys|2003-03-15|23|ENG|CB|22|12000|2028|left|186||22,0,2|72,43,76,68,81,76,84,72|80|0|-5.2|-2
Jacob Bruun Larsen|1998-09-19|28|DEN|LW|22|4000|2028|right|183||30,0,3|79,64,74,76,39,58,68,68|73|0|-0.3|0
Ugo Raghouber|2003-07-13|23|FRA|DM|22|3000|2026|left|188||18,0,0|62,58,74,65,71,74,81,74|74|0|-4.1|-1
Jamie Vardy|1987-01-11|39|ENG|ST|22|1000|2026|right|179||29,7,3|68,78,72,77,32,70,76,58|74|0|0.7|1
Marcus Edwards|1998-12-03|28|CYP|RW|22|6000|2028|left|168||26,1,4|81,68,73,79,36,41,55,76|75|0|-1|-1
Zeki Amdouni|2000-12-04|26|SUI|ST|22|7000|2027|right|183||5,0,0|75,78,66,80,34,71,73,75|76|0|-1.7|-2
Dastan Satpayev|2008-08-12|18|KAZ|ST|22|3000|2028|both|175|5|12,4,1|76,70,62,69,33,62,58,67|78|0|-10.2|1
Connor Roberts|1995-09-23|31|WAL|RB|22|1500|2026|right|175|||77,54,71,71,71,55,63,73|71|0|1.1|1
Anel Ahmedhodžić|1999-03-26|27|BIH|CB|22|10000|2028|right|190||36,0,2|68,41,70,62,79,82,91,68|79|0|-2.4|-3
Andréas Hountondji|2002-07-11|24|BEN|ST|22|3000|2027|right|190||23,4,0|68,75,58,67,25,77,80,73|73|0|-2.2|0
Hjalmar Ekdal|1998-10-21|28|SWE|CB|22|5000|2026|right|187||21,0,1|67,42,69,61,76,79,78,69|75|0|-1.3|-2
Largie Ramazani|2001-02-27|25|BEL|LW|22|8000|2027|right|168|12|31,6,2|87,72,71,78,42,39,54,73|76|0|-1.2|-1
Aaron Ramsey|2003-01-21|23|ENG|AM|22|6000|2027|right|181||1,1,0|72,75,74,81,41,54,65,73|80|0|-5.1|-3
Oliver Sonne|2000-11-10|26|PER|RB|22|4000|2028|right|184||10,2,0|74,55,69,70,76,72,72,80|74|0|-1.2|-2
Lucas Pires|2001-03-24|25|BRA|LB|22|4000|2027|left|182||23,0,0|76,56,67,71,77,70,70,76|73|0|-0.7|0
Josh Cullen|1996-04-07|30|IRL|CM|22|4000|2026|right|175||18,2,2|69,72,78,81,69,58,67,77|75|0|0|0
Armando Broja|2001-09-10|25|ALB|ST|22|5000|2029|right|191||26,1,2|77,73,68,74,32,79,76,67|74|0|-0.8|0
Hannibal Mejbri|2003-01-21|23|TUN|AM|22|15000|2027|right|177||33,1,6|82,73,85,80,43,62,65,79|81|0|-4.8|-2
Josh Laurent|1995-05-06|31|ENG|CM|22|1500|2026|right|188||36,2,0|56,61,74,74,70,67,74,77|71|0|2.2|2
Lluc Castell|2008-02-08|18|ESP|ST|22|1000|2027||0|||67,66,53,60,26,61,61,63|72|1|-9.1|1
Jaydon Banel|2004-10-19|22|NED|LW|22|1000|2028|right|173||4,1,0|75,62,64,68,37,43,52,69|71|0|-6.3|-1
Grégoire Coudert|1999-04-03|27|FRA|GK|22|4000|2026|left|192||25,0,0|74,75,78,68,78,75,72,59|75|0|-0.8|0
Igor Julio|1998-02-07|28|BRA|CB|22|10000|2026|left|188||5,0,0|70,46,67,67,82,79,80,72|78|0|-2.7|-3
Enock Agyei|2005-01-13|21|BEL|RW|22|800|2026|left|172|||77,59,59,66,29,41,48,65|69|0|-7.8|1
Ben Amos|1990-04-10|36|ENG|GK|22|300|2027|right|193|||71,74,73,59,69,71,69,54|71|0|-0.8|-1
Shurandy Sambo|2001-08-19|25|CUW|RB|22|1300|2027|right|174||28,0,2|72,47,66,70,69,52,61,70|68|0|1|1
Mike Trésor|1999-05-28|27|BEL|AM|22|2000|2027|right|172||8,0,1|71,67,72,74,39,44,55,68|70|0|-0.2|0
Ashley Barnes|1989-10-30|37|ENG|ST|22|150|2027|right|185||11,2,0|56,71,61,70,27,63,64,49|66|0|0.9|1
Michael Obafemi|2000-07-06|26|IRL|ST|22|600|2026|right|170||1,0,0|73,69,55,64,25,51,55,62|65|0|1.1|1
Quilindschy Hartman|2001-11-14|25|NED|LB|39|16000|2026|left|183|22|23,0,5|78,65,79,84,79,71,79,85|80|0|-2.4|-3
Lesley Ugochukwu|2004-03-26|22|FRA|DM|190|22000|2029|right|190|22|38,3,2|67,69,80,74,84,83,90,81|84|0|-5.9|-4
Oluwaseun Adewumi|2005-02-23|21|AUT|AM|120|800|2027|right|182|22|32,5,0|68,64,63,70,39,49,64,60|73|0|-6.9|-2
Lyle Foster|2000-09-03|26|RSA|ST|22|8000|2027|right|185||28,3,3|84,76,69,74,42,73,81,76|77|0|-1.5|-2
Daniel Peretz|2000-07-10|26|ISR|GK|23|4000|2029|right|190||6,0,0|77,77,77,68,71,73,74,55|75|0|-1.3|-1
Mads Roerslev|1999-06-24|27|DEN|RB|23|4000|2028|right|184||1,0,1|76,57,76,76,68,73,72,81|74|0|-1.5|-2
Ryan Manning|1996-06-14|30|IRL|LB|23|2800|2026|left|173||6,0,1|76,57,73,74,74,63,65,76|73|0|0|0
Flynn Downes|1999-01-20|27|ENG|DM|23|12000|2027|right|178|||73,62,81,77,79,72,77,82|78|0|-2.6|-2
Jack Stephens|1994-01-27|32|ENG|CB|23|1200|2027|right|185|||59,40,64,58,77,69,76,62|72|0|0.1|0
Zach Abbott|2006-05-13|20|ENG|CB|23|4000|2028|right|180|17|10,0,0|69,41,58,62,81,66,69,67|81|0|-9.1|-4
Léo Scienza|1998-09-13|28|BRA|AM|23|9000|2028|both|175||8,3,0|82,72,80,80,46,56,63,73|77|0|-2.2|-2
Caspar Jander|2003-03-23|23|GER|CM|23|1800|2029||0|||66,55,77,72,61,56,61,76|72|1|-4.3|-1
Cyle Larin|1995-04-17|31|CAN|ST|23|3500|2027|right|188||22,4,1|74,77,69,74,33,78,75,71|75|0|0.3|1
Finn Azaz|2000-09-07|26|IRL|AM|23|20000|2028|right|185||4,1,1|80,79,82,83,50,68,76,81|81|0|-3.5|-4
Lewis Dobbin|2003-01-03|23|ENG|LW|23|7000|2027|right|175||2,1,0|81,69,75,80,41,47,57,73|81|0|-5.1|-5
Keven Schlotterbeck|1997-04-28|29|GER|CB|23|6000|2026|left|188||26,0,2|66,46,70,60,79,79,76,70|76|0|-0.5|-1
James Bree|1997-12-11|29|ENG|RB|23|2500|2029|right|182|||70,49,65,73,76,64,68,74|71|0|0.3|1
Nathan Wood|2002-05-31|24|ENG|CB|23|4000|2027|right|188|||65,41,65,58,77,75,78,69|75|0|-3.5|-1
Tom Fellows|2003-07-25|23|ENG|CM|23|1800|2027||0|||63,62,76,72,63,62,65,70|72|1|-4.3|0
Samuel Edozie|2003-01-28|23|ENG|LW|23|5000|2026|right|181|||79,72,71,77,39,50,59,73|76|0|-5.1|-1
George Long|1993-11-05|33|ENG|GK|23|600|2026||0|||74,74,69,65,74,70,69,53|72|0|0.6|0
Kuryu Matsuki|2003-04-30|23|JPN|AM|23|2400|2027|left|180|||70,72,71,73,41,54,61,70|74|0|-4.5|-2
Divin Mubama|2004-10-25|22|ENG|ST|23|6000|2028|left|183|14||78,74,69,77,36,77,78,71|79|0|-7|-1
Romeo Akachukwu|2006-07-28|20|IRL|AM|23|150|2029|right|0|||58,51,58,63,26,43,43,57|66|0|-4.9|2
James Ward-Prowse|1994-11-01|32|ENG|CM|23|5000|2026|right|177||20,0,1|71,64,82,86,71,67,74,81|78|0|-0.7|-1
Jamie Jones|1989-02-18|37|ENG|GK|23|1000|2027||0|||80,74,77,75,74,71,74,56|76|1|-2|-2
Aaron Ramsdale|1998-05-14|28|ENG|GK|23|12000|2027|right|190||23,0,0|75,84,85,75,81,80,75,59|80|0|-3.4|-3
Welington|2001-02-19|25|BRA|LB|23|3000|2028|left|170|||76,52,74,76,70,58,60,78|72|0|-1.2|-1
Radek Vítek|2003-10-24|23|CZE|GK|24|300|2028|right|198|||65,61,63,55,74,59,61,45|67|0|-3.7|-2
Callum Brittain|1998-03-12|28|ENG|CB|24|1575|2027||0|||62,36,56,54,75,69,72,68|70|1|-0.7|-1
Sam Byram|1993-09-16|33|ENG|LB|24|400|2028|right|183||5,0,0|63,52,72,66,72,67,66,67|68|0|1.3|1
Ashley Phillips|2005-06-26|21|ENG|CB|24|7000|2027|right|196||4,0,0|66,41,70,63,75,85,82,72|81|0|-8.4|-2
Alfie Jones|1997-10-07|29|CAN|CB|24|6000|2028|right|191||1,0,0|68,42,65,58,78,78,82,71|76|0|-1|-2
Sebastian Berhalter|2001-05-10|25|USA|CM|24|8000|2027|right|175||3,1,1|73,68,79,78,73,61,71,85|76|0|-2.1|-2
Will Lankshear|2005-04-20|21|ENG|ST|24|1575|2026|right|189|||67,72,58,65,25,72,68,70|76|1|-8.2|-2
Riley McGree|1998-11-02|28|AUS|CM|24|3500|2027|left|178|||66,67,76,78,68,59,64,75|73|0|-1|-1
Tommy Conway|2002-08-06|24|SCO|ST|24|14000|2027|right|185||2,0,0|81,82,69,79,32,77,75,73|82|0|-4.3|-3
Aidan Morris|2001-11-16|25|USA|CM|24|10000|2027|right|175||2,0,0|71,72,82,79,74,60,72,82|78|0|-2.5|-3
Amario Cozier-Duberry|2005-05-29|21|ENG|RW|24|5000|2027|left|170|4|3,1,0|79,69,70,78,39,42,49,72|80|0|-7.6|-3
Luke Ayling|1991-08-25|35|ENG|RB|24|1800|2027|right|183|||69,58,83,78,81,70,73,77|77|0|-3|-3
David Strelec|2001-04-04|25|SVK|ST|24|8000|2029|left|185||6,4,1|80,79,64,72,33,74,83,72|77|0|-2.2|-3
Myles Peart-Harris|2002-09-18|24|ENG|AM|24|900|2029|right|187||2,0,0|63,65,70,67,39,62,61,64|68|0|-1.8|2
Jeremy Sarmiento|2002-06-16|24|ECU|LW|24|5000|2029|right|178||7,0,0|78,74,77,74,41,56,58,70|77|0|-3.4|-2
Max Arfsten|2001-04-19|25|USA|LW|24|5000|2026|left|185|||78,75,70,74,38,62,65,74|74|0|-1.3|-1
Connor Barron|2002-08-29|24|SCO|DM|24|2500|2027|right|175|210|31,0,2|65,59,73,71,73,62,66,78|73|0|-2|-1
Leo Castledine|2005-08-20|21|ENG|AM|24|900|2028|right|175|||71,63,65,71,39,43,54,63|72|0|-8|1
Rokas Pukštas|2004-08-25|22|USA|AM|24|6000|2026|right|181||2,0,0|76,72,78,77,45,62,66,72|79|0|-6.8|-1
Kyle Joseph|2001-09-10|25|SCO|ST|24|1575|2028||0|||67,72,65,65,25,67,76,65|69|1|-0.3|0
George Edmundson|1997-08-15|29|ENG|CB|24|750|2026|right|190|||58,36,56,48,69,72,69,61|66|0|1.2|2
Law McCabe|2006-06-12|20|ENG|CM|24|1575|2027||0|||67,61,69,73,61,53,63,76|75|1|-9.5|-1
Adilson Malanda|2001-10-29|25|FRA|CB|24|2000|2026|right|192|||56,37,63,47,75,73,74,64|70|0|-0.7|0
Neto Borges|1996-09-13|30|BRA|LB|24|3000|2026|left|185|||70,55,75,74,73,72,77,82|74|0|-0.3|-1
Sol Brynn|2000-10-30|26|ENG|GK|24|1575|2026||0|||74,73,71,64,69,67,68,50|71|1|-0.5|0
Jon McLaughlin|1987-09-09|39|SCO|GK|24|150|2026||191|||69,67,70,66,66,66,64,50|68|0|0.4|0
Cruz Ibeh|2008-10-16|18|ENG|CM|24|875|2029||0|||63,58,67,66,54,54,52,68|72|1|-9|1
Viktor Johansson|1998-09-14|28|SWE|GK|25|12000|2029|right|187|||82,79,84,75,78,77,75,60|81|0|-3.1|-4
Ben Johnson|2000-01-24|26|ENG|RB|25|7000|2027|right|184|11||76,57,78,74,77,74,70,78|76|0|-2|-2
Aaron Cresswell|1989-12-15|37|ENG|LB|25|450|2029|left|170|||61,54,74,78,78,56,58,71|71|0|-1.2|-1
Ben Pearson|1995-01-04|31|ENG|CM|25|2200|2026|right|176|||66,66,78,81,64,61,68,75|73|0|0.1|0
Luke Graham|2004-02-11|22|SCO|CB|25|2000|2029|left|192||34,2,1|59,41,64,55,72,76,81,66|75|0|-6.7|-2
Svante Ingelsson|1998-06-14|28|SWE|AM|25|900|2026|left|189|||58,70,70,66,33,55,61,66|67|0|0.2|0
Jack McGlynn|2003-07-07|23|USA|CM|25|5000|2027|left|183|||69,69,78,76,67,65,72,82|76|0|-5.2|0
Ethan Galbraith|2001-05-11|25|NIR|CM|25|2500|2027|right|175||5,1,0|66,66,77,71,62,53,68,76|71|0|-0.3|0
Róbert Boženík|1999-11-18|27|SVK|ST|25|2500|2027|right|188||2,0,0|70,72,63,70,28,75,73,67|71|0|-0.5|0
Bae Jun-ho|2003-08-21|23|KOR|AM|25|4000|2026|right|180||3,1,0|75,70,72,78,43,59,66,73|77|0|-4.7|-1
Lamine Cissé|2003-02-15|23|FRA|ST|25|1125|2027||0|||72,68,58,62,28,71,73,61|72|1|-4.3|-2
Justin Devenny|2003-10-11|23|NIR|AM|25|12000|2026|left|184||28,1,0|77,74,78,84,49,63,73,75|81|0|-4.5|-1
Ato Ampah|2006-04-22|20|ENG|RW|25|1125|2028|right|178|||71,64,67,67,34,47,49,61|73|1|-9.6|1
George Hirst|1999-02-15|27|SCO|ST|25|10000|2028|right|191||2,0,0|78,78,74,74,34,81,80,69|77|0|-2.3|-2
Ben Wilmot|1999-11-04|27|ENG|CB|25|6000|2027|right|188|||64,45,69,65,77,79,83,72|76|0|-2.4|-3
Eric Bocat|1999-07-16|27|FRA|LB|25|2200|2027|left|184|||71,56,72,73,69,64,66,77|71|0|-0.7|-1
Bosun Lawal|2003-05-30|23|IRL|CB|25|3000|2027|right|190||3,0,0|61,42,66,54,74,78,77,65|77|0|-4.9|-2
Tomáš Rigo|2002-07-03|24|SVK|CM|25|4000|2028|right|184||8,0,1|67,66,74,79,70,65,72,77|75|0|-2.7|-2
Sam Gallagher|1995-09-15|31|ENG|ST|25|2800|2026|right|193|||69,77,68,73,31,76,80,67|74|0|-0.1|0
Luca Bombino|2006-07-10|20|USA|LB|25|2500|2028|left|176|||74,51,68,70,70,58,65,74|78|0|-9.3|-2
Junior Tchamadeu|2003-12-22|23|CMR|CB|25|1125|2026||0|||58,38,57,56,71,73,67,67|72|1|-4.3|-2
Ben Gibson|1993-01-15|33|ENG|CB|25|2000|2029|left|185|||63,45,75,68,77,78,76,67|75|0|-0.7|-1
Josh Griffiths|2001-09-05|25|ENG|GK|25|1125|2028||0|||67,67,75,67,69,67,63,47|69|1|0.3|1
Djibril Soumaré|2003-01-07|23|SEN|DM|25|1500|2028|left|189|||58,58,67,64,69,75,79,72|74|0|-4.4|-2
Frank Fielding|1988-04-04|38|ENG|GK|25|625|2028||0|||70,79,79,70,73,69,64,52|74|1|-1.4|-1
Maksym Talovierov|2000-06-28|26|UKR|CB|25|2000|2027|right|196||3,0,0|55,36,63,55,73,74,79,61|71|0|-0.8|-1
Million Manhoef|2002-01-03|24|NED|RW|25|3500|2026|left|179|||78,63,72,76,36,52,61,77|74|0|-2.8|-1
Andy Fisher|1998-02-12|28|ENG|GK|26|600|2027|right|189|||70,63,66,65,68,65,66,47|67|0|0.9|0
Joshua Key|1999-11-19|27|ENG|CB|26|1125|2028||0|||60,36,57,56,70,71,73,63|68|1|0|0
Jenson Seelt|2003-05-23|23|NED|CB|26|5000|2027|right|195|18|13,0,0|66,40,71,62,73,82,85,70|79|0|-5.3|-4
Jay Fulton|1994-04-04|32|SCO|CM|26|1200|2027|right|185|||59,65,76,72,68,70,74,74|71|0|0.2|1
Ben Cabango|2000-05-30|26|WAL|CB|26|9000|2027|right|186||2,0,0|62,35,69,59,83,75,85,71|78|0|-2.9|-3
Marko Stamenić|2002-02-19|24|NZL|CM|26|3000|2028|right|188||5,0,1|65,62,77,70,69,71,73,79|73|0|-3|-1
Melker Widell|2002-04-19|24|SWE|CM|26|1800|2028|right|181||5,0,1|66,60,74,73,64,58,65,75|72|0|-2.4|-1
Elijah Just|2000-05-01|26|NZL|AM|26|2500|2026|left|176||35,10,8|72,69,72,75,38,52,57,66|71|0|0.5|0
Žan Vipotnik|2002-03-18|24|SVN|ST|26|22000|2029|both|185||5,2,0|84,81,67,86,36,79,82,74|83|0|-4.2|-3
Eom Ji-sung|2002-05-09|24|KOR|LW|26|1800|2027|right|177||6,1,1|73,65,74,71,36,47,57,65|74|0|-2.3|-3
Josh Tymon|1999-05-22|27|ENG|LB|26|3000|2026|left|180|||78,51,74,73,68,66,71,75|72|0|-1.1|-1
Cameron Burgess|1995-10-21|31|AUS|CB|26|1500|2027|left|194||7,2,0|52,39,63,56,74,78,78,68|72|0|0.7|0
Tom Iorpenda|2005-04-06|21|ENG|CM|26|1125|2028||0|||64,59,72,69,56,56,64,74|72|1|-8|1
Gonçalo Franco|2000-11-17|26|POR|CM|26|3000|2027|right|176|||69,65,74,79,63,57,67,80|72|0|-1.1|-1
Tiago Parente|2006-06-12|20|POR|LB|26|500|2028|left|181|171||65,44,60,65,63,55,56,66|69|0|-7.9|3
Lawrence Vigouroux|1993-11-19|33|CHI|GK|26|450|2027|left|194|||71,71,69,66,71,74,67,53|70|0|0.9|1
Stephen Welsh|2000-01-19|26|SCO|CB|26|2000|2027|right|189||25,1,1|62,37,63,55,74,70,75,65|70|0|-0|0
Filip Lissah|2004-12-08|22|CZE|RB|26|500|2029|right|188||29,2,1|61,44,61,66,67,65,65,66|68|0|-5.5|1
Paul Farman|1989-02-11|37|ENG|GK|26|625|2026||0|||76,74,73,77,73,72,70,54|74|1|-1.7|-1
Joseph Opoku|2005-08-08|21|GHA|LW|26|4500|2026|right|172||33,10,6|81,71,73,72,34,44,57,72|80|0|-6.9|-2
Ross Stewart|1996-07-11|30|SCO|ST|26|2800|2028|right|188|||73,75,65,69,33,76,75,67|73|0|0.1|0
Adam Idah|2001-02-11|25|IRL|ST|26|4500|2029|right|190||6,0,0|73,74,66,73,31,79,76,69|74|0|-1.1|-1
Ronald|2001-06-14|25|BRA|RW|26|1800|2026|right|177|||74,67,67,71,31,51,55,71|70|0|-0.2|-1
Stephen Eustáquio|1996-12-21|30|CAN|CM|26|6000|2026|right|175||16,0,0|76,69,83,75,72,59,73,77|76|0|-0.4|0
Moussa Yeo|2004-06-01|22|MLI|RW|26|5000|2029|right|174||8,1,1|79,70,75,76,41,45,59,72|77|0|-6.4|-1
James Beadle|2004-07-16|22|ENG|GK|27|6000|2027|right|201||3,0,0|76,78,78,71,84,72,72,55|80|0|-6.9|-2
Ethan Laird|2001-08-05|25|ENG|RB|27|5000|2027|right|177|||75,57,74,78,74,65,73,77|74|0|-1.7|-1
Lee Buchanan|2001-03-07|25|ENG|LB|27|2200|2027|left|179|||76,49,65,73,69,57,68,76|70|0|-0.3|0
Christoph Klarer|2000-06-14|26|AUT|CB|27|3000|2026|right|191|||63,38,69,64,72,78,79,66|73|0|-1.5|-2
Phil Neumann|1997-07-08|29|GER|CB|27|1500|2028|right|192|||61,36,66,57,69,72,77,63|69|0|0.8|1
Carlos Vicente|1999-04-23|27|ESP|RW|27|4000|2028|right|179||26,10,3|76,72,77,72,38,54,64,72|73|0|-0.5|0
Paik Seung-ho|1997-03-17|29|KOR|CM|27|2000|2027|right|182||6,0,0|64,65,72,72,63,59,65,80|70|0|1.1|1
August Priske|2004-03-23|22|DEN|ST|27|200|2030|right|195|||59,59,46,59,25,67,67,55|63|0|-4.4|2
Demarai Gray|1996-06-28|30|JAM|LW|27|3500|2027|right|183||2,0,1|79,72,72,75,39,56,63,72|74|0|-0.3|0
Scott Wright|1997-08-08|29|SCO|RW|27|400|2026|right|176||7,1,0|70,58,60,64,28,39,52,66|63|0|2.7|3
Marc Leonard|2001-12-19|25|SCO|CM|27|2000|2027|right|180||12,1,3|67,62,73,74,66,64,71,72|70|0|-0.2|0
Jhon Solís|2004-10-03|22|COL|CM|27|2500|2029|right|186||15,0,0|64,65,77,72,64,68,72,73|76|0|-6.2|-2
Patrick Roberts|1997-02-05|29|ENG|RW|27|3200|2027|left|167||4,1,0|78,68,64,78,39,37,51,70|72|0|0.4|0
Liam Millar|1999-09-27|27|CAN|LW|27|1700|2026|right|181|10|4,0,0|73,69,63,72,34,51,58,68|69|0|-0|0
Max Bird|2000-09-18|26|ENG|CM|27|1125|2028||0|||64,62,71,68,63,55,68,71|68|1|0.3|0
Taylor Gardner-Hickman|2001-12-30|24|ENG|RB|27|1800|2027|right|188|||72,52,66,68,71,70,71,71|73|0|-2.3|-3
Alex Cochrane|2000-04-21|26|ENG|LB|27|1500|2027|left|173|||76,48,66,69,68,55,59,73|69|0|-0|0
Ryan Allsop|1992-06-17|34|ENG|GK|27|900|2028|right|189|||78,74,76,72,69,70,69,56|75|0|-1.6|-2
Dael Fry|1997-08-30|29|ENG|CB|27|5000|2028|right|190|||65,42,70,64,77,76,78,66|75|0|-0.7|-1
Tomoki Iwata|1997-04-07|29|JPN|DM|27|2500|2026|right|178|||61,55,71,70,72,64,75,78|71|0|0.4|1
Kristoffer Lund|2002-05-14|24|USA|LB|27|4000|2027|left|184||35,0,2|74,54,71,74,73,70,73,78|76|0|-1.9|-4
Bright Osayi-Samuel|1997-12-31|28|NGA|RB|27|4000|2027|right|175||8,0,0|78,46,72,78,72,61,69,76|73|0|-1.2|-1
Jay Stansfield|2002-11-24|24|ENG|ST|27|18000|2030|right|187|||82,81,72,81,40,79,82,75|83|0|-4.6|-4
Luis Vázquez|2001-04-24|25|ARG|ST|27|2500|2027|right|190||35,5,2|75,69,63,71,29,74,78,69|71|0|0.3|0
Marvin Ducksch|1994-03-07|32|GER|ST|27|2000|2027|right|188|||73,73,65,75,34,77,79,69|74|0|-0.3|-1
Jacob Widell Zetterström|1998-07-11|28|SWE|GK|28|2500|2026|right|197||2,0,0|73,71,74,68,84,66,72,56|73|0|-1|-1
Derry Murkin|1999-07-27|27|ENG|LB|28|1800|2028|left|183||22,2,4|72,52,73,68,68,66,69,72|70|0|0.3|0
Craig Forsyth|1989-02-24|37|SCO|CB|28|625|2028||0|||49,42,72,59,76,80,73,57|73|1|-1.8|-2
David Ozoh|2005-05-06|21|ENG|DM|28|2200|2026|right|189||2,0,0|60,55,69,64,71,76,82,70|75|0|-8|-2
Matt Clarke|1996-09-22|30|ENG|CB|28|3500|2029|left|185|||65,42,71,62,78,75,76,71|75|0|-0.9|-1
Sondre Langås|2001-02-02|25|NOR|CB|28|4000|2028|right|190||2,0,0|64,38,65,59,76,79,77,70|74|0|-1.7|-2
Patrick Agyemang|2000-11-07|26|USA|ST|28|10000|2028||193||1,0,0|75,76,72,78,35,87,79,73|77|0|-2.1|-2
Bobby Clark|2005-02-07|21|ENG|CM|28|1000|2026|right|178|||65,62,65,70,67,52,63,71|71|0|-7.8|0
Carlton Morris|1995-12-16|31|ENG|ST|28|13000|2028|right|185|||82,81,78,79,35,83,84,78|81|0|-1.8|-2
Rhian Brewster|2000-04-01|26|ENG|ST|28|3000|2027|right|180|||75,74,68,73,27,64,67,65|72|0|-0.7|-1
Sammie Szmodics|1995-09-24|31|IRL|AM|28|3500|2028|right|168|11|2,0,0|72,72,81,78,50,47,53,72|75|0|-0.4|0
Richard O'Donnell|1988-09-12|38|ENG|GK|28|625|2026||0|||79,75,72,69,73,74,74,55|75|1|-1.7|-2
Filip Bilbija|2000-04-24|26|GER|CM|28|1125|2028||0|||62,61,74,71,58,54,67,68|68|1|0.2|0
Jack Robinson|1993-09-01|33|ENG|CB|28|1000|2027|left|180|||58,40,68,63,81,66,69,64|73|0|-0.5|-1
Lars-Jørgen Salvesen|1996-02-19|30|NOR|ST|28|1125|2027||0|||67,70,61,69,28,74,67,69|69|1|1.1|1
Mohammed Fuseini|2002-05-16|24|GHA|ST|28|2500|2027|right|169|224|23,1,0|83,72,61,76,30,55,63,70|74|0|-1.9|-2
Charlie Taylor|1993-09-18|33|ENG|LB|28|2000|2027|left|183|||72,57,77,74,79,69,73,74|75|0|-0.6|-1
Henrik Meister|2003-11-13|23|DEN|ST|28|3800|2027|right|192|85|29,2,0|72,73,62,69,29,82,78,75|77|0|-3.8|-2
Alex Mowatt|1995-02-13|31|ENG|CM|28|1125|2028||0|||67,63,75,69,64,59,70,74|70|1|1.1|1
Max Johnston|2003-12-26|23|SCO|RB|28|3000|2028|right|185||1,0,0|76,56,72,71,69,64,70,79|74|0|-4.6|1
Joe Ward|1995-08-22|31|ENG|CM|28|1125|2027||0|||62,65,78,70,60,56,64,75|70|1|0.9|1
Ryan Nyambe|1997-12-04|29|NAM|CB|28|1125|2028||0|||55,34,61,60,72,68,71,64|68|1|0.8|1
Shane Duffy|1992-01-01|34|IRL|CB|28|2000|2026|right|193|||58,43,74,63,77,87,81,63|77|0|-2.7|-3
Ryan Hedges|1995-07-08|31|WAL|RW|28|1500|2026|left|185|||70,68,71,76,39,59,62,70|71|0|0.8|1
Lewis Travis|1997-10-16|29|ENG|CM|28|1125|2028||0|||59,60,73,68,60,60,63,74|67|1|1.5|2
Dion Sanderson|1999-12-15|27|ENG|CB|28|4000|2029|right|188|||66,44,63,60,76,77,78,70|74|0|-1.6|-2
Oscar Fraulo|2003-12-06|23|DEN|CM|28|3000|2028|right|180||6,1,0|69,68,79,71,65,61,70,72|77|0|-4.7|-3
Josh Vickers|1995-12-01|31|ENG|GK|28|300|2028||193|||66,70,66,60,64,68,61,49|66|0|2.3|2
Corey Blackett-Taylor|1997-09-23|29|ENG|RW|28|350|2029|right|180|||65,64,63,61,29,43,48,63|62|0|2.7|3
Nicholas Bilokapic|2002-09-08|24|AUS|GK|28|1125|2027||0|||68,69,74,62,69,70,67,51|72|1|-2.1|-2
Eiran Cashin|2001-11-09|25|IRL|CB|28|5000|2029|left|184|4|3,0,0|69,44,66,60,81,71,74,67|75|0|-1.9|-2
Federico Ravaglia|1999-11-11|27|ITA|GK|29|1800|2027|right|196||25,0,0|77,69,70,63,77,67,65,51|72|0|0|0
Jeremy Ngakia|2000-09-07|26|COD|RB|29|2200|2026|right|184||1,0,0|77,48,66,66,73,62,73,71|71|0|-0.7|-1
Soumaïla Coulibaly|2003-10-14|23|FRA|CB|29|6000|2028|left|191|143|16,0,0|64,40,62,62,78,79,84,75|80|0|-5.1|-4
Kévin Keben|2004-01-26|22|CMR|CB|29|500|2027|right|187|||59,37,57,57,67,61,68,61|67|0|-6.3|2
Hector Kyprianou|2001-05-27|25|CYP|DM|29|1500|2029|right|189||1,0,0|60,52,69,63,69,79,79,67|69|0|-0|0
Mattie Pollock|2001-09-28|25|ENG|CB|29|400|2026|right|190|||59,32,58,51,63,65,70,57|63|0|1.5|1
Othmane Maamma|2005-10-06|21|MAR|RW|29|300|2028|both|182|||60,59,62,64,31,43,51,61|67|0|-6.2|0
Edoardo Bove|2002-05-16|24|ITA|CM|29|5000|2030|right|181|||68,66,81,74,69,64,71,78|75|0|-3.4|-2
Luca Kjerrumgaard|2003-02-09|23|DEN|ST|29|550|2026||190|||64,64,56,62,25,69,72,61|68|0|-3.7|1
Myron Boadu|2001-01-14|25|NED|ST|29|4000|2027|right|183||17,3,0|73,74,65,74,30,72,74,71|73|0|-0.4|0
Rocco Vata|2005-04-18|21|IRL|LW|29|1800|2027|right|184|||72,68,66,71,38,53,61,64|76|0|-7.9|-2
Kwadwo Baah|2003-01-27|23|GER|LW|29|300|2027|right|182|||65,58,56,66,26,42,50,61|64|0|-3.4|1
Krépin Diatta|1999-02-25|27|SEN|RW|29|6000|2029|right|173||30,0,3|86,68,68,78,39,47,60,77|75|0|-1.1|-1
Marc Bola|1997-12-09|29|ENG|LB|29|1500|2027|left|185|||69,47,67,67,69,66,70,77|69|0|0.9|1
Iker Bravo|2005-01-13|21|ESP|ST|29|5000|2027|right|183||10,2,0|77,74,69,76,33,72,71,72|81|0|-7.8|-3
Michail Antonio|1990-03-28|36|JAM|ST|29|400|2027|right|180|||63,75,66,69,33,69,73,62|70|0|-1.3|-1
Nikoloz Chikovani|2007-06-21|19|GEO|LW|29|500|2029|right|188||1,0,0|66,63,56,62,35,53,51,66|72|1|-8.2|1
Mamadou Doumbia|2006-02-18|20|MLI|ST|29|900|2027||0|||65,67,56,67,26,66,63,64|73|1|-9.5|1
Amin Nabizada|2007-07-21|19|AFG|ST|29|500|2027||0|||66,62,55,59,23,61,64,60|70|1|-8|1
Martín Payero|1998-09-11|28|ARG|CM|29|5000|2026|right|182||25,1,0|71,72,76,78,65,64,73,82|74|0|-1|-1
Omar Traoré|1998-02-04|28|GER|RB|29|2000|2028|right|187||27,0,2|71,49,68,72,69,68,71,77|70|0|0.2|0
Sam Walker|1991-10-02|35|ENG|GK|29|350|2027||196|||69,69,74,67,77,70,69,53|71|0|-1|-1
Daniel Bachmann|1994-07-09|32|AUT|GK|29|3000|2027|right|191|||79,79,75,70,81,78,74,56|77|0|-1|-1
Branimir Mlačić|2007-03-12|19|CRO|CB|29|5000|2030|right|192|82|10,0,0|62,38,65,51,74,82,74,65|81|0|-9.7|-3
Jordan Zemura|1999-11-14|27|ZIM|LB|29|5000|2026|left|173|82|19,0,2|80,53,73,75,74,60,68,78|75|0|-1.2|-2
Edo Kayembe|1998-06-03|28|COD|CM|29|4000|2026|left|183||3,0,0|65,67,75,75,72,63,75,79|73|0|-1.3|-1
Jack Grieves|2004-12-05|22|ENG|ST|29|200|2029|right|0|||60,62,54,58,19,59,60,56|63|0|-4.8|2
Stephy Mavididi|1998-05-31|28|COD|LW|29|8000|2027|right|182|||82,72,72,80,45,60,61,74|77|0|-2.3|-3
Vladan Kovačević|1998-04-11|28|BIH|GK|30|2500|2028|right|192|||75,73,74,67,74,71,65,50|73|0|-1.1|-1
Jack Stacey|1996-04-06|30|ENG|RB|30|2200|2028|right|180|||74,55,69,75,72,66,63,78|72|0|0.2|0
Harry Darling|1999-08-08|27|ENG|CB|30|1125|2029||0|||61,37,59,53,71,72,69,61|68|1|-0.2|0
Pelle Mattsson|2001-08-04|25|DEN|CM|30|3000|2027|right|184||11,0,1|68,64,75,74,68,68,73,74|72|0|-0.5|-1
Andre Brooks|2003-08-20|23|JAM|CM|30|2500|2026|left|180|||68,65,74,75,63,59,68,77|76|0|-4.5|-4
Lucien Mahovo|2005-06-07|21|ENG|CB|30|1125|2027||0|||61,36,61,56,71,69,66,65|71|1|-8.5|1
Darlin Yongwa|2000-09-22|26|CMR|LB|30|5000|2028|left|177||23,0,1|82,54,67,73,74,66,69,80|74|0|-0.8|-1
Ben Chrisene|2004-01-12|22|ENG|LB|30|300|2027||183|||66,41,55,61,62,56,59,66|67|0|-5.6|-1
Ruairi McConville|2005-05-01|21|NIR|CB|30|3000|2029|right|193||4,0,0|62,38,65,60,73,76,80,66|80|0|-8.5|-6
Jacob Wright|2005-09-21|21|ENG|DM|30|2500|2028|right|178|||60,56,70,71,71,62,75,77|76|0|-7.8|-1
Ante Crnac|2003-12-17|23|CRO|ST|30|1125|2027|left|190|||63,70,57,66,31,74,69,65|71|1|-4.2|0
Papa Amadou Diallo|2004-06-25|22|SEN|LW|30|1000|2029|right|182|||74,63,62,69,30,49,56,65|72|0|-6.4|0
Anis Ben Slimane|2001-03-16|25|TUN|AM|30|2500|2027|both|188||7,0,4|69,71,72,73,41,65,69,68|71|0|-0.6|0
Mohamed Touré|2004-03-26|22|AUS|ST|30|8000|2029|right|186||22,5,5|78,76,79,77,36,73,78,75|82|0|-6.3|-5
Mirko Topić|2001-02-05|25|SRB|DM|30|4000|2028|right|190||2,0,0|62,57,73,66,76,78,79,74|73|0|-1.3|-1
Kenny McLean|1992-01-08|34|SCO|CM|30|400|2027|left|183||6,0,0|51,63,76,72,62,60,68,70|69|0|-0.1|0
Jovon Makama|2004-02-01|22|ENG|ST|30|1125|2028||0|||74,67,59,66,27,67,65,65|70|1|-6.1|3
Paris Maghoma|2001-05-08|25|COD|CM|30|350|2028|right|184|||54,49,66,64,59,54,64,69|62|0|1.8|2
Sam Field|1998-05-08|28|ENG|DM|30|3500|2028|left|191|||57,62,71,65,74,80,81,77|73|0|-1.1|-1
Bruno Alves|2005-08-04|21|BRA|CB|30|250|2028|both|186|||51,32,54,50,65,58,62,54|64|0|-6|3
Oscar Schwartau|2006-05-17|20|DEN|AM|30|3500|2027|right|186|||73,62,77,75,42,66,59,67|81|0|-9.2|-4
Mathias Kvistgaarden|2002-04-15|24|DEN|ST|30|6000|2028|right|174||4,0,0|80,78,70,77,31,64,67,71|79|0|-3.2|-2
Daniel Grimshaw|1998-01-16|28|ENG|GK|30|500|2027|right|185|||67,68,66,58,66,63,63,48|66|0|1.1|1
José Córdoba|2001-06-03|25|PAN|CB|30|5000|2027|left|189||5,0,0|60,38,72,56,77,79,80,70|75|0|-2|-2
Vicente Reyes|2003-11-19|23|CHI|GK|30|350|2026|right|196||1,0,0|63,62,65,63,71,61,61,43|67|0|-3.6|0
Kellen Fisher|2004-05-05|22|ENG|CB|30|1125|2027||0|||60,31,56,53,72,71,68,63|71|1|-6.6|0
Ali Ahmed|2000-10-10|26|CAN|LW|30|1125|2028|right|180||5,0,0|72,64,62,72,36,44,56,64|68|1|0.4|0
Gabriel Forsyth|2006-08-04|20|SCO|CM|30|1125|2028||0|||65,61,72,63,62,54,61,70|75|1|-9.6|-3
Elliot Myles|2007-01-20|19|WAL|CM|30|625|2029||0|||58,59,65,64,59,49,55,69|70|1|-8.4|2
Errol Mundle-Smith|2006-03-19|20|ENG|ST|30|1125|2027||0|||70,67,61,65,23,62,69,63|73|1|-9.6|-1
Anthony Musaba|2000-12-06|26|COD|LW|30|7000|2029|right|182|185|33,5,6|75,75,73,81,40,59,61,74|76|0|-1.2|-1
Max O'Leary|1996-10-10|30|IRL|GK|31|2000|2028|right|189||1,0,0|79,75,67,73,73,75,71,47|74|0|-0.1|0
Chris Mepham|1997-11-05|29|WAL|CB|31|3000|2027|right|190||1,0,0|64,40,58,58,78,74,74,65|73|0|-0.4|-1
Nat Phillips|1997-03-21|29|ENG|CB|31|3500|2026|right|190|||61,44,64,62,78,72,76,69|73|0|-0.5|0
Callum Styles|2000-03-27|26|HUN|LB|31|3000|2029|left|167||2,0,0|76,51,68,75,72,50,61,82|72|0|-1|-1
George Campbell|2001-06-22|25|USA|CB|31|2000|2028|right|188||2,0,0|61,37,61,59,75,72,72,65|71|0|-0.9|-1
Felix Horn Myhre|1999-03-04|27|NOR|CM|31|3500|2026|right|180||12,1,1|66,67,78,78,62,55,73,74|73|0|-0.7|-1
Jayson Molumby|1999-08-06|27|IRL|CM|31|3500|2027|right|176||2,0,0|69,61,76,81,65,56,65,80|73|0|-1.3|-1
Barney Stewart|2004-04-07|22|SCO|ST|31|1000|2026|right|188||18,10,2|63,72,59,64,25,63,69,66|73|0|-5.8|-2
Mikey Johnston|1999-04-19|27|IRL|LW|31|4000|2027|right|176||3,0,0|77,70,73,76,37,50,58,68|73|0|-1.3|-1
Jimmy-Jay Morgan|2006-01-21|20|ENG|ST|31|1350|2028||0|||74,66,59,67,26,68,63,63|76|1|-9.3|-2
Matt Ingram|1993-12-18|33|ENG|GK|31|750|2028||0|||75,71,73,66,72,76,70,52|73|1|0.2|0
Toby Collyer|2004-01-03|22|ENG|DM|31|5000|2027|right|180|||65,65,74,76,78,67,75,73|79|0|-6.8|-3
Ousmane Diakité|2000-07-25|26|MLI|CM|31|1350|2029||0|||67,63,69,74,60,57,68,76|68|1|-0.1|0
Brayann Pereira|2003-05-21|23|FRA|CB|31|1000|2026|right|176||27,0,4|60,36,64,56,76,56,64,65|70|0|-3.7|1
Aune Heggebø|2001-07-29|25|NOR|ST|31|7000|2029|left|185||2,1,0|80,75,70,75,35,78,73,70|76|0|-1.6|-2
Rabby Nzingoula|2005-11-25|21|FRA|DM|31|2000|2026|right|183||5,0,0|61,51,70,68,70,67,75,75|74|0|-8|1
Isaac Price|2003-09-26|23|NIR|CM|31|12000|2028|right|188||3,0,1|71,71,85,77,71,71,76,83|83|0|-5.4|-4
Conor Townsend|1993-03-04|33|ENG|LB|31|500|2028|left|183|||61,50,75,73,70,65,65,74|69|0|0.7|1
Tammer Bany|2003-10-19|23|JOR|ST|31|250|2027|right|181|||61,64,55,59,20,60,53,57|64|0|-3.2|2
Nolan Galves|2003-01-01|23|FRA|CB|31|1350|2026||0|||62,37,58,57,74,70,66,67|71|1|-4.7|-1
Kareem Tunde|2005-08-19|21|ESP|RW|31|2000|2028|left|177||21,0,1|76,63,60,77,38,45,55,68|76|0|-7.6|-2
Harry Whitwell|2005-11-16|21|ENG|CM|31|1350|2028||0|||61,59,72,70,62,61,60,75|75|1|-7.9|-1
Antonio Sivera|1996-08-11|30|ESP|GK|32|6000|2026|right|185||38,0,0|82,78,81,79,71,77,73,58|79|0|-0.6|-1
Nicolás Valentini|2001-04-06|25|ARG|CB|32|3000|2028|left|187||22,0,0|65,40,64,62,76,72,74,69|72|0|-0.6|0
Youssef Enríquez|2005-10-07|21|MAR|LB|32|4000|2028|left|170||29,0,1|82,56,68,72,72,61,62,77|80|0|-7.2|-5
Denis Suárez|1994-01-06|32|ESP|AM|32|1000|2026|right|176||32,1,2|68,63,77,73,41,54,51,68|70|0|1.6|2
Facundo Garcés|1999-09-05|27|ARG|CB|32|1000|2027|right|191||10,0,0|56,38,60,51,71,69,71,62|67|0|0.3|1
Ander Guevara|1997-07-07|29|ESP|CM|32|2500|2026|right|180||30,1,1|64,62,76,74,66,59,69,75|71|0|1.2|1
Ángel Pérez|2002-06-08|24|ESP|RW|32|3000|2029|right|183||20,3,4|75,69,77,71,38,54,61,68|75|0|-2.1|-2
Antonio Blanco|2000-07-23|26|ESP|DM|32|10000|2026|right|176||39,2,3|70,63,81,79,79,72,78,79|78|0|-2|-2
Mariano Díaz|1993-08-01|33|DOM|ST|32|300|2026|right|180||12,3,1|67,70,58,68,23,59,67,59|67|0|1.7|1
Carles Aleñá|1998-01-05|28|ESP|CM|32|3000|2028|left|180||38,0,4|66,64,76,75,65,58,72,78|72|0|0|0
Toni Martínez|1997-06-30|29|ESP|ST|32|7500|2027|right|187||42,18,3|75,82,67,74,30,69,78,71|77|0|-0.3|-1
Hugo Novoa|2003-01-24|23|ESP|RB|32|1000|2028|right|182|||68,52,64,61,70,60,66,73|68|0|-4.1|1
Adrián Rodríguez|2000-12-12|26|ARG|GK|32|200|2029|right|195|||63,60,62,57,64,61,56,42|62|0|2.2|2
Nahuel Tenaglia|1996-02-21|30|ARG|RB|32|3000|2028|right|181||39,2,1|75,53,73,75,73,65,70,83|74|0|0.3|0
Lucas Boyé|1996-02-28|30|ARG|ST|32|5000|2028|right|183||31,11,1|76,80,66,74,27,70,78,70|76|0|-0.2|0
Ville Koski|2002-01-27|24|FIN|CB|32|1500|2030|right|185||5,0,0|64,40,58,59,74,67,70,63|70|0|-2.2|2
Jonny Otto|1994-03-03|32|ESP|RB|32|2200|2026|both|175||37,0,0|72,52,76,76,79,61,66,78|75|0|-0.3|0
Mikel Rodríguez|2002-04-03|24|ESP|CM|32|500|2028|right|175|||61,60,68,63,59,51,59,69|65|0|-1.3|2
Pablo Ibáñez|1998-09-20|28|ESP|CM|32|4000|2029|right|179||41,1,1|71,63,77,79,65,64,73,77|73|0|-0.3|0
Aitor Mañas|2003-01-05|23|ESP|ST|32|600|2029|left|185||13,0,1|65,68,58,65,22,61,61,60|68|0|-3.6|1
Abde Rebbach|1998-08-11|28|ALG|LW|32|2500|2027|right|176||33,2,6|75,65,73,75,33,49,54,64|71|0|0.1|0
Miguel Rodríguez|2003-04-29|23|ESP|RW|32|4500|2027|left|179||39,5,0|81,68,62,81,42,51,57,69|79|0|-3.8|-5
Carlos Protesoni|1998-03-30|28|URU|DM|32|1000|2027|right|185||17,0,0|60,56,63,66,71,66,70,67|67|0|1.1|1
Selu Diallo|2003-10-01|23|GUI|CM|32|200|2028|right|187|||55,52,62,59,57,56,66,63|63|0|-3|0
Izei Hernández|2007-02-02|19|ESP|LW|32|625|2029||0||1,0,0|70,61,60,63,30,44,44,57|71|1|-8.6|2
Grégoire Świderski|2005-10-05|21|CAN|GK|32|150|2026|right|187|||64,56,61,54,60,57,59,42|67|0|-5.7|-2
Unai Simón|1997-06-11|29|ESP|GK|33|22000|2028|right|190||49,0,0|84,85,85,79,82,81,78,60|84|0|1.4|1
Dani Vivian|1999-07-05|27|ESP|CB|33|20000|2031|right|184||41,1,0|76,48,76,66,87,79,82,72|82|0|-0.8|-1
Aitor Paredes|2000-04-29|26|ESP|CB|33|7500|2028|right|185||30,2,1|75,43,72,65,79,77,78,70|77|0|-1.8|-2
Yeray Álvarez|1995-01-24|31|ESP|CB|33|900|2027|right|182||7,0,0|59,40,63,62,76,67,66,60|70|0|1.4|1
Beñat Prados|2001-02-08|25|ESP|CM|33|15000|2030|right|180||2,0,0|76,73,84,80,73,66,75,86|80|0|-3.1|-4
Álex Berenguer|1995-07-04|31|ESP|LW|33|4000|2026|right|175||40,2,4|83,68,74,80,41,54,61,75|76|0|0.5|1
Oihan Sancet|2000-04-25|26|ESP|AM|33|25000|2031|right|188||38,6,1|78,77,83,87,48,71,81,77|82|0|-0.7|-1
Iñaki Williams|1994-06-15|32|GHA|RW|33|8000|2027|right|186||40,4,6|87,70,78,84,43,65,79,77|80|0|-0.2|0
Nico Williams|2002-07-12|24|ESP|LW|33|40000|2034|right|181||35,6,7|97,78,83,81,49,64,71,79|87|0|0.1|-2
Gorka Guruzeta|1996-09-12|30|ESP|ST|33|5000|2027|right|188||48,17,3|76,78,72,79,35,72,76,74|76|0|-0.1|0
Jesús Areso|1999-07-02|27|ESP|RB|33|5000|2030|right|182||35,0,1|73,54,75,76,75,68,74,78|74|0|-0.7|0
Álex Padilla|2003-09-01|23|MEX|GK|33|3000|2028|right|190||6,0,0|75,75,74,73,71,77,68,47|76|0|-5|-2
Aymeric Laporte|1994-05-27|32|ESP|CB|33|8000|2027|left|191||33,0,3|67,41,74,64,84,83,85,73|81|0|0.4|0
Hugo Rincón|2003-01-27|23|ESP|RB|33|3500|2027|right|183||35,1,2|73,53,68,75,74,67,74,78|78|0|-4|-2
Iñigo Ruiz de Galarreta|1993-08-06|33|ESP|CM|33|2000|2026|right|175||46,1,3|64,67,85,77,67,59,68,75|75|0|0.6|1
Yuri Berchiche|1990-02-10|36|ESP|LB|33|1000|2026|left|181||39,0,7|70,58,81,75,78,70,71,74|75|0|-1.5|-1
Mikel Jauregizar|2003-11-13|23|ESP|CM|33|30000|2030|right|177||49,3,2|78,72,87,86,78,70,76,90|87|0|-4.6|-3
Alejandro Rego|2003-06-11|23|ESP|CM|33|5000|2029|right|192||41,1,1|66,66,82,74,67,77,81,71|79|0|-3.8|-3
Maroan Sannadi|2001-02-01|25|MAR|ST|33|3000|2028|right|192||11,1,0|73,73,58,69,28,75,81,68|72|0|-0.7|-1
Nico Serrano|2003-03-05|23|ESP|LW|33|1500|2027|left|176||24,2,0|73,65,64,73,33,48,52,67|71|0|-3.6|0
Robert Navarro|2002-04-12|24|ESP|RW|33|6000|2029|right|178||44,8,3|79,70,72,79,38,49,61,77|77|0|-2.3|-2
Beñat Gerenabarrena|2003-03-29|23|ESP|CM|33|2250|2027||0|||67,65,73,75,66,59,61,77|72|1|-4.6|2
Álvaro Djaló|1999-08-16|27|GNB|LW|33|4500|2028|right|175|||81,67,67,79,36,50,54,70|74|0|-1.3|-2
Peio Canales|2005-01-17|21|ESP|AM|33|2250|2027|right|175|||68,69,73,72,40,47,58,70|76|1|-8|0
Johaneko Louis-Jean|2004-06-28|22|FRA|RB|33|400|2026|right|175|||64,45,64,65,61,52,60,67|68|0|-5.9|1
Christian Imga|2009-02-17|17|ESP|ST|33|1250|2027||0|||69,64,55,63,26,62,56,60|75|1|-9.2|2
Txus Vizcay|2005-08-05|21|ESP|ST|33|2250|2027||0|||69,73,62,69,24,69,71,65|76|1|-8|-2
Selton Sánchez|2007-02-20|19|ESP|CM|33|2800|2028|right|185||13,0,1|64,63,72,72,64,67,65,75|79|0|-9.6|-1
Unai Egiluz|2002-03-19|24|ESP|CB|33|400|2027|right|186|||53,31,58,49,67,63,65,58|66|0|-1.3|0
Juan Musso|1994-05-06|32|ARG|GK|34|3000|2027|right|193||18,0,0|79,77,78,79,74,76,75,53|78|0|0.2|0
Obed Vargas|2005-08-05|21|MEX|CM|34|10000|2029|right|175||15,0,1|76,69,78,84,72,56,72,82|84|0|-7.4|-3
Rodrigo Mendoza|2005-03-15|21|ESP|CM|34|20000|2030|right|182||30,2,2|78,73,87,81,73,67,77,79|84|0|-6.9|-3
Johnny Cardoso|2001-09-20|25|USA|CM|34|20000|2029|right|186||30,1,0|76,76,82,83,74,73,87,86|81|0|-2.4|-3
Koke|1992-01-08|34|ESP|CM|34|5000|2026|right|176||56,2,3|71,77,85,90,73,62,73,82|81|0|-1.9|-2
Lee Kang-in|2001-02-19|25|KOR|AM|34|28000|2027|left|174||42,4,6|87,77,84,86,51,60,66,80|82|0|-3.2|-3
Pablo Barrios|2003-06-15|23|ESP|CM|34|55000|2029|right|181||35,1,3|77,76,93,86,77,77,82,88|91|0|-3.2|-5
Alexander Sørloth|1995-12-05|31|NOR|ST|34|18000|2027|left|196||56,20,1|73,88,75,79,41,87,92,81|83|0|-0.3|0
Álex Baena|2001-07-20|25|ESP|LW|34|40000|2029|right|172||48,3,3|93,79,76,87,43,56,63,82|84|0|-1.8|-2
Ademola Lookman|1997-10-20|29|NGA|LW|34|40000|2029|right|174||49,15,10|90,82,83,85,45,56,64,85|84|0|-2.3|-2
Jan Oblak|1993-01-07|33|SVN|GK|34|15000|2027|right|188||43,0,1|88,88,87,78,89,88,87,69|87|0|-1.1|-1
Marcos Llorente|1995-01-30|31|ESP|RB|34|20000|2026|right|183||51,4,7|82,63,85,81,85,82,82,88|84|0|-0.6|-1
Jonathan David|2000-01-14|26|CAN|ST|34|30000|2029|both|178|72|49,11,5|89,84,80,83,36,71,77,80|82|0|-1.4|-1
Arnau Ortiz|2001-10-29|25|ESP|LW|34|12600|2027|both|175|||82,76,75,82,40,57,62,81|79|1|-2.9|-3
Dávid Hancko|1997-12-13|29|SVK|CB|34|35000|2029|left|188||49,3,3|77,43,74,69,88,88,85,80|84|0|-2.4|-2
Marc Pubill|2003-06-20|23|ESP|CB|34|35000|2029|right|191||36,1,1|74,51,75,67,86,87,88,75|86|0|-4.2|-2
Julián Alvarez|2000-01-31|26|ARG|ST|34|100000|2029|right|170||52,20,9|91,95,76,91,42,71,79,88|88|0|-1.3|-1
Giuliano Simeone|2002-12-18|24|ARG|RW|34|40000|2029|right|174||54,7,8|89,79,83,88,46,54,66,81|85|0|-3.2|-3
Cristian Romero|1998-04-27|28|ARG|CB|34|45000|2028|right|185||34,6,4|74,55,80,65,90,83,87,83|85|0|-1|-1
Alejandro Grimaldo|1995-09-20|31|ESP|LB|34|20000|2029|left|171||46,14,12|83,67,91,80,86,66,75,83|83|0|0.5|1
Morten Hjulmand|1999-06-25|27|DEN|DM|34|45000|2030|right|185||39,3,4|72,71,87,81,85,84,89,90|85|0|-3|-3
Robin Le Normand|1996-11-11|30|ESP|CB|34|20000|2028|right|187||46,3,1|71,52,73,70,87,84,87,81|83|0|-2|-2
Salvi Esquivel|2005-09-30|21|ESP|GK|34|12600|2026|left|193|||78,78,83,74,84,81,77,60|87|1|-7.9|-7
Dani Martínez|2004-05-05|22|ESP|CB|34|12600|2026|left|186||1,0,0|70,41,70,67,82,81,82,72|82|1|-7.2|-3
Joan Garcia|2001-05-04|25|ESP|GK|35|45000|2030|right|194||45,0,0|86,92,85,82,90,86,84,63|87|0|-1.1|-1
João Cancelo|1994-05-27|32|POR|RB|35|8000|2026|right|182||28,2,6|76,64,88,77,79,74,79,85|80|0|-0.1|0
Alejandro Balde|2003-10-18|23|ESP|LB|35|50000|2027|left|177||42,0,3|88,63,84,86,87,68,82,89|90|0|-3.6|-6
Brian Fariñas|2006-02-09|20|ESP|CM|35|18000|2029||0|||75,71,82,83,74,64,73,85|84|1|-8.5|-3
Pau Cubarsí|2007-01-22|19|ESP|CB|35|80000|2028|right|184||51,1,0|76,52,80,79,90,87,82,84|96|0|-1.7|-4
Gavi|2004-08-05|22|ESP|CM|35|30000|2029|right|173||14,0,1|82,68,87,89,72,64,65,92|86|0|-0.1|-2
Fermín López|2003-05-11|23|ESP|AM|35|100000|2030|right|176||48,13,17|91,85,92,89,58,68,78,89|93|0|-3.5|-4
Pedri|2002-11-25|24|ESP|CM|35|150000|2029|right|174||46,2,12|87,81,97,94,81,70,78,91|93|0|0.3|-2
Gabriel Jesus|1997-04-03|29|BRA|ST|35|17000|2026|right|175||27,6,2|85,85,68,78,36,69,73,72|80|0|-0.8|-1
Lamine Yamal|2007-07-13|19|ESP|RW|35|200000|2030|left|183||48,25,18|95,83,91,91,56,72,65,87|96|0|0.7|-1
Raphinha|1996-12-14|30|BRA|LW|35|70000|2027|left|176||35,21,8|97,85,84,87,47,55,72,90|88|0|1.3|1
Xavi Espart|2007-05-21|19|ESP|RB|35|5000|2027|right|175||6,0,0|82,53,65,75,71,64,62,73|81|0|-9.4|-3
Wojciech Szczęsny|1990-04-18|36|POL|GK|35|800|2026|right|195||12,0,0|77,76,71,69,80,80,72,51|75|0|3.8|4
Karim Adeyemi|2002-01-18|24|GER|RW|35|40000|2026|left|180||41,10,8|88,84,83,84,45,60,69,82|86|0|-3.9|-2
Andreas Christensen|1996-04-10|30|DEN|CB|35|8000|2027|right|189||18,1,0|62,49,72,65,81,83,83,78|78|0|1.5|2
Rodri|1996-06-22|30|ESP|DM|35|50000|2026|right|190||36,2,0|61,76,84,81,90,88,93,89|86|0|1.9|2
Anthony Gordon|2001-02-24|25|ENG|LW|35|65000|2030|right|183||48,17,5|97,88,81,83,45,67,70,84|86|0|-3.5|-3
Gerard Martín|2002-02-26|24|ESP|CB|35|35000|2027|left|186||51,0,1|76,50,81,71,88,82,88,75|86|0|-5.4|-4
Roony Bardghji|2005-11-15|21|SWE|RW|35|15000|2028|left|173||28,2,4|84,76,80,80,42,52,55,74|84|0|-7.1|-2
Dani Olmo|1998-05-07|28|ESP|AM|35|60000|2029|right|179||52,8,11|85,79,89,92,51,66,73,82|86|0|-1|-1
Frenkie de Jong|1997-05-12|29|NED|CM|35|35000|2028|right|181||41,1,8|76,71,93,88,73,69,82,80|83|0|3.8|4
Marc Bernal|2007-05-26|19|ESP|DM|35|30000|2028|left|193||33,5,1|62,70,77,73,82,84,91,86|89|0|-4.2|-3
Jules Koundé|1998-11-12|28|FRA|RB|35|60000|2029|right|181||50,3,4|94,62,83,86,86,81,80,89|87|0|-0.6|-1
Eric Garcia|2001-01-09|25|ESP|CB|35|40000|2030|right|183||51,1,2|74,49,78,72,89,83,88,80|85|0|-2.7|-3
Dominik Livaković|1995-01-09|31|CRO|GK|35|4000|2027|right|188||7,0,0|79,73,82,71,81,71,73,60|78|0|0.7|0
Jesse Bisiwu|2008-01-22|18|BEL|ST|35|10000|2029||0|||78,76,65,72,33,74,69,70|82|1|-9.4|0
Hamza Abdelkarim|2008-01-01|18|EGY|ST|35|10000|2029|both|182||3,0,0|83,76,63,73,33,66,68,68|84|1|-9.2|-1
Altay Bayındır|1998-04-14|28|TUR|GK|36|5000|2026|right|198|15|6,0,0|76,75,77,67,85,72,69,54|76|0|-1.4|-1
Carl Starfelt|1995-06-01|31|SWE|CB|36|4500|2026|right|185||32,1,0|65,45,71,66,81,75,79,74|77|0|0.2|0
Marcos Alonso|1990-12-28|35|ESP|CB|36|1200|2027|left|188||43,1,0|57,41,71,58,80,83,76,59|76|0|-2.1|-2
Abdoulaye Faye|2004-09-22|22|SEN|CB|36|4500|2029|left|191|107|17,0,0|65,41,64,61,77,75,80,69|77|0|-6.4|-1
Sergio Carreira|2000-10-13|26|ESP|RB|36|12000|2028|right|170||45,2,1|86,66,75,82,78,60,66,82|79|0|-2|-2
Ilaix Moriba|2003-01-19|23|GUI|CM|36|15000|2028|right|185||48,2,4|74,69,84,83,72,76,83,84|82|0|-5|-3
Borja Iglesias|1993-01-17|33|ESP|ST|36|2800|2026|right|187||50,18,3|70,83,67,70,38,77,82,66|77|0|3.4|3
Miguel Román|2002-12-26|24|ESP|CM|36|15000|2027|right|178||29,1,3|74,75,86,77,74,69,74,82|81|0|-3.5|-4
Ferran Jutglà|1999-02-01|27|ESP|RW|36|10000|2028|right|175||44,10,3|84,78,73,79,43,54,60,67|78|0|-1.5|-2
Iago Aspas|1987-08-01|39|ESP|ST|36|1600|2026|left|176||48,8,6|64,82,80,81,34,72,77,62|77|0|-0.9|-1
Pablo Durán|2001-05-25|25|ESP|ST|36|4000|2027|right|176||40,5,2|82,74,65,73,31,69,67,68|73|0|-0.2|0
Ionuț Radu|1997-05-28|29|ROU|GK|36|9000|2028|right|188||50,0,0|83,81,78,74,79,78,73,61|80|0|-1.2|-1
Aleix Febas|1996-02-02|30|ESP|CM|36|5000|2028|right|172||37,2,2|73,67,85,81,69,59,65,76|77|0|-0.4|-1
Álvaro Núñez|2000-07-07|26|ESP|RB|36|4000|2029|right|177||25,0,2|79,55,71,73,70,61,70,80|73|0|-0.2|0
Hugo González|2003-02-07|23|ESP|RW|36|300|2027|right|177||2,0,0|63,57,57,67,31,43,46,63|65|0|-3.2|0
Javi Rueda|2002-05-08|24|ESP|RB|36|6000|2028|right|177||38,4,7|79,53,79,78,70,59,70,83|76|0|-2.3|-2
Yoel Lago|2004-03-25|22|ESP|CB|36|4000|2028|right|185||19,1,1|66,43,65,62,79,71,76,68|79|0|-6.7|-3
Williot Swedberg|2004-02-01|22|SWE|LW|36|20000|2028|right|187||41,10,7|80,81,85,80,43,68,73,77|86|0|-5.8|-5
Javi Rodríguez|2003-06-27|23|ESP|CB|36|18000|2027|right|183||46,0,2|75,48,73,68,88,74,80,78|85|0|-5.5|-6
Sebastián Cáceres|1999-08-18|27|URU|CB|36|4500|2026|right|180||3,0,0|67,39,68,63,79,72,74,72|74|0|-1.8|-1
Javi Galán|1994-11-19|32|ESP|LB|36|1800|2027|left|172||28,0,2|74,57,73,75,74,60,65,77|73|0|0.9|1
Hugo Álvarez|2003-07-02|23|ESP|LW|36|8000|2027|right|176||38,4,3|81,71,73,81,36,58,61,76|79|0|-4.4|-2
Couhaib Driouech|2002-04-17|24|MAR|LW|36|7500|2028|right|175||40,9,8|80,76,77,76,45,52,59,74|78|0|-2.6|-1
Iván Villar|1997-07-09|29|ESP|GK|36|900|2026|right|183||5,0,0|72,68,71,61,62,69,65,54|69|0|1.4|1
Jones El-Abdellaoui|2006-01-12|20|MAR|RW|36|8000|2028|right|184||31,3,0|84,73,69,75,36,58,60,75|81|0|-7.8|-2
Germán Parreño|1993-02-16|33|ESP|GK|37|300|2027|right|191|||68,71,68,66,71,66,66,49|69|0|1.1|1
Adrià Altimira|2001-03-28|25|ESP|RB|37|2000|2028|right|170||5,0,0|76,52,69,75,70,50,57,70|70|0|-0.2|0
Arnau Comas|2000-04-11|26|ESP|CB|37|1500|2027|right|191|||57,38,61,56,69,78,76,59|69|0|-0.3|0
Lucas Noubi|2005-01-15|21|BEL|CB|37|3000|2028|right|184|||61,36,65,59,77,70,74,70|76|0|-8.5|1
Dani Barcia|2003-01-19|23|ESP|CB|37|900|2029||0|||61,34,63,56,69,69,68,60|71|1|-4.4|-2
Marc Casadó|2003-09-14|23|ESP|DM|37|18000|2027|right|172|35|34,0,1|76,64,82,79,81,70,79,86|84|0|-2.2|-4
Pierre-Emerick Aubameyang|1989-06-18|37|GAB|ST|37|2500|2026|right|187||41,14,10|75,81,79,78,33,80,84,61|79|0|-0.1|0
Diego Villares|1996-06-17|30|ESP|CM|37|900|2027||0|||59,64,72,71,62,52,65,72|68|1|1.2|1
Zakaria Eddahchouri|2000-05-11|26|NED|ST|37|75|2026|right|187|||57,56,48,53,21,55,58,50|55|0|3.7|4
Yeremay Hernández|2002-12-10|24|ESP|ST|37|900|2026||0|||66,68,58,70,27,61,71,58|68|1|-1.7|2
David Mella|2005-05-23|21|ESP|ST|37|900|2029||0|||67,71,55,62,26,60,64,65|71|1|-8|2
Giacomo Quagliata|2000-02-19|26|ITA|LB|37|1700|2029|left|180|||74,48,70,68,68,65,68,72|69|0|-0.3|0
Leo Román|2000-07-06|26|ESP|GK|37|6000|2030|right|189||33,0,0|80,78,79,74,73,72,78,56|77|0|-1.4|-1
Riki Rodríguez|1997-09-25|29|ESP|CM|37|900|2029||0|||67,59,74,66,61,52,64,66|67|1|1.3|1
Miguel Loureiro|1996-11-21|30|ESP|CB|37|900|2027||0|||54,39,59,56,74,68,72,60|69|1|0.6|0
Lorenzo Amatucci|2004-02-05|22|ITA|DM|37|1000|2027|right|172|||66,55,66,62,72,55,65,68|72|0|-6.2|-2
Angeliño|1997-01-04|29|ESP|LB|37|4500|2027|left|171|79|9,0,0|78,60,71,78,75,57,59,76|74|0|-0.1|0
Jonathan Asp Jensen|2006-01-14|20|DEN|AM|37|4000|2027|right|182|||76,71,75,71,45,58,60,70|80|0|-9|-3
Luismi Cruz|2001-05-23|25|ESP|RW|37|600|2029|left|166|||70,58,62,70,30,36,45,62|65|0|0.9|1
José María Giménez|1995-01-20|31|URU|CB|37|9000|2027|right|186|34|25,1,1|70,47,71,64,85,78,81,77|80|0|0.3|0
Mario Soriano|2002-04-22|24|ESP|LW|37|800|2028|right|163|||73,58,65,71,32,32,40,63|70|0|-1.8|-1
Bright Ede|2007-02-18|19|POL|CB|37|600|2030|left|193|||58,37,56,47,65,68,64,59|71|0|-9|1
Ximo Navarro|1990-01-23|36|ESP|RB|37|600|2028|right|176|||69,53,78,75,75,64,64,69|72|0|-1.9|-2
Adama Traoré|1996-01-25|30|ESP|RW|37|6000|2028|right|178||32,0,3|91,67,73,76,42,53,72,78|77|0|-1.9|-2
Álvaro Fernández|1998-04-13|28|ESP|GK|37|2500|2026|right|185|||75,77,73,65,69,73,69,48|73|0|-1|-1
Bil Nsongo|2004-09-21|22|CMR|ST|37|900|2026||0|||67,67,55,69,32,67,68,62|70|1|-6.2|2
Matías Dituro|1987-05-08|39|ARG|GK|38|100|2026|right|191||26,0,0|68,65,67,64,65,62,63,40|66|0|1.7|2
Buba Sangaré|2007-08-06|19|ESP|RB|38|4500|2030|right|183||12,0,0|73,50,71,72,73,64,66,74|80|0|-9.4|-2
Roy Revivo|2003-05-22|23|ISR|LB|38|4500|2026|left|185||14,2,2|77,59,73,72,75,71,68,74|76|0|-4.5|0
Bambo Diaby|1997-12-17|29|ESP|CB|38|300|2026|right|188||6,0,0|50,36,55,48,63,67,67,56|62|0|3|3
Federico Redondo|2003-01-18|23|ARG|DM|38|2500|2029|right|188||15,1,0|55,58,73,70,69,75,78,75|73|0|-3.9|-1
Pedro Bigas|1990-05-15|36|ESP|CB|38|300|2026|left|181||29,1,3|55,35,70,59,74,68,71,55|70|0|-0.7|-1
Yago Santiago|2003-04-15|23|ESP|LW|38|1000|2026|right|180||13,0,0|69,60,65,73,33,51,52,66|69|0|-3.7|0
Marc Aguado|2000-02-22|26|ESP|DM|38|3500|2026|left|182||39,1,3|63,60,73,70,72,73,76,80|73|0|-0|0
Ezequiel Ponce|1997-03-29|29|ARG|ST|38|4000|2026|right|181|||80,72,62,74,31,72,75,71|73|0|-0.1|0
Facundo Buonanotte|2004-12-23|22|ARG|AM|38|12000|2027|left|174|4|12,1,2|79,79,82,78,45,63,61,73|84|0|-6.6|-4
Germán Valera|2002-03-16|24|ESP|LW|38|6000|2026|left|170||37,4,5|81,69,72,81,35,45,51,77|78|0|-2.9|-3
Gonzalo Villar|1998-03-23|28|ESP|CM|38|1800|2028|right|181||15,1,0|63,64,74,70,65,61,69,74|70|0|0|0
Alejandro Iturbe|2003-09-02|23|ESP|GK|38|1400|2028|right|186|||70,69,74,67,68,72,65,52|73|0|-4.4|-3
Fer Niño|2000-10-24|26|ESP|ST|38|3000|2027|right|191|||75,74,61,62,31,77,78,69|72|0|-0.9|-1
Kevin Lomónaco|2002-01-08|24|ARG|CB|38|8000|2027|right|184|||70,40,70,67,80,73,82,72|79|0|-3.9|-3
Martim Neto|2003-01-14|23|POR|CM|38|4000|2027|right|185||29,3,5|65,68,77,73,67,74,75,79|78|0|-4|-3
Josan|1989-12-03|37|ESP|RW|38|100|2026|right|176||23,0,4|60,56,70,73,34,41,51,51|64|0|1.3|1
Thomas Lemar|1995-11-12|31|FRA|AM|38|1800|2026|left|171|34|28,3,2|69,69,74,77,39,50,52,69|72|0|1.6|1
Grady Diangana|1998-04-19|28|COD|RW|38|2000|2026|left|180||21,1,0|73,65,63,78,35,49,54,69|70|0|-0.1|0
Tete Morente|1996-12-04|30|ESP|LW|38|1800|2027|right|184||31,1,2|73,68,65,76,39,58,68,68|71|0|1.4|1
Lucas Cepeda|2002-10-31|24|CHI|LW|38|2500|2029|left|177||10,1,0|74,67,66,76,38,45,60,72|73|0|-2.2|0
Rubén Sánchez|2001-02-04|25|ESP|RB|38|1800|2026|right|185||22,0,1|70,54,69,65,69,68,71,77|69|0|0.6|1
Víctor Chust|2000-03-05|26|ESP|CB|38|3500|2028|both|184||33,1,0|64,39,63,62,79,71,74,66|73|0|-0.7|0
Abiel Osorio|2002-06-13|24|ARG|ST|38|1500|2027|right|182|||75,71,60,68,28,62,64,67|71|0|-2.2|-1
Matía Barzić|2004-01-01|22|CRO|CB|38|900|2028||0|||51,31,60,53,68,72,75,66|71|1|-6.6|1
Ali Houary|2005-10-13|21|MAR|CM|38|900|2029||0|||66,59,67,72,60,54,65,69|73|1|-8|-1
Adam Boayar|2005-10-13|21|MAR|AM|38|800|2026|right|180||11,3,1|65,64,64,71,38,51,57,64|71|0|-7.9|-1
Javi Morcillo|2006-03-15|20|ESP|CM|38|900|2027|right|183||5,0,0|60,58,66,69,63,56,66,70|71|1|-9.3|2
Ángel Fortuño|2001-10-05|25|ESP|GK|39|300|2029|right|183||3,0,0|67,65,64,56,57,60,58,39|63|0|2|2
Andoni Gorosabel|1996-08-04|30|ESP|RB|39|3000|2027|right|174|33|34,0,2|75,57,72,79,75,61,64,73|74|0|0.9|0
Urko González de Zárate|2001-03-20|25|ESP|DM|39|12000|2029|right|189||38,0,1|66,68,76,72,80,79,87,83|78|0|-1.6|-1
Clemens Riedel|2003-07-19|23|GER|CB|39|4000|2028|right|186||22,0,2|66,40,68,61,78,73,74,69|78|0|-4.7|-4
Leandro Cabrera|1991-06-17|35|URU|CB|39|900|2026|left|190||37,3,0|55,43,70,59,81,73,76,60|74|0|-1.8|-1
Javi Puado|1998-05-25|28|ESP|LW|39|7500|2029|right|177||10,2,0|82,75,74,76,41,53,64,73|76|0|-1.7|-2
Edu Expósito|1996-08-01|30|ESP|CM|39|5000|2026|right|178||38,1,6|72,66,81,76,71,57,75,80|76|0|0.5|0
Roberto Fernández|2002-07-03|24|ESP|ST|39|10000|2030|right|186||40,7,4|81,77,67,77,37,79,82,74|81|0|-2.9|-4
Pol Lozano|1999-10-06|27|ESP|CM|39|6000|2026|right|176||33,2,1|72,67,77,81,69,58,71,82|75|0|-0.9|-1
Pere Milla|1992-09-23|34|ESP|LW|39|1000|2026|left|180||33,7,1|68,76,75,76,44,56,66,63|73|0|-0.1|0
Marko Dmitrović|1992-01-24|34|SRB|GK|39|700|2027|left|189||37,0,0|72,74,78,69,75,72,69,49|74|0|5|5
Unai Nuñez|1997-01-30|29|ESP|CB|39|3500|2028|right|186|36|31,0,1|65,43,65,60,76,73,79,70|73|0|0.4|1
Bryan Zaragoza|2001-09-09|25|ESP|LW|39|8000|2028|right|164|110|32,2,5|86,68,75,79,39,40,56,74|76|0|-1.2|-1
Vanja Drkušić|1999-10-30|27|SVN|CB|39|5000|2028|right|186||33,0,0|64,42,74,65,78,72,79,70|75|0|-1.2|-1
Jofre Carreras|2001-06-17|25|ESP|RW|39|3000|2028|right|175||27,1,0|77,67,66,77,35,46,57,69|72|0|-0.1|0
Marcos Fernández|2003-05-17|23|ESP|ST|39|800|2029|right|176|||72,69,61,68,24,57,55,61|71|0|-4.2|-1
Kike García|1989-11-25|37|ESP|ST|39|700|2026|right|186||39,10,1|66,77,64,78,32,69,72,60|73|0|-0.3|-1
Gabriel Moscardo|2005-09-28|21|BRA|DM|39|7000|2026|right|185|141|36,1,0|63,60,74,76,78,75,83,74|82|0|-7|-4
Roger Hinojo|2005-02-21|21|ESP|LB|39|1800|2029|left|180||1,0,0|69,54,68,68,73,65,66,68|76|1|-8|-2
Álex Calatrava|2000-06-22|26|ESP|RW|39|200|2028|left|175|||64,59,58,60,31,37,46,60|60|0|2.4|2
Omar El Hilali|2003-09-12|23|MAR|RB|39|15000|2026|right|183||37,0,3|85,61,75,80,80,69,78,84|82|0|-5.2|-2
Tyrhys Dolan|2001-12-28|24|ENG|RW|39|10000|2027|right|170||38,2,6|86,68,77,80,40,48,56,76|80|0|-2.6|-2
Rafel Bauzà|2005-01-30|21|ESP|CM|39|1800|2027|right|183|||65,63,74,71,60,65,68,72|77|1|-7.9|-3
Javi Hernández|2004-01-30|22|ESP|AM|39|1800|2027|left|175||2,0,0|70,69,71,70,35,50,55,73|73|1|-6.2|1
Jiří Letáček|1999-01-09|27|CZE|GK|40|2000|2027|right|196||3,0,0|72,70,71,69,80,72,65,53|72|0|-0.5|0
Dakonam Djené|1991-12-31|34|TOG|CB|40|1400|2026|right|178||34,0,0|63,41,73,69,82,67,72,64|75|0|-1|-1
Davinchi|2007-10-16|19|ESP|LB|40|1000|2027|left|182||14,0,0|68,48,66,59,66,58,55,71|73|0|-9.6|1
Saba Sazonov|2002-02-01|24|GEO|CB|40|800|2027|right|194|||54,36,64,53,65,73,75,64|68|0|-1.9|1
Abdel Abqar|1999-03-10|27|MAR|CB|40|3500|2027|right|188||24,0,2|66,37,66,62,74,78,77,68|73|0|-0.8|-1
Mario Martín|2004-03-05|22|ESP|DM|40|10000|2029|right|177||37,4,2|66,64,79,78,79,68,78,84|84|0|-6.1|-6
Juanmi|1993-05-20|33|ESP|LW|40|1000|2026|right|172||11,5,2|75,68,72,76,41,45,55,67|72|0|0.4|0
Nemanja Gudelj|1991-11-16|35|SRB|DM|40|2000|2028|right|187||37,2,0|52,61,82,69,77,83,88,75|77|0|-1.8|-2
Borja Mayoral|1997-04-05|29|ESP|ST|40|6000|2026|right|182||19,6,1|76,76,70,75,34,74,76,74|75|0|-0.2|0
Martín Satriano|2001-02-20|25|URU|ST|40|10000|2029|right|187||35,9,2|78,80,70,79,33,77,77,76|78|0|-2.1|-2
Ramon Terrats|2000-10-18|26|ESP|CM|40|3000|2028|left|181||31,1,2|67,61,77,73,67,61,73,77|72|0|-0.2|0
David Soria|1993-04-04|33|ESP|GK|40|2800|2029|right|192||38,0,0|79,76,85,68,82,79,79,53|79|0|1.6|2
Dani Carvajal|1992-01-11|34|ESP|RB|40|4000|2028|right|173||24,0,1|74,62,82,82,84,62,71,79|79|0|1.9|2
Sebastián Boselli|2003-12-04|23|URU|CB|40|1500|2029|right|183||11,0,0|64,41,59,58,74,65,73,62|72|0|-4.3|-2
Francho Serrano|2001-10-17|25|ESP|CM|40|1260|2026||0|||66,61,72,70,60,56,68,72|68|1|0.3|0
Kiko Femenía|1991-02-02|35|ESP|RB|40|700|2026|right|174||29,1,1|71,58,76,75,73,55,65,73|72|0|-0.5|0
Christantus Uche|2003-05-19|23|NGA|ST|40|12000|2027|both|190||21,1,2|81,76,69,79,37,82,85,74|83|0|-4.8|-5
Enes Ünal|1997-05-10|29|TUR|ST|40|7000|2027|right|187||24,1,0|77,77,64,75,33,77,79,69|76|0|-0.1|0
Iván Azón|2002-12-24|24|ESP|ST|40|3000|2028|right|182|67|2,0,0|77,74,65,68,32,68,73,68|75|0|-2.9|-3
Andrés García|2003-02-07|23|ESP|RB|40|6000|2028|right|185|1|8,0,0|75,54,69,75,77,70,78,81|77|0|-4.7|-2
Johan Mojica|1992-08-21|34|COL|LB|40|1500|2026|left|184||37,0,4|75,59,81,73,75,72,77,75|75|0|-1.3|-1
Orel Mangala|1998-03-18|28|BEL|DM|40|9000|2027|right|178|136|12,0,0|70,68,78,73,79,70,77,81|77|0|-2|-2
Zaid Romero|1999-12-15|27|ARG|CB|40|2500|2029|left|192||21,1,0|62,34,64,62,74,71,79,71|72|0|-0.6|-1
Jean Ives Valou|2005-12-22|21|CIV|CB|40|300|2026|left|188|51||54,31,51,47,65,65,61,57|66|0|-6.5|1
Pablo Campos|2002-04-28|24|ESP|GK|41|1500|2026|right|188||5,0,0|72,73,73,66,65,68,68,51|75|0|-2.3|-3
Aïssa Mandi|1991-10-22|35|ALG|CB|41|1000|2028|right|184||48,1,0|56,40,70,66,81,76,75,63|75|0|-2.3|-2
Adrián Dela|1999-02-26|27|ESP|CB|41|4000|2026|right|179||35,3,1|72,40,68,69,78,72,73,74|74|0|-1.4|-1
Hugo Sotelo|2003-12-19|23|ESP|CM|41|5000|2027|right|180|36|30,0,2|65,61,81,80,68,64,71,74|75|0|-4|0
Dani Requena|2004-02-12|22|ESP|CM|41|400|2029|right|186|51||57,57,66,63,62,56,61,65|67|0|-6.1|1
Roger Brugué|1996-11-04|30|ESP|LW|41|2000|2027|left|174||20,1,2|79,61,66,78,37,40,55,72|71|0|1|2
Jon Ander Olasagasti|2000-08-16|26|ESP|CM|41|2500|2027|left|176||36,1,5|66,64,73,76,69,56,67,74|71|0|0.4|0
Iván Romero|2001-04-10|25|ESP|ST|41|8000|2027|right|173||34,7,2|82,76,69,85,34,69,67,73|76|0|-1.1|-1
Petar Ratkov|2003-08-18|23|SRB|ST|41|9000|2029|right|193|73|17,0,0|74,79,72,75,34,83,78,67|81|0|-5|-5
Yanis Musuayi|2007-06-26|19|BEL|ST|41|500|2028||0|||65,64,52,61,21,59,55,57|70|1|-7.8|0
Mathew Ryan|1992-04-08|34|AUS|GK|41|1800|2029|right|184||36,0,0|79,79,80,71,78,75,74,60|78|0|-1.9|-2
Jorge Cabello|2004-04-25|22|ESP|CB|41|900|2027|left|183||7,0,0|57,39,62,55,72,64,69,62|73|1|-6.7|-3
Axel Tape|2007-08-10|19|FRA|CB|41|8000|2029|right|180|107|8,0,0|69,47,69,61,84,65,67,71|85|0|-9.4|-5
Víctor García|1997-09-16|29|ESP|RW|41|1500|2026|right|180||23,2,2|75,61,63,74,38,54,54,67|69|0|1.7|2
Enzo Bardeli|2001-04-11|25|FRA|CM|41|900|2028||0|||64,57,72,66,59,54,68,73|67|1|0.4|0
Oriol Rey|1998-02-25|28|ESP|DM|41|1800|2026|left|177||22,0,1|60,55,67,73,73,66,71,71|70|0|0.4|0
Karl Etta Eyong|2003-10-14|23|CMR|ST|41|15000|2028|right|181||38,8,4|85,80,74,77,39,74,80,79|81|0|-4.5|0
Jeremy Toljan|1994-08-08|32|GER|RB|41|2000|2026|right|182||39,1,4|75,59,76,75,75,66,74,73|74|0|0.1|0
Manu Sánchez|2000-08-24|26|ESP|LB|41|6000|2027|left|171|36|33,1,2|79,58,71,81,76,60,67,81|76|0|-1.5|-2
Thiago Fernández|2004-04-03|22|ARG|LW|41|4500|2030|right|175|51|16,0,4|80,61,82,76,41,43,56,71|78|0|-6.1|-2
Paco Cortés|2007-08-11|19|ESP|LW|41|1500|2027|right|178||15,1,0|71,59,65,72,31,44,50,61|75|0|-10.1|1
Nacho Pérez|2008-08-29|18|ESP|RB|41|300|2027|right|176||5,0,0|68,43,52,61,55,48,48,62|67|0|-6.4|4
Álex Primo|2004-07-10|22|ESP|GK|41|100|2027|right|187|||63,58,60,52,48,59,57,41|64|0|-3.7|-1
Marc Santos|2010-11-01|16|ESP|CB|41|500|2028||0|||45,30,57,45,64,61,47,50|72|1|-7.1|2
Alfonso Herrero|1994-04-21|32|ESP|GK|42|900|2028||0|||74,74,72,65,69,72,65,50|72|1|0.2|0
Jens Cajuste|1999-08-10|27|SWE|DM|42|8000|2027|right|188|77||63,63,76,73,78,75,84,79|76|0|-2.2|-2
Carlos Puga|2000-11-26|26|ESP|CB|42|900|2028||0|||53,34,58,53,71,69,69,66|67|1|0.2|0
Einar Galilea|1994-05-22|32|ESP|CB|42|400|2027|left|185|||55,35,62,58,71,65,68,59|67|0|1.1|1
Álex Pastor|1999-10-01|27|ESP|CB|42|300|2027|right|185|||55,29,52,48,66,63,63,60|62|0|1.5|1
Ramón|2001-04-19|25|ESP|CM|42|900|2029||0|||61,60,72,69,58,55,59,72|67|1|0.5|0
Haitam|2002-06-01|24|MAR|CM|42|900|2027||0|||58,61,72,70,60,55,64,68|68|1|-1.9|0
Carlos Dotor|2001-03-15|25|ESP|CM|42|2000|2028|right|180|36||60,61,75,72,66,58,70,73|70|0|-0.2|0
Chupete|2004-08-24|22|ESP|ST|42|900|2028||0|||66,68,59,68,26,65,68,60|71|1|-6.3|1
David Larrubia|2002-04-20|24|ESP|CM|42|900|2026||0|||60,64,72,64,60,51,64,71|68|1|-1.6|1
Joaquín Muñoz|1999-03-10|27|ESP|RW|42|1000|2028|both|172|||77,62,66,66,31,39,51,64|67|0|0.5|0
José Salinas|2000-09-30|26|ESP|LB|42|2000|2027|left|178|39|13,0,0|72,53,69,74,70,62,65,73|70|0|-0.2|0
Carlos López|2004-11-13|22|ESP|GK|42|900|2029||0|||71,67,69,65,68,68,70,48|72|1|-6.7|-1
Rafa|2003-07-10|23|ESP|CM|42|900|2027||0|||60,60,73,68,58,54,65,69|70|1|-4|1
Ángel Recio|2003-01-05|23|ESP|CB|42|900|2029||0|||57,36,60,55,71,64,71,66|71|1|-4.4|-2
Diego Murillo|2001-03-14|25|ESP|CB|42|900|2027||0|||54,34,59,50,71,67,73,65|67|1|-0|0
Eneko Jauregi|1996-07-13|30|ESP|ST|42|500|2027||184|||68,68,51,65,27,63,66,60|65|0|1.6|2
Pablo Martínez|1998-02-22|28|ESP|CM|42|3000|2029|right|182||29,1,5|65,66,78,71,66,64,72,76|72|0|-0.3|0
Juan Cruz|2000-04-25|26|ESP|LW|42|3000|2028|left|180|55||73,68,71,76,36,52,62,70|72|0|-0.8|-1
Fernando Calero|1995-09-14|31|ESP|CB|42|2000|2027|right|184||29,0,0|57,40,68,61,78,72,76,65|73|0|0.5|1
Adrián Niño|2004-06-19|22|ESP|ST|42|500|2028|right|184|||68,65,57,62,22,65,61,59|68|0|-6.4|-1
Dani Lorenzo|2003-04-05|23|ESP|CM|42|900|2029||0|||61,56,74,68,55,56,62,73|71|1|-4|-1
Izan Merino|2006-04-15|20|ESP|CM|42|900|2028||0|||64,57,70,68,61,50,61,66|73|1|-9.5|1
Julen Lobete|2000-09-18|26|ESP|ST|42|1500|2027|right|177|||73,71,57,72,30,61,64,64|69|0|0.1|0
Juan Berrocal|1999-02-05|27|ESP|CB|42|1500|2029|both|187|||59,37,61,53,73,69,74,65|69|0|-0.4|0
Rafita|2004-11-09|22|ESP|CB|42|900|2028||0|||54,40,56,51,71,68,71,65|72|1|-6.5|-1
Adam Aznou|2006-06-02|20|MAR|LB|42|6000|2028|left|178|8|1,0,1|78,58,73,74,75,65,64,77|81|0|-9.1|-3
Sergio Akieme|1997-12-16|29|ESP|LB|42|7000|2027|left|175|149||85,56,73,77,74,59,68,78|76|0|-0.8|-1
Sergio Herrera|1993-06-05|33|ESP|GK|43|2800|2027|right|192||37,0,0|79,82,80,71,79,79,75,54|79|0|-1.2|-1
Jorge Herrando|2001-02-28|25|ESP|CB|43|3500|2029|left|192||32,0,2|61,39,65,64,76,75,78,66|73|0|-0.7|-1
Lucas Torró|1994-07-19|32|ESP|DM|43|2500|2026|right|190||37,0,2|54,59,74,69,77,77,88,74|75|0|0.4|0
Jon Moncayola|1998-05-13|28|ESP|CM|43|7000|2030|right|182||38,1,4|72,67,81,78,70,64,73,83|76|0|-1.5|-1
Iker Muñoz|2002-09-05|24|ESP|DM|43|2000|2029|right|180||23,0,0|64,57,70,73,72,68,71,71|71|0|-2|1
Raúl García|2000-11-03|26|ESP|ST|43|3000|2030|right|192||40,14,2|68,76,66,65,35,75,76,69|72|0|0.1|0
Aimar Oroz|2001-11-27|25|ESP|AM|43|7500|2028|right|177||31,0,2|78,71,79,79,46,50,62,78|76|0|-1.2|-1
Kike Barja|1997-04-01|29|ESP|RW|43|1500|2027|right|179||31,3,2|75,61,68,72,33,43,58,68|69|0|1.9|2
Aitor Fernández|1991-05-03|35|ESP|GK|43|500|2026|right|182||6,0,0|76,76,74,69,62,69,71,53|73|0|-1.3|-2
Rubén García|1993-07-14|33|ESP|RW|43|1600|2026|left|172||39,2,7|81,65,77,76,39,48,55,72|74|0|0.7|1
Diego Rico|1993-02-23|33|ESP|LB|43|1000|2029|left|183||30,0,0|71,54,71,77,73,68,73,73|72|0|0.6|1
Moi Gómez|1994-06-23|32|ESP|AM|43|1500|2026|right|176||29,1,2|68,68,76,78,37,47,60,66|72|0|0.8|1
Ante Budimir|1991-07-22|35|CRO|ST|43|2800|2026|left|190||42,20,0|67,85,74,79,33,80,84,70|79|0|2.7|3
Raúl Moro|2002-12-05|24|ESP|LW|43|3500|2030|right|169||35,1,4|81,63,68,78,44,44,52,71|74|0|-1.9|0
Valentin Rosier|1996-08-19|30|FRA|RB|43|3000|2027|right|175||32,1,1|76,57,68,73,76,65,65,80|74|0|0.5|0
Romain Del Castillo|1996-03-29|30|FRA|RW|43|7000|2026|left|172||32,9,3|85,77,73,77,44,50,62,80|78|0|-0.6|-1
Jonathan Dubasin|2000-02-02|26|BEL|CM|43|1170|2028||0|||61,62,71,69,61,61,68,74|68|1|0.2|0
Enzo Boyomo|2001-10-07|25|CMR|CB|43|15000|2028|right|184||34,1,2|69,47,72,63,84,77,85,76|80|0|-2.2|-3
Abel Bretones|2000-08-21|26|ESP|LB|43|3500|2028|left|188||30,1,2|70,54,77,70,74,70,74,75|73|0|-0.3|-1
Alejandro Catena|1994-10-28|32|ESP|CB|43|2600|2027|right|194||38,3,2|61,44,69,65,79,82,74,70|76|0|-0.4|-1
Mauro Echegoyen|2005-03-03|21|ESP|CM|43|1170|2027||176||1,0,0|70,59,69,71,58,54,66,75|71|1|-8|2
Iñigo Arguibide|2005-04-19|21|ESP|RB|43|800|2026|right|178||9,0,0|68,45,63,65,65,60,59,75|73|0|-8|-2
Asier Osambela|2004-10-30|22|ESP|CM|43|1000|2028|right|186||20,2,1|58,60,68,72,63,62,67,72|69|0|-5.6|2
Rockson Yeboah|2004-08-02|22|GHA|CB|43|300|2027|right|189|||53,32,55,52,64,65,66,57|68|0|-6.3|-2
Simon Eriksson|2006-04-24|20|SWE|GK|44|1350|2029|right|195|||71,67,68,64,74,69,67,47|78|1|-9.7|-4
Álvaro Mantilla|2000-05-09|26|ESP|CB|44|1350|2028||0|||58,37,62,53,73,67,73,69|69|1|-0.4|-1
Aarón Martín|1997-04-22|29|ESP|LB|44|5000|2026|left|178||35,1,6|77,54,75,75,72,59,73,82|74|0|0.5|1
Manu Hernando|1998-07-19|28|ESP|CB|44|700|2028|right|183|||55,33,55,56,72,61,68,58|66|0|0.7|0
Pablo Ramón|2001-06-30|25|ESP|CB|44|400|2027|right|184|||55,30,55,54,69,62,60,59|63|0|1.2|1
Íñigo Sainz-Maza|1998-06-16|28|ESP|CM|44|1350|2027||0|||67,65,71,68,62,61,61,77|68|1|-0|0
Giorgi Guliashvili|2001-09-05|25|GEO|ST|44|2500|2028|right|175||3,1,0|81,73,66,70,25,60,65,70|71|0|-0.7|0
André Almeida|2000-05-30|26|POR|AM|44|6000|2028|right|176|50|25,0,3|79,70,75,82,40,59,63,69|75|0|-1.2|-1
Juan Carlos Arana|2000-02-08|26|ESP|ST|44|500|2027|right|182|||67,66,55,61,21,60,64,58|64|0|1.5|1
Iñigo Vicente|1998-01-06|28|ESP|LW|44|1800|2028|right|178|||75,62,72,71,37,54,58,70|70|0|-0.3|-1
Andrés Martín|1999-07-11|27|ESP|ST|44|1000|2027|left|178|||74,68,59,67,25,61,64,61|67|0|0.4|0
Asier Villalibre|1997-09-30|29|ESP|ST|44|2500|2027|left|182|||78,71,65,70,34,67,71,66|71|0|0.5|1
Julen Agirrezabala|2000-12-26|26|ESP|GK|44|9000|2026|left|187||19,0,0|79,84,81,71,74,75,74,57|79|0|-2|-2
Maguette Gueye|2002-12-30|23|SEN|CM|44|1350|2028||0|||61,60,72,73,64,55,64,73|74|1|-4.4|-2
Pablo García|2006-06-13|20|ESP|RW|44|8000|2028|left|175||25,2,1|82,68,72,79,36,50,56,75|82|0|-8|-3
Facundo González|2003-06-06|23|URU|CB|44|1350|2028|left|193|||56,39,56,56,73,70,75,66|74|1|-4.8|-4
Jorge Salinas|2007-04-03|19|ESP|CB|44|750|2028||0|||57,32,55,54,68,66,63,59|71|1|-9.5|2
Matteo Prati|2003-12-28|22|ITA|DM|44|5500|2027|right|185|66|36,1,1|63,59,76,73,75,76,77,80|81|0|-5.8|-4
Iker Luque|2005-06-05|21|ESP|RW|44|1350|2027|right|168||1,1,0|78,62,62,70,37,35,52,67|76|1|-8|-2
Sergio Canales|1991-02-16|35|ESP|AM|44|3000|2027|left|175|||72,77,86,80,53,55,66,73|79|0|-3.5|-4
Yassir Zabiri|2005-02-23|21|MAR|ST|44|9000|2028|left|182|142|18,4,0|77,79,67,77,30,74,75,70|81|0|-7.4|-2
Pedro Felipe|2004-05-23|22|BRA|CB|44|1500|2028|right|190||3,0,1|61,37,61,56,70,74,77,66|75|0|-6.9|-2
Iván Martín|1999-02-14|27|ESP|CM|44|5000|2027|left|178||37,0,1|69,63,83,75,68,62,67,76|74|0|-0.6|0
Jeanuël Belocian|2005-02-17|21|FRA|CB|44|12000|2028|left|186|107|25,0,1|70,40,72,62,83,79,78,70|83|0|-7.7|-2
Dani Cárdenas|1997-03-28|29|ESP|GK|45|1800|2026|right|186||8,0,0|72,73,76,66,65,70,67,50|72|0|0.7|0
Andrei Rațiu|1998-06-20|28|ROU|RB|45|18000|2029|right|183||38,0,4|82,57,79,79,82,76,75,86|81|0|-2.5|-3
Marash Kumbulla|2000-02-08|26|ALB|CB|45|3000|2027|right|191|79|10,0,0|63,39,65,62,75,73,79,62|72|0|-1.1|-1
Pedro Díaz|1998-06-05|28|ESP|CM|45|3000|2027|right|180||36,1,1|66,67,75,75,64,63,71,77|72|0|0.2|0
Luiz Felipe|1997-03-22|29|ITA|CB|45|2000|2026|right|187||11,0,0|67,34,65,56,73,74,71,64|71|0|0.4|0
Pathé Ciss|1994-03-16|32|SEN|CM|45|1800|2026|right|186||39,2,2|66,66,78,75,67,69,73,76|73|0|0.8|1
Isi Palazón|1994-12-27|31|ESP|AM|45|2800|2027|left|169||37,4,4|75,70,76,81,43,47,55,71|75|0|0.7|0
Unai López|1995-10-30|31|ESP|CM|45|2500|2028|right|170||32,0,5|63,60,82,81,67,53,64,74|74|0|1|1
Alemão|1998-04-01|28|BRA|ST|45|4000|2029|right|182||27,4,0|75,77,63,70,31,71,69,73|73|0|-0.5|0
Sergio Camello|2001-02-10|25|ESP|ST|45|3000|2026|right|182||28,7,3|76,74,65,73,26,65,72,64|72|0|-0.4|0
Randy Nteka|1997-12-06|29|ANG|AM|45|1000|2027|left|189||18,3,0|61,67,68,70,37,60,64,62|67|0|2.1|2
Augusto Batalla|1996-04-30|30|ARG|GK|45|6000|2029|right|185||36,0,0|78,80,81,77,80,77,80,58|79|0|-0.2|0
Giorgi Tsitaishvili|2000-11-18|26|GEO|LW|45|3000|2028|left|171||33,3,2|80,67,67,76,39,42,57,63|72|0|-0.1|0
Mujaid Sadick|2000-03-14|26|ESP|CB|45|5000|2027|right|183||48,2,0|70,44,70,64,78,72,81,70|75|0|-1.4|-1
Adrià Pedrosa|1998-05-13|28|ESP|LB|45|2800|2027|left|172|49|31,1,2|79,54,67,68,73,56,65,75|72|0|0.1|0
Álvaro García|1992-10-27|34|ESP|LW|45|1500|2027|both|167||38,9,8|74,71,77,81,43,44,55,67|75|0|-0.9|-1
Jorge de Frutos|1997-02-20|29|ESP|RW|45|12000|2027|right|173||41,11,4|84,80,75,78,39,52,62,73|78|0|-0.5|0
Iván Balliu|1992-01-01|34|ALB|RB|45|1000|2026|right|172||19,0,1|74,57,77,73,74,56,64,72|73|0|-0.6|-1
Fran Pérez|2002-09-09|24|ESP|RW|45|2500|2028|right|176||35,5,1|77,66,66,76,35,46,54,68|73|0|-1.8|0
Pelayo Fernández|2003-04-29|23|ESP|CB|45|1125|2027|right|193||4,0,0|56,38,61,55,69,73,75,63|73|1|-4.5|-2
Óscar Valentín|1994-08-20|32|ESP|CM|45|2000|2026|right|177||38,1,0|67,65,78,79,68,58,67,78|74|0|0.6|0
Florian Lejeune|1991-05-20|35|FRA|CB|45|1800|2027|right|190||41,2,1|60,48,71,64,81,85,79,66|78|0|-2.9|-3
Emil Audero|1997-01-18|29|IDN|GK|45|2800|2027|right|192|67|35,0,0|74,76,75,71,72,74,69,53|74|0|0.8|1
Jozhua Vertrouwd|2004-08-21|22|NED|CB|45|2000|2028|left|187||14,0,0|62,35,62,56,74,75,72,60|76|0|-6.7|-2
Gnangoro Bouare|2004-06-13|22|ESP|CM|45|1125|2028||0|||62,58,74,71,58,54,70,70|74|1|-6.5|-1
Rayane Belaid|2005-02-11|21|ESP|AM|45|600|2028|right|175||2,0,0|66,61,67,66,31,44,50,62|71|0|-8|-2
Álvaro Valles|1997-07-25|29|ESP|GK|46|7000|2029|right|191||33,0,0|79,75,81,73,82,77,74,55|78|0|-0.8|0
Héctor Bellerín|1995-03-19|31|ESP|RB|46|2400|2027|right|178||29,2,3|72,56,80,74,72,66,69,77|73|0|1.4|2
Diego Llorente|1993-08-16|33|ESP|CB|46|2500|2027|right|186||29,2,0|62,42,74,65,79,75,85,68|77|0|-0.2|-1
Natan|2001-02-06|25|BRA|CB|46|25000|2029|left|188||45,0,1|73,49,75,71,86,86,84,77|83|0|-3.2|-3
Marc Bartra|1991-01-15|35|ESP|CB|46|900|2026|right|184||34,1,0|56,39,65,66,82,73,70,60|74|0|-1.1|-1
Facundo Bernal|2003-08-21|23|URU|DM|46|6000|2027|right|187||2,0,0|63,57,75,70,76,80,82,80|79|0|-5.2|-3
Antony|2000-02-24|26|BRA|RW|46|40000|2029|left|172||46,14,10|85,79,81,92,50,54,65,82|84|0|-2.3|-2
Pablo Fornals|1996-02-22|30|ESP|CM|46|8000|2028|right|178||51,9,9|72,68,84,83,72,63,73,82|78|0|1.5|2
Cucho Hernández|1999-04-20|27|COL|ST|46|18000|2029|right|176||41,15,4|87,82,77,81,39,69,77,80|80|0|-2.4|-2
Abde Ezzalzouli|2001-12-17|25|MAR|LW|46|40000|2028|right|177||50,15,14|90,84,85,83,46,61,74,83|85|0|-3.6|-4
Fran García|1999-08-14|27|ESP|LB|46|10000|2029|left|169||26,2,1|82,59,75,83,76,66,67,80|77|0|-1.5|-1
Ángel Ortiz|2004-07-25|22|ESP|RB|46|4000|2028|right|167||23,1,2|80,54,69,81,73,50,65,74|78|0|-6.2|-2
Diego Conde|1998-10-28|28|ESP|GK|46|3000|2028|right|188|51|1,0,0|76,72,78,70,69,68,67,55|74|0|-0.9|-1
Iker Losada|2001-08-01|25|ESP|AM|46|1800|2028|right|175||26,3,2|74,65,69,75,38,47,60,71|70|0|0.3|0
Álvaro Fidalgo|1997-04-09|29|MEX|CM|46|6000|2029|right|175||15,2,0|73,73,77,79,73,60,68,77|75|0|-0.4|0
Valentín Gómez|2003-06-26|23|ARG|CB|46|12000|2029|left|181||41,1,0|69,48,67,70,85,76,84,74|84|0|-5.5|-4
Rodrigo Riquelme|2000-04-02|26|ESP|LW|46|4000|2029|right|174||38,7,1|78,73,66,76,40,43,57,73|73|0|-0|0
Nelson Deossa|2000-02-06|26|COL|CM|46|9000|2029|left|185||33,0,1|74,70,81,79,69,72,75,81|77|0|-1.3|-1
Troy Parrott|2002-02-04|24|IRL|ST|46|25000|2028|right|185||38,28,11|82,86,79,79,36,79,80,78|85|0|-3.9|-5
Marc Roca|1996-11-26|30|ESP|DM|46|4000|2028|left|184||40,1,3|58,57,78,68,77,73,78,77|75|0|0.8|1
Isco|1992-04-21|34|ESP|AM|46|3500|2027|right|176||9,1,1|65,73,87,85,42,56,63,68|79|0|4.2|4
Junior Firpo|1996-08-22|30|DOM|LB|46|3500|2027|left|184||16,0,2|73,57,75,74,75,69,70,80|74|0|0.3|1
Aitor Ruibal|1996-03-22|30|ESP|RW|46|4000|2027|right|176||42,5,4|77,67,77,79,38,49,59,75|75|0|1|1
Dani Ceballos|1996-08-07|30|ESP|CM|46|7000|2027|right|179||25,0,0|73,68,79,82,73,66,73,85|77|0|1.6|2
Thibaut Courtois|1992-05-11|34|BEL|GK|47|15000|2026|left|199||51,0,2|87,82,96,79,91,84,82,64|88|0|1.1|1
Raúl Asencio|2003-02-13|23|ESP|CB|47|20000|2030|right|184||36,2,1|67,46,73,65,88,79,81,75|86|0|-5.2|-5
Éder Militão|1998-01-18|28|BRA|CB|47|20000|2027|right|186||22,2,1|70,49,71,66,86,80,84,75|81|0|3.1|3
Dean Huijsen|2005-04-14|21|ESP|CB|47|60000|2029|both|197||42,2,2|72,48,81,69,86,94,90,81|94|0|-3.5|-6
Jude Bellingham|2003-06-29|23|ENG|AM|47|130000|2028|right|186||46,10,6|87,85,87,96,54,77,93,93|94|0|-0.5|-4
Eduardo Camavinga|2002-11-10|24|FRA|CM|47|50000|2028|left|182||43,2,1|78,77,84,93,72,73,86,94|88|0|-1.9|-5
Vinícius Júnior|2000-07-12|26|BRA|LW|47|140000|2026|right|176||59,26,15|97,84,86,93,49,63,73,91|90|0|-1|-1
Federico Valverde|1998-07-22|28|URU|CM|47|90000|2028|right|182||55,9,13|87,77,93,84,81,80,94,94|88|0|0.3|0
Endrick|2006-07-21|20|BRA|ST|47|40000|2029|left|172||23,6,7|93,84,79,80,43,68,78,79|88|0|-2.2|-2
Kylian Mbappé|1998-12-20|28|FRA|ST|47|180000|2028|right|180||50,47,9|94,95,80,88,43,84,87,83|91|0|0.4|0
Rodrygo|2001-01-09|25|BRA|RW|47|45000|2027|right|174||28,3,6|95,75,76,91,45,55,62,80|85|0|-0.6|-1
Trent Alexander-Arnold|1998-10-07|28|ENG|RB|47|60000|2030|right|180||32,0,7|88,67,94,85,82,78,82,86|85|0|-0.5|0
Andriy Lunin|1999-02-11|27|UKR|GK|47|12000|2029|right|191||12,0,0|79,87,81,71,78,81,80,59|80|0|-2.7|-2
Aurélien Tchouaméni|2000-01-27|26|FRA|DM|47|70000|2027|right|188||54,2,3|69,74,85,84,90,90,94,85|87|0|-1.6|-2
Arda Güler|2005-02-25|21|TUR|AM|47|90000|2028|left|175||57,7,16|88,78,95,93,52,66,60,79|94|0|-3.6|-4
Ibrahima Konaté|1999-05-25|27|FRA|CB|47|45000|2029|right|194||52,2,0|73,48,77,72,89,90,86,78|85|0|-2.4|-2
Marc Cucurella|1998-07-22|28|ESP|LB|47|50000|2031|left|173||55,1,5|92,61,87,89,81,70,74,91|85|0|-1.3|-1
Álvaro Carreras|2003-03-23|23|ESP|LB|47|50000|2030|left|186||40,2,3|87,67,77,83,88,82,87,91|91|0|-3.2|-6
Carlos Espí|2005-07-24|21|ESP|ST|47|20000|2027|right|194||27,13,0|75,85,68,76,35,84,83,74|87|0|-7.2|-5
Bernardo Silva|1994-08-10|32|POR|AM|47|22000|2027|left|173||55,4,5|88,81,87,90,52,62,67,82|85|0|-1.3|-1
Brahim Díaz|1999-08-03|27|MAR|RW|47|35000|2026|both|170||53,7,11|89,78,81,86,47,49,67,79|83|0|-1.9|-2
Antonio Rüdiger|1993-03-03|33|GER|CB|47|6000|2026|right|190||32,1,0|66,41,70,64,82,82,93,70|80|0|3.9|4
Ferland Mendy|1995-06-08|31|FRA|LB|47|4000|2027|left|180||9,0,0|70,56,79,76,78,71,72,82|76|0|4.2|4
Denzel Dumfries|1996-04-18|30|NED|RB|47|25000|2029|right|188||30,5,4|83,65,82,85,83,81,84,88|83|0|-1.3|-1
Yan Diomande|2006-11-14|20|CIV|LW|47|90000|2029|right|180||44,14,11|90,88,82,89,50,62,73,87|96|0|-5|-6
Thiago Pitarch|2007-08-03|19|ESP|CM|47|20000|2026|right|179||16,0,2|77,68,82,86,69,66,73,82|87|0|-8.1|-3
Álex Remiro|1995-03-24|31|ESP|GK|48|9000|2026|right|192||39,0,0|83,80,83,79,82,82,79,56|82|0|1.1|1
Jon Aramburu|2002-07-23|24|VEN|RB|48|15000|2029|right|176||42,1,0|82,61,74,79,82,68,78,86|83|0|-3.7|-6
Aihen Muñoz|1997-08-16|29|ESP|LB|48|2500|2026|left|175||27,1,0|76,52,66,71,74,59,62,75|71|0|0.9|1
Jon Gorrotxategi|2002-02-02|24|ESP|DM|48|25000|2029|right|177||37,1,3|73,67,83,82,83,74,80,86|83|0|-3.1|-3
Igor Zubeldia|1997-03-30|29|ESP|CB|48|6000|2028|right|181||29,1,1|68,44,66,66,82,70,75,73|75|0|-0.2|0
Jon Martín|2006-04-23|20|ESP|CB|48|25000|2030|right|187||32,2,0|78,49,76,64,83,85,85,82|87|0|-8.2|-2
Ander Barrenetxea|2001-12-27|24|ESP|LW|48|18000|2029|right|175||34,4,5|90,77,76,80,46,53,64,77|84|0|-3.5|-6
Beñat Turrientes|2002-01-31|24|ESP|CM|48|10000|2029|right|181||34,3,4|72,70,85,79,66,65,75,80|79|0|-2.8|-1
Orri Óskarsson|2004-08-29|22|ISL|ST|48|20000|2029|right|186||25,10,0|84,85,65,76,34,76,82,75|86|0|-6.4|-4
Mikel Oyarzabal|1997-04-21|29|ESP|ST|48|25000|2027|left|181||43,20,5|84,87,80,75,35,79,76,78|82|0|2.7|3
Gonçalo Guedes|1996-11-29|30|POR|LW|48|6000|2027|right|179||39,9,8|81,75,78,77,40,57,62,78|77|0|0.1|0
Job Ochieng|2003-01-17|23|KEN|RW|48|4500|2027|right|185||3,0,0|77,73,69,76,35,58,63,73|78|1|-4.8|-3
Unai Marrero|2001-10-09|25|ESP|GK|48|1000|2029|right|189||7,0,0|70,71,71,60,67,68,61,54|69|0|0.3|0
Takefusa Kubo|2001-06-04|25|JPN|RW|48|20000|2028|left|173||28,2,5|86,81,82,79,49,56,62,79|81|0|1.2|1
Pablo Marín|2003-07-03|23|ESP|AM|48|7000|2028|right|178||40,1,1|81,69,77,81,41,57,59,74|77|0|-4|0
Jon Pacheco|2001-01-08|25|ESP|CB|48|5000|2029|left|184||25,0,0|69,36,64,68,79,73,79,67|75|0|-1.5|-2
Sergio Gómez|2000-09-04|26|ESP|LB|48|15000|2029|left|173||43,0,6|85,56,79,79,81,61,71,84|80|0|-2.5|-3
Carlos Soler|1997-01-02|29|ESP|CM|48|7000|2028|right|180||40,4,3|75,68,80,78,73,67,74,78|76|0|-0.3|0
Mamadou Sarr|2005-08-29|21|SEN|CB|48|22000|2032|right|194|5|26,0,0|69,46,71,68,82,90,87,78|86|0|-7.6|-5
Álvaro Odriozola|1995-12-14|31|ESP|RB|48|800|2028|right|175||10,1,0|70,57,65,66,74,58,61,67|68|0|2.2|3
Yangel Herrera|1998-01-07|28|VEN|CM|48|6000|2029|right|184||16,0,1|66,67,80,74,70,69,74,81|75|0|-1.1|-1
Héctor Fort|2006-08-02|20|ESP|RB|48|12000|2028|right|185||17,3,2|79,57,72,77,80,72,73,79|84|0|-8|-4
Arsen Zakharyan|2003-05-26|23|RUS|AM|48|9000|2028|right|183||21,1,0|78,74,75,82,44,63,70,77|81|0|-4.5|-3
Luka Sučić|2002-09-08|24|CRO|CM|48|10000|2028|left|185||29,4,3|72,73,85,78,65,68,77,81|79|0|-3.2|-2
Odysseas Vlachodimos|1994-04-26|32|GRE|GK|49|3000|2026|right|191|16|34,0,0|79,82,76,74,77,78,71,60|78|0|-0.5|0
Juan Iglesias|1998-07-03|28|ESP|RB|49|5000|2029|right|187||38,1,3|75,53,72,72,80,75,69,75|75|0|-1.1|-1
Julio Díaz|2005-01-10|21|ESP|LB|49|1800|2027|left|174||4,0,1|75,51,70,66,69,58,60,71|76|1|-7.8|-3
Kike Salas|2002-04-23|24|ESP|CB|49|14000|2028|left|188||28,3,0|72,49,66,66,86,80,78,70|81|0|-4|-4
Andrés Castrín|2003-05-26|23|ESP|CB|49|6000|2026|right|188||21,1,0|60,41,67,62,79,77,82,70|79|0|-4.9|-2
Lucien Agoumé|2002-02-09|24|FRA|DM|49|15000|2027|right|185||36,1,4|68,65,79,75,83,77,85,81|81|0|-3.7|-2
Alfon González|1999-05-04|27|ESP|LW|49|3000|2027||172||23,3,0|79,69,61,77,39,44,54,71|72|0|-0.2|0
Giorgi Kochorashvili|1999-06-29|27|GEO|CM|49|4000|2029|right|178||23,0,2|70,68,79,74,67,57,71,75|73|0|-0.7|0
Robbie Ure|2004-02-26|22|SCO|ST|49|2200|2028|right|189|||66,73,61,73,28,72,73,71|77|0|-6.7|-2
Peque Fernández|2002-10-04|24|ESP|AM|49|3000|2027|right|172||28,3,2|75,69,74,75,41,51,59,68|73|0|-2.1|0
Rubén Vargas|1998-08-05|28|SUI|LW|49|12000|2028|right|179||28,5,7|82,77,76,81,39,56,60,77|79|0|-2.1|-3
Arouna Sangante|2002-04-12|24|SEN|CB|49|8000|2030|right|189||28,1,1|70,48,70,65,80,77,80,68|80|0|-3.3|-3
Fran González|2005-06-24|21|ESP|GK|49|3000|2027|right|199|||74,72,75,71,79,66,68,58|79|0|-8.4|-5
Manu Bueno|2004-07-27|22|ESP|CM|49|1500|2026|left|178||10,0,2|65,68,70,74,66,53,62,69|73|0|-6|-1
Fábio Cardoso|1994-04-19|32|POR|CB|49|1500|2027|right|187||5,0,0|61,40,70,62,75,74,76,62|73|0|0.2|0
Isaac Romero|2000-05-18|26|ESP|ST|49|5000|2027|left|183||31,5,2|77,75,67,74,30,75,73,69|74|0|-0.7|0
Gabriel Suazo|1997-08-09|29|CHI|LB|49|6000|2027|left|178||30,0,2|77,54,71,73,80,66,70,78|75|0|-0.2|0
Jon Guridi|1995-02-28|31|ESP|CM|49|1800|2027|left|179||33,0,0|65,63,77,76,67,61,66,75|72|0|1.8|2
Lucas Stassin|2004-11-29|22|BEL|ST|49|15000|2027|right|183|147||81,82,66,78,38,76,82,73|86|0|-6.9|-7
Félix Correia|2001-01-22|25|POR|LW|49|10000|2028|right|178|134|46,5,6|85,71,73,83,42,56,62,75|78|0|-2.1|-2
Chidera Ejuke|1998-01-02|28|NGA|LW|49|4000|2026|right|176||31,1,1|75,70,71,78,38,48,64,71|73|0|-0.5|0
José Ángel Carmona|2002-01-29|24|ESP|RB|49|12000|2027|right|184||38,1,3|80,55,76,82,79,77,76,78|79|0|-3|-2
Marcão|1996-06-05|30|BRA|CB|49|2500|2027|left|185||13,1,0|62,43,62,54,79,71,76,67|73|0|0.4|0
Youssouf Fofana|1999-01-10|27|FRA|DM|49|23000|2027|right|185|75|36,2,4|68,70,83,72,82,83,88,84|81|0|-2.3|-2
Miguel Sierra|2004-07-14|22|ESP|RW|49|300|2028|left|181||5,0,0|67,55,59,65,32,41,51,58|65|0|-5.6|2
Rafa Romero|2003-08-07|23|ESP|GK|49|50|2026|left|190|||58,57,53,45,58,56,50,40|59|0|-0.7|3
Stole Dimitrievski|1993-12-25|33|MKD|GK|50|2000|2027|right|188||24,0,0|77,82,77,74,73,76,71,55|77|0|-0.2|0
Guido Rodríguez|1994-04-12|32|ARG|DM|50|4000|2027|right|185||25,4,0|55,64,79,77,76,78,85,78|77|0|-0.1|0
José Copete|1999-10-10|27|ESP|CB|50|5000|2028|left|190||24,0,0|65,41,61,58,79,80,75,67|75|0|-1.2|-2
Mouctar Diakhaby|1996-12-19|30|GUI|CB|50|1500|2026|right|192||9,1,0|56,38,63,60,73,75,77,69|71|0|0.5|0
César Tárrega|2002-02-26|24|ESP|CB|50|9000|2029|right|194||35,0,0|67,40,64,60,78,85,87,67|79|0|-3.1|-2
Umar Sadiq|1997-02-02|29|NGA|ST|50|4000|2027|right|191||29,7,5|73,74,71,68,33,75,80,72|73|0|0.7|1
Arnaut Danjuma|1997-01-31|29|NED|LW|50|3000|2027|right|178||34,4,3|77,69,66,76,36,49,61,66|72|0|1.1|1
Javi Guerra|2003-05-13|23|ESP|CM|50|25000|2028|right|187||40,4,6|75,77,87,83,76,76,87,79|83|0|-4.5|0
Hugo Duro|1999-11-10|27|ESP|ST|50|12000|2027|left|177||41,11,1|81,81,68,79,32,74,74,75|78|0|-1.6|-1
Luis Rioja|1993-10-16|33|ESP|RW|50|1800|2026|left|176||42,4,6|75,74,74,80,38,50,62,71|75|0|0|0
Justin de Haas|2000-02-01|26|NED|CB|50|7000|2029|left|194||31,5,0|63,43,70,63,76,80,87,72|76|0|-1.2|-1
Cristian Rivero|1998-03-21|28|ESP|GK|50|100|2026|right|188|||65,56,58,51,53,60,56,40|59|0|3|3
José Gayà|1995-05-25|31|ESP|LB|50|4000|2026|left|172||32,1,2|74,51,78,76,79,61,69,77|76|0|0.8|0
Aliou Dieng|1997-10-16|29|MLI|DM|50|1800|2028|right|184||4,0,0|59,57,68,68,73,68,74,70|70|1|0.9|1
Diego López|2002-05-13|24|ESP|RW|50|9000|2028|right|172||39,5,2|81,71,73,83,38,49,60,77|79|0|-2.9|-2
Pepelu|1998-08-11|28|ESP|DM|50|8000|2027|right|186||33,2,1|67,64,79,74,74,78,82,82|77|0|-1.3|-2
Dani Raba|1995-10-29|31|ESP|AM|50|1200|2026|left|185||16,2,1|66,74,69,73,40,59,64,68|70|0|1.6|2
Dimitri Foulquier|1993-03-23|33|GLP|RB|50|900|2026|right|183||19,0,0|64,52,72,75,77,71,74,69|72|0|0.9|1
Jesús Vázquez|2003-01-02|23|ESP|LB|50|4000|2027|left|182||29,1,0|73,52,70,75,75,68,72,77|75|0|-4|-1
Arnau Martínez|2003-04-25|23|ESP|RB|50|10000|2026|right|182||36,2,3|79,58,75,76,80,69,74,81|80|0|-4.5|-2
Filip Ugrinić|1999-01-05|27|SUI|CM|50|6000|2028|right|184||30,0,3|70,66,81,76,67,68,75,80|75|0|-1|-1
Pablo Maffeo|1997-07-12|29|ARG|RB|50|3000|2028|right|172|201|32,1,2|78,56,66,78,71,57,58,78|72|0|1|1
Kayne van Oevelen|2003-08-07|23|NED|GK|50|2000|2027|right|199||33,0,0|77,69,72,67,76,71,69,55|74|0|-4.4|-2
Ryūnosuke Satō|2006-10-16|20|JPN|LW|50|2000|2027|right|171|||78,63,64,72,35,37,48,68|75|0|-9.4|1
Sergi Canós|1997-02-02|29|ESP|LW|50|2500|2027|right|177|||76,68,69,73,34,44,59,72|71|0|0.4|1
Luiz Júnior|2001-01-14|25|BRA|GK|51|12000|2029|left|192||33,0,0|83,82,80,77,81,77,81,56|81|0|-2.5|-3
Logan Costa|2001-04-01|25|CPV|CB|51|15000|2029|right|190||2,0,0|66,49,69,62,84,85,82,72|80|0|-3.3|-4
Alex Freeman|2004-08-09|22|USA|RB|51|3500|2031|right|188||12,1,1|75,51,70,69,74,72,75,75|79|0|-6.2|-3
Alassane Diatta|2005-05-14|21|SEN|CM|51|4050|2029|left|190||2,0,0|64,69,73,74,71,74,76,78|77|1|-7.7|0
Pau Navarro|2005-04-25|21|ESP|CB|51|15000|2029|right|185||27,0,0|71,46,75,67,82,81,80,70|84|0|-7.4|-4
Gerard Moreno|1992-04-07|34|ESP|ST|51|2500|2026|left|180||24,10,0|71,85,73,75,28,72,69,62|77|0|-1.3|-1
Juan Foyth|1998-01-12|28|ARG|CB|51|8000|2028|right|187||18,0,0|66,39,72,61,82,74,79,71|77|0|-2|-2
Georges Mikautadze|2000-10-31|26|GEO|ST|51|30000|2030|right|176||44,16,6|89,86,77,82,39,75,79,77|83|0|-2.8|-2
Alberto Moleiro|2003-09-30|23|ESP|LW|51|50000|2029|right|171||45,10,6|92,82,80,89,50,55,68,84|89|0|-3.6|-3
Ilias Akhomach|2004-04-16|22|MAR|RW|51|12000|2027|left|175||29,1,3|80,74,76,83,46,53,64,78|82|0|-6|-2
Renato Veiga|2003-07-29|23|POR|CB|51|25000|2031|left|188||45,1,0|77,46,74,70,86,81,86,78|88|0|-5.2|-7
Rubén Gómez|2002-01-24|24|ESP|GK|51|4050|2026|right|185|||79,75,74,71,74,76,76,56|77|1|-3.4|-3
Santi Comesaña|1996-10-05|30|ESP|CM|51|8000|2027|both|188||44,5,6|68,73,80,82,70,76,87,86|78|0|-0.3|0
Santiago Mouriño|2002-02-13|24|URU|RB|51|20000|2029|right|186||34,1,2|81,63,83,81,83,76,77,82|85|0|-4.2|-7
Carlos Maciá|2008-09-01|18|ESP|CM|51|3000|2028|right|190||6,0,0|58,61,74,71,61,63,72,71|79|0|-10.5|-1
Tajon Buchanan|1999-02-08|27|CAN|RW|51|12000|2029|right|183||46,7,1|77,79,73,83,45,62,72,78|78|0|-1.6|-1
Pape Gueye|1999-01-24|27|SEN|CM|51|40000|2027|left|189||48,9,3|78,78,88,83,77,73,91,91|84|0|-3.2|-3
Nicolas Pépé|1995-05-29|31|CIV|RW|51|6000|2027|left|183||49,10,11|80,71,80,82,42,57,66,78|78|0|0.2|0
Carlos Romero|2001-10-29|25|ESP|LB|51|25000|2030|left|174||36,6,3|86,64,79,84,84,69,78,83|82|0|-2.8|-2
Tani Oluwaseyi|2000-05-15|26|CAN|ST|51|7000|2029|left|187||40,7,2|80,76,68,74,37,76,76,67|76|0|-0.7|-1
Ayoze Pérez|1993-07-29|33|ESP|ST|51|5000|2027|right|178||33,7,5|82,82,73,80,32,73,76,69|79|0|-0.5|0
Sergi Cardona|1999-07-08|27|ESP|LB|51|9000|2026|both|186||42,1,4|81,56,74,72,78,73,78,81|77|0|-1.2|-1
Nathan Saliba|2004-02-07|22|CAN|CM|51|7500|2028|right|174||41,5,3|77,72,78,81,68,57,67,84|81|0|-5.8|-3
Péter Gulácsi|1990-05-06|36|HUN|GK|51|1000|2026|right|193||23,0,0|74,76,81,72,78,73,77,57|76|0|3.6|4
Sergi Puig|1998-11-19|28|ESP|GK|52|810|2026||0|||73,66,70,60,63,64,62,48|68|1|0.5|0
Abdul Mumin|1998-06-06|28|GHA|CB|52|3000|2026|right|188||3,0,0|58,38,66,61,75,75,79,63|72|0|-1.3|-1
Mateu Morey|2000-03-02|26|ESP|RB|52|1400|2026|right|173||21,1,0|75,51,67,66,69,51,58,73|69|0|0.6|0
Javier Boñar|2005-06-03|21|ESP|RB|52|500|2027|right|180||4,1,0|68,41,58,65,64,57,61,67|69|0|-7.8|2
David López|1989-10-09|37|ESP|CB|52|600|2027|right|185||6,0,0|48,38,66,61,79,74,75,55|73|0|-1.9|-2
Donny van de Beek|1997-04-18|29|NED|CM|52|1800|2027|right|184||2,0,0|66,63,72,70,65,58,71,77|70|0|0.8|1
Cristhian Stuani|1986-10-12|40|URU|ST|52|700|2027|right|184||22,6,0|60,78,71,76,29,74,70,58|73|0|-0.2|-1
Fran Beltrán|1999-02-03|27|ESP|CM|52|4000|2029|right|165||32,1,0|76,62,76,80,74,46,61,74|73|0|-0.5|0
Abel Ruiz|2000-01-28|26|ESP|ST|52|2000|2028|right|182||11,0,1|70,73,62,68,28,66,73,65|70|0|-0|0
Portu|1992-05-21|34|ESP|RW|52|1200|2026|right|167||11,0,1|74,68,73,82,44,41,55,66|74|0|-1.5|-2
Àlex Moreno|1993-06-08|33|ESP|LB|52|3000|2026|left|179||31,0,3|74,55,81,76,80,67,68,79|77|0|-0.3|0
Paulo Gazzaniga|1992-01-02|34|ARG|GK|52|1800|2026|right|195||36,0,0|79,73,79,78,84,77,76,61|78|0|-2|-2
Iván Morante|2001-01-15|25|ESP|CM|52|810|2028||0|||58,60,70,69,59,48,66,70|66|1|0.9|1
Oleksandr Pyshchur|2005-01-24|21|UKR|ST|52|810|2027||0|||68,67,56,66,28,59,71,59|70|1|-8.1|2
Alejandro Francés|2002-08-01|24|ESP|CB|52|3000|2028|right|182||25,0,2|69,43,71,64,76,70,71,71|75|0|-2.8|-2
Bryan Gil|2001-02-11|25|ESP|LW|52|8000|2029|left|175||30,0,3|85,73,75,76,45,52,57,74|76|0|-1.3|-1
Vladyslav Vanat|2002-01-04|24|UKR|ST|52|15000|2029|left|182||36,13,4|79,85,71,80,36,68,76,73|80|0|-3.4|-2
Jastin García|2004-01-15|22|POR|LW|52|200|2028|right|180|||64,55,60,61,29,44,51,63|64|0|-4.8|2
Yáser Asprilla|2003-11-19|23|COL|RW|52|14000|2029|left|176||24,1,1|85,74,77,81,42,56,67,81|82|0|-5.1|-3
Carles Pérez|1998-02-16|28|ESP|RW|52|1800|2026|left|173||22,0,0|78,62,63,74,36,42,58,70|70|0|0.3|0
Izan González|2004-11-05|22|ESP|CM|52|810|2027||0|||63,62,68,70,61,50,63,69|69|1|-6.2|3
Vladyslav Krapyvtsov|2005-06-25|21|UKR|GK|52|300|2028|right|188||3,0,0|65,64,64,59,58,60,62,44|70|0|-7.4|-1
Unai Hernández|2004-12-14|22|ESP|CM|52|2200|2027|right|171|166||66,61,76,70,66,49,64,77|74|0|-6.3|1
Mauro Furtado|2008-07-30|18|POR|CB|52|450|2028||0|||54,25,56,54,63,64,55,55|71|1|-7.6|0
Holmes Junior|2009-08-08|17|ESP|CB|52|450|2028||0|||53,29,53,48,61,66,53,51|69|1|-7.1|4
Arnau Tenas|2001-05-30|25|ESP|GK|53|4000|2028|right|185|51|15,0,0|81,74,75,68,69,77,74,54|75|0|-1.1|-1
Guille Fernández|2008-06-18|18|ESP|CM|53|3000|2026|right|181|||69,57,70,77,66,56,59,71|78|0|-10.7|-1
Toni Lato|1997-11-21|29|ESP|LB|53|1400|2026|left|171||14,0,1|70,51,63,74,70,57,60,73|69|0|1.5|1
David López|2003-02-03|23|ESP|CB|53|1200|2026|right|195||17,0,0|52,37,61,52,69,75,77,63|70|0|-4.1|2
Alberto Moreno|1992-07-05|34|ESP|LB|53|1000|2027|left|171||23,2,2|72,54,76,76,75,58,65,74|73|0|-1.1|-1
Antonio Sánchez|1997-04-22|29|ESP|CM|53|2000|2026|right|179||33,0,0|70,60,73,73,67,59,68,72|70|0|1.7|2
Álex Sala|2001-04-09|25|ESP|CM|53|1000|2027|right|185|74|9,0,1|60,60,74,65,59,60,64,71|67|0|0.9|1
Manu Morlanes|1999-01-12|27|ESP|CM|53|2400|2027|right|178||33,3,0|69,66,71,75,70,57,66,75|71|0|0.4|0
Abdón Prats|1992-12-07|34|ESP|ST|53|800|2027|left|181||18,4,0|72,73,70,74,28,67,71,65|72|0|-0.6|-1
Sergi Darder|1993-12-22|33|ESP|CM|53|3000|2027|right|180||40,1,5|65,67,83,84,71,64,72,78|77|0|-0.4|0
Zito Luvumbo|2002-03-09|24|ANG|RW|53|3000|2026|left|171|66|27,0,2|78,64,65,79,41,44,55,69|73|0|-2|1
Lucas Bergström|2002-09-05|24|FIN|GK|53|1400|2026|right|205||7,0,0|68,73,70,66,77,70,65,50|72|0|-2.2|-2
Daniel Luna|2003-05-07|23|COL|AM|53|600|2027|left|178||2,1,0|63,62,67,67,36,46,57,62|66|0|-3.6|2
John Chetauya|2000-09-25|26|ESP|CB|53|1000|2027|right|182|38|23,1,0|62,37,60,55,74,64,64,61|68|0|0.5|0
Adam Buksa|1996-07-12|30|POL|ST|53|3500|2028|left|191|82|33,5,0|71,75,65,73,34,80,82,71|74|0|0.2|1
Arnau Puigmal|2001-01-10|25|ESP|CM|53|1800|2027|right|173|||69,59,74,73,65,55,62,73|70|0|-0.2|-1
Adrián Fuentes|1996-07-17|30|ESP|ST|53|630|2026||0|||66,68,58,65,24,68,68,62|66|1|1.6|2
Josep Cerdà|2003-02-04|23|ESP|ST|53|630|2028||0|||65,66,58,66,26,64,66,61|67|1|-3.9|2
Pablo Torre|2003-04-03|23|ESP|AM|53|5000|2028|right|173||38,4,5|77,71,76,78,46,56,59,70|77|0|-3.9|-1
Antonio Raíllo|1991-10-08|35|ESP|CB|53|1000|2026|right|187||24,0,1|55,42,73,62,78,78,75,64|74|0|-2|-2
Aboubaka Soumahoro|2005-02-04|21|FRA|CB|53|630|2026|left|187|103|5,0,0|55,35,59,56,68,64,69,62|70|1|-8.5|-1
Antoniu Roca|2002-09-05|24|ESP|RW|53|1800|2027|right|180|39|15,0,0|76,66,68,71,37,42,57,69|73|0|-2|-3
Martin Valjent|1995-12-11|31|SVK|CB|53|3000|2028|right|187||39,0,0|63,43,64,63,82,72,79,69|76|0|-0.3|-1
Iván Cuéllar|1984-05-27|42|ESP|GK|53|100|2026|left|187||1,0,0|69,68,64,63,64,62,63,46|66|0|1.7|2
Jan Salas|2005-08-10|21|ESP|CM|53|500|2027|right|182||3,0,0|57,56,65,68,56,56,60,72|69|0|-7.6|1
Justin Kalumba|2004-12-25|22|FRA|RW|53|800|2028|left|171||7,0,0|74,60,59,70,30,39,44,68|70|0|-6.1|0
Adrián Liso|2005-04-02|21|ESP|LW|53|3000|2028|left|182||31,3,3|73,68,70,76,38,51,59,70|76|0|-7.3|0
Andrés Fernández|1986-12-16|40|ESP|GK|54|600|2028|right|185|||76,74,78,66,68,77,73,55|74|0|-1.4|-1
Jorge Pulido|1991-04-08|35|ESP|CB|54|1200|2027|right|186|||59,40,73,63,79,75,79,63|75|0|-2.9|-3
Álex Muñoz|1994-07-30|32|ESP|LB|54|1000|2027|left|187|||64,43,76,66,74,73,75,71|70|0|0.5|1
Rodrigo Ely|1993-11-03|33|BRA|CB|54|3000|2027|right|188|||62,43,72,63,81,82,78,65|77|0|-1.8|-1
Jon Morcillo|1998-09-15|28|ESP|LW|54|1500|2028|left|183|||73,60,68,73,33,60,59,69|69|0|-0.1|0
Gui Guedes|2002-04-17|24|POR|CM|54|900|2027|right|184|||57,66,69,70,61,58,67,70|68|0|-1.9|0
Thalys|2005-02-22|21|BRA|ST|54|540|2030|left|184|||65,65,56,64,25,62,62,59|69|1|-7.7|2
Nico Melamed|2001-04-11|25|ESP|LW|54|6000|2028|right|173|||77,71,75,80,40,50,53,70|75|0|-1.8|-2
Sergio Arribas|2001-09-30|25|ESP|AM|54|10000|2028|left|174|||83,73,78,82,49,55,61,78|78|0|-2.6|-3
Léo Baptistão|1992-08-26|34|BRA|ST|54|1500|2028|right|183|||72,78,69,77,34,69,76,67|75|0|-2.1|-2
Fernando Martínez|1990-06-10|36|ESP|GK|54|700|2027|right|183|||77,78,75,72,69,69,72,55|75|0|-2.3|-3
Javi Muñoz|1995-02-28|31|ESP|CM|54|1200|2027|right|177||20,2,0|64,70,72,76,59,59,63,79|70|0|1.4|2
Leonardo Lelo|2000-03-30|26|POR|LB|54|6000|2028|left|175|176|43,1,6|76,59,74,77,76,64,71,77|75|0|-0.6|-1
Marcos Luna|2003-04-05|23|ESP|CB|54|540|2026||0|||57,33,58,54,68,64,66,56|68|1|-3.9|1
Brian Cipenga|1998-03-11|28|COD|LW|54|540|2029|right|172||1,0,0|66,61,62,70,33,32,44,56|64|1|1.3|1
Federico Bonini|2001-08-06|25|ITA|LB|54|500|2028|left|185|||65,41,61,61,66,61,62,67|64|0|1.4|1
Mikel Vesga|1993-04-08|33|ESP|DM|54|1200|2026|left|191||33,0,0|55,58,77,71,72,78,83,69|73|0|0.5|0
Álex Sola|1999-06-09|27|ESP|RW|54|2000|2029|right|178||3,1,0|78,66,64,71,35,49,56,71|70|0|-0|0
Chumi|1999-03-02|27|ESP|CB|54|2000|2029|right|183|||61,42,62,63,75,72,70,65|71|0|-1|-1
Daijiro Chirino|2002-01-24|24|CUW|CB|54|400|2026|right|185|||50,31,57,47,70,60,62,60|64|0|-1.3|3
Adrián Embarba|1992-05-07|34|ESP|RW|54|1000|2027|right|173|||76,70,72,75,36,49,58,70|73|0|-1.4|-2
Miguel de la Fuente|1999-09-03|27|ESP|ST|54|2000|2028|right|182|||74,73,62,71,29,65,65,67|70|0|-0.7|0
Stefan Džodić|2005-03-15|21|SRB|CM|54|540|2029|right|190|||53,60,68,62,58,61,69,69|69|1|-7.9|1
Áron Yaakobishvili|2006-03-06|20|HUN|GK|54|540|2027|both|187|35||64,64,69,62,63,64,64,50|72|1|-9.4|-2
Quim Junyent|2007-03-25|19|ESP|CM|54|300|2028||0|||56,53,62,63,53,46,54,64|66|1|-6.5|2
Raúl Fernández|1988-03-13|38|ESP|GK|55|100|2026|right|195||5,0,0|63,66,72,59,67,65,62,48|66|0|0.4|1
Marvel|2003-01-07|23|ESP|CB|55|1000|2029|left|184|||62,36,63,54,72,63,69,63|70|0|-4.5|-1
Javi Montero|1999-01-14|27|ESP|CB|55|1500|2028|left|185|||58,38,63,56,74,70,68,66|69|0|-0.5|0
Rubén Pulido|2000-09-02|26|ESP|CB|55|450|2027||0|||54,31,56,53,67,65,66,58|64|1|1.1|1
Ignasi Miquel|1992-09-28|34|ESP|CB|55|1200|2027|left|189|||56,43,68,63,78,77,79,62|74|0|-2.4|-2
Lalo Aguilar|2002-06-11|24|ESP|CB|55|450|2028|both|190|||46,31,58,51,65,70,69,63|67|1|-1.3|-1
Rubén Peña|1991-07-18|35|ESP|RB|55|600|2026|right|170|||65,58,80,75,73,61,63,74|72|0|-1.9|-2
Yassine Kechta|2002-02-25|24|MAR|CM|55|4000|2028|left|174||30,2,1|71,65,77,78,66,60,69,78|76|0|-2.3|-1
Álex Millán|1999-11-07|27|ESP|ST|55|500|2026|right|182|||68,66,58,59,23,63,63,62|64|0|1|1
Zico Buurmeester|2002-06-07|24|NED|CM|55|1300|2028|right|184||29,2,0|61,62,72,67,62,66,69,74|69|0|-1|1
Naim García|2002-06-11|24|ESP|RW|55|800|2026|left|180|||70,66,60,68,35,50,54,67|67|0|-1.8|3
Luca Zidane|1998-05-13|28|ALG|GK|55|1000|2026|right|183||3,0,0|73,68,72,63,63,67,69,50|69|0|-0.1|0
Dani Rodríguez|1988-06-06|38|ESP|AM|55|100|2026|right|178||2,0,0|51,61,70,68,34,52,56,54|64|0|0.9|1
Enric Franquesa|1997-02-26|29|ESP|LB|55|1000|2027|left|175|||72,47,66,68,66,51,55,74|67|0|1.5|1
Unax del Cura|2005-02-08|21|ESP|ST|55|450|2026||0|||66,63,55,63,27,61,64,61|69|1|-7.3|1
Ismaël Gharbi|2004-04-10|22|TUN|LW|55|5000|2028|right|180|176|17,1,1|81,71,68,77,39,50,63,74|77|0|-6.3|-1
Andrés Campos|2002-05-14|24|ESP|CM|55|450|2026||0|||58,61,68,68,51,50,58,66|65|1|-0.8|2
Patrick Soko|1997-10-31|29|CMR|ST|55|450|2027||0|54||66,64,59,61,27,63,62,60|63|1|2.7|3
Miguel Atienza|1999-05-27|27|ESP|CM|55|800|2028|right|186|||56,54,70,66,60,58,69,75|66|0|1|1
Álvaro Morata|1992-10-23|34|ESP|ST|55|6000|2028|right|189|67|30,1,2|75,81,76,82,43,88,90,70|81|0|-5|-5
Álex Sancris|1997-01-18|29|ESP|RW|55|1500|2027|both|181|40|21,1,2|74,68,68,68,36,51,52,67|69|0|1.7|1
Álvaro Tejero|1996-07-20|30|ESP|RB|55|1800|2026|both|174||31,0,2|74,47,68,78,69,58,62,79|71|0|1|1
Amadou Diawara|1997-07-17|29|GUI|DM|55|1500|2027|right|183|||57,52,69,63,68,69,78,76|69|0|1|1
Miguel Narváez|2002-04-29|24|ESP|GK|56|540|2026|right|188|||65,67,70,62,64,67,65,47|67|1|-1.7|2
Aisar Ahmed|2001-07-02|25|ESP|CB|56|540|2028||0|||57,37,57,57,68,61,70,57|64|1|0.9|1
Juan Cruz|1992-07-28|34|ESP|LB|56|1000|2028|left|182||19,0,0|70,55,75,70,77,71,75,70|73|0|-1.1|-1
David Costas|1995-03-26|31|ESP|CB|56|1200|2027|right|184||25,1,0|61,39,65,60,76,70,69,63|71|0|0.9|1
Youness Lachhab|1999-04-23|27|MAR|CM|56|540|2029||0|||59,55,68,66,60,56,62,69|64|1|1.2|1
Dani Villahermosa|2001-01-02|25|ESP|CM|56|250|2027|right|174|||56,52,68,65,55,45,53,58|61|0|2.1|2
Ilyas Chaira|2001-02-02|25|MAR|LW|56|4000|2027|right|179||37,6,2|80,70,69,75,38,51,62,67|73|0|-0.1|0
Mikel Goti|2002-05-23|24|ESP|AM|56|1500|2027|left|185|48|6,2,0|66,65,67,77,35,54,66,67|73|0|-2.2|-2
Chris Ramos|1997-01-18|29|ESP|ST|56|2500|2028|right|190|175||73,74,61,67,29,70,74,65|71|0|0.3|1
Alberto Reina|1997-11-19|29|ESP|CM|56|2000|2026|right|179||38,4,1|71,64,73,72,64,57,67,73|70|0|2|2
Jacobo González|1997-03-25|29|ESP|RW|56|600|2027|right|179|||74,58,58,67,31,46,49,66|65|0|2.2|2
Dani Calvo|1994-04-01|32|ESP|CB|56|900|2026|right|193||21,0,0|56,41,57,57,73,75,78,63|70|0|0.7|1
Aarón Escandell|1995-09-27|31|ESP|GK|56|3000|2026|right|186||36,0,1|77,80,83,68,70,73,70,54|77|0|-0.4|0
Carlos Fernández|1996-05-22|30|ESP|ST|56|1500|2028|left|185|||70,71,64,70,26,69,77,69|70|0|0.2|1
Samu Rodríguez|2004-12-08|22|ESP|CB|56|540|2028||0|||57,35,58,52,68,65,66,58|71|1|-6.5|-3
Aritz Aldasoro|1999-04-05|27|ESP|CM|56|540|2028||0|44||60,56,70,65,54,54,63,69|64|1|1.4|1
Estanis Pedrola|2003-08-24|23|ESP|LW|56|500|2027|right|185|||72,62,62,62,32,51,54,64|66|0|-3.9|3
Víctor Mingo|2003-07-25|23|ESP|ST|56|540|2029||0|||63,67,59,64,32,60,63,63|69|1|-3.7|-1
Brandon Domingues|2000-06-06|26|FRA|LW|56|500|2027|right|172||1,0,0|69,58,64,67,29,36,40,65|64|0|1.2|1
Pablo Sáenz|2001-05-22|25|ESP|ST|56|150|2028|left|175|||68,59,54,61,21,45,53,56|58|0|2.7|3
David Jiménez|2004-03-14|22|ESP|RB|56|3000|2026|right|170||4,0,0|73,51,70,72,74,55,61,80|75|0|-6.5|-1
Nacho Vidal|1995-01-24|31|ESP|RB|56|1200|2026|right|180||29,0,0|71,54,68,69,73,64,70,70|70|0|1.6|2
Carlos Domínguez|2001-02-11|25|ESP|CB|56|2000|2027|left|187|36|13,0,0|66,37,62,53,72,75,76,59|71|0|-0.5|-1
Alexandru Ișfan|2000-01-31|26|ROM|ST|56|750|2027|left|187|||68,66,59,65,29,63,68,61|65|0|1|1
José Luis Morales|1987-07-23|39|ESP|ST|56|200|2028|right|180||23,2,2|58,75,64,67,26,65,60,50|67|0|0.5|1
Marco Esteban|2006-03-01|20|ESP|CB|56|540|2027|right|183||1,0,0|61,32,53,54,70,62,57,55|71|1|-8.6|0
Álvaro Aceves|2003-07-26|23|ESP|GK|57|400|2027|right|190|||68,61,69,56,64,59,58,47|67|0|-3.7|-1
Trilli|2003-05-19|23|ESP|CB|57|450|2026||0|||53,38,53,55,67,65,69,59|68|1|-4|-1
Homam Ahmed|1999-08-25|27|QAT|LB|57|500|2028|left|188||2,0,1|64,46,60,58,68,62,65,66|64|0|1.5|1
David Torres|2003-03-05|23|ESP|CB|57|500|2028|left|182|||60,37,58,51,68,64,65,62|69|0|-4.3|-1
Ramón Martínez|2002-10-22|24|ESP|CB|57|1000|2028|right|185||3,0,0|66,33,59,56,71,66,69,61|69|0|-2.2|1
Mathis Lachuer|2000-08-31|26|FRA|CM|57|450|2028||0|||60,58,67,68,55,54,59,65|63|1|1.6|2
Luis Chacón|2000-05-30|26|ESP|CM|57|450|2029||0|||54,54,67,70,54,54,63,69|63|1|1.5|2
Thiago Ojeda|2003-01-12|23|ARG|CM|57|450|2027|right|187|||55,57,69,64,57,56,67,65|68|1|-3.7|-1
Juanmi Latasa|2001-03-23|25|ESP|ST|57|2000|2028|left|192|||65,70,61,70,32,79,77,65|70|0|-0.3|0
Ryōtarō Itō|1998-02-06|28|JPN|AM|57|6000|2028|right|175||35,10,6|79,69,80,79,48,54,60,71|76|0|-1.3|-2
Yeray Cabanzón|2002-11-09|24|ESP|CM|57|450|2028||0|||62,58,67,66,56,52,63,67|65|1|-1.3|3
Miguel Rubio|1998-03-11|28|ESP|CB|57|1500|2027|right|191||14,1,0|59,36,64,56,70,74,76,63|69|0|-0.2|0
Dani Martín|2005-09-26|21|ESP|GK|57|450|2028||0|41||65,63,67,59,68,61,61,41|73|1|-8.2|-3
Iván Alejo|1995-02-10|31|ESP|RW|57|1500|2027|right|186|||71,66,71,77,35,53,65,67|71|0|0.4|1
Pablo Tomeo|2000-01-23|26|ESP|CB|57|450|2027||0|||58,32,56,54,66,67,66,59|64|1|0.8|1
Álex Balboa|2001-03-06|25|EQG|CM|57|250|2026|right|181||1,0,1|57,53,64,68,52,55,63,61|61|0|2|2
Víctor Barberá|2004-08-20|22|ESP|ST|57|700|2028|right|177|||72,66,55,68,27,61,58,62|70|0|-6.2|1
Carlos Clerc|1992-02-21|34|ESP|LB|57|1500|2029|left|181|||74,58,73,77,77,70,72,76|75|0|-2.3|-2
Adrián Arnu|2007-03-04|19|ESP|ST|57|250|2027||185|||66,59,50,59,19,57,52,58|67|1|-6.5|1
Robin van Duiven|2006-04-08|20|NED|ST|57|450|2028|right|178|||67,65,54,61,18,56,56,59|68|1|-7.7|1
Julien Ponceau|2000-11-28|26|FRA|AM|57|3500|2026|right|170|||78,67,75,79,39,44,53,67|73|0|-1.4|-1
Kaj de Rooij|2000-11-25|26|NED|LW|57|1000|2029|right|184||33,7,5|68,67,65,68,32,52,62,69|67|0|1.4|1
Tay Abed|2004-08-03|22|ISR|RW|57|1000|2028|left|178|41|8,0,0|75,61,62,70,36,48,53,63|73|0|-6.2|-2
Stanko Jurić|1996-08-16|30|CRO|DM|57|1200|2026|right|188|||56,52,73,63,68,71,79,71|69|0|0.5|1
Lucas Lavagnino|2004-08-22|22|ARG|GK|57|150|2029|right|189|||58,63,60,60,62,62,56,38|63|0|-5.1|2
Iván Garriel|2005-04-03|21|ESP|CB|57|450|2028||0|||54,35,53,48,66,66,69,58|69|1|-7.8|-1
Dani Pérez|2005-07-26|21|ESP|AM|57|300|2028|right|173||2,0,0|61,62,59,66,34,37,46,59|69|0|-6.2|0
Víctor Fernández|2007-11-09|19|ESP|CM|57|250|2026||0|50||56,53,64,61,51,45,51,60|68|1|-6.2|1
Guille Bueno|2002-09-18|24|ESP|LB|57|600|2028|left|176|||74,42,61,62,63,58,57,69|68|0|-1.3|-1
Marvin Park|2000-07-03|26|ESP|RB|58|1200|2027|right|177|||73,45,67,71,64,63,57,76|68|0|0.2|0
Nicholas Opoku|1997-08-11|29|GHA|CB|58|1500|2028|right|190||30,0,0|62,35,61,51,74,68,71,61|69|0|1.6|2
Álex Suárez|1993-03-18|33|ESP|CB|58|1200|2027|right|180|||59,41,70,65,77,75,73,59|73|0|-0.8|-1
Enrique Clemente|1999-03-04|27|ESP|CB|58|540|2026||0|||54,39,56,51,68,68,67,62|65|1|0.6|0
Iñaki González|2004-07-27|22|ESP|CM|58|540|2029|right|183|||57,60,70,61,60,58,61,68|70|1|-6.2|-2
Jefté Betancor|1993-07-06|33|ESP|ST|58|600|2029|right|186|||63,72,66,71,26,72,71,63|70|0|0.4|0
Sergio Ruiz|1994-12-16|32|ESP|CM|58|2000|2028|right|176|||66,70,81,77,64,62,67,73|74|0|-0.7|-1
Jeremía Recoba|2003-10-08|23|URU|CM|58|540|2027||0|||57,55,68,67,60,55,58,70|67|1|-3.7|0
Jesé|1993-02-26|33|ESP|LW|58|1000|2027|right|178|||73,67,72,78,36,50,57,65|72|0|-0.4|0
Taisei Miyashiro|2000-05-26|26|JPN|RW|58|1800|2028|right|178|||77,65,63,72,38,48,60,70|70|0|-0.2|-1
Enzo Loiodice|2000-11-27|26|FRA|CM|58|1200|2026|left|177|||63,61,70,70,64,54,63,75|68|0|0.3|0
José Antonio Caro|1994-05-03|32|ESP|GK|58|1500|2029|left|184|||80,71,76,71,68,73,71,52|75|0|-0.8|-1
Manu Fuster|1997-10-22|29|ESP|RW|58|1500|2027|right|169|||77,62,68,71,35,33,47,65|69|0|1.2|1
Juanma Herzog|2004-05-13|22|ESP|CB|58|1000|2027|right|186|||56,37,56,55,72,69,70,63|71|0|-6.8|0
Mateo Aćimović|2007-10-05|19|SVN|CM|58|300|2029||0|||62,54,61,63,57,50,51,61|67|1|-6.8|2
Viti Rozada|1997-09-16|29|ESP|RB|58|540|2026|right|172|||70,44,58,67,64,54,57,68|64|1|2.3|2
Edward Cedeño|2003-07-05|23|PAN|DM|58|300|2027|right|188||1,0,0|50,47,66,58,59,66,67,65|65|0|-3.5|2
Sandro Ramírez|1995-07-09|31|ESP|ST|58|1500|2026|right|174|||79,76,64,69,31,61,61,65|72|0|0.2|0
Kirian Rodríguez|1996-03-05|30|ESP|AM|58|1000|2027|right|178|||68,65,73,70,35,51,55,65|69|0|0.8|0
Giovanni Bonfanti|2003-01-17|23|ITA|CB|58|1000|2027|left|187|64|10,0,0|62,37,58,58,71,70,68,60|72|0|-4.5|-2
Andrés Rodríguez|2002-05-31|24|ESP|CB|58|540|2027||0|||57,35,57,55,65,71,71,57|68|1|-1.9|-2
Iván Jaime|2000-09-26|26|ESP|AM|58|4000|2028|right|180|207||73,70,76,78,40,59,59,68|74|0|-1.6|-2
Valentín Pezzolesi|2007-04-16|19|ESP|RB|58|100|2026|right|0|||60,36,50,54,54,42,49,59|62|0|-3.9|4
Aboubacar Bassinga|2005-07-13|21|BFA|CM|58|200|2028|left|0|||60,49,63,62,50,47,59,65|65|0|-5.2|2
Elías Romero|2004-05-11|22|ESP|ST|58|50|2028||0|||51,58,46,49,18,50,54,53|59|0|-0.6|2
Iván Medina|2004-03-03|22|ESP|CM|58|540|2027||0|||62,56,66,68,58,53,62,72|71|1|-6.3|-3
Adam Arvelo|2005-05-31|21|ESP|ST|58|540|2027||0|||60,68,54,63,22,63,65,59|70|1|-8.1|-1
Rafa Cruz|2009-10-24|17|ESP|CM|58|300|2029||0|||56,50,60,55,53,46,43,65|66|1|-5.9|4
Adri Suárez|2005-05-28|21|ESP|GK|58|540|2027||0|||65,65,69,65,63,63,66,48|71|1|-8.3|-1
Carlos Marín|1997-02-20|29|SPA|GK|59|300|2027|right|187|||66,61,66,60,60,63,61,42|64|0|2.7|2
Lorenzo Aguado|2002-09-19|24|SPA|RB|59|270|2027|right|180|||61,45,62,59,62,53,58,65|62|1|-0.6|3
Agus Medina|1994-09-08|32|SPA|CM|59|270|2028||0|||56,59,72,65,57,53,62,66|65|1|1.5|1
Javi Moreno|2000-05-16|26|SPA|CB|59|270|2028||0|||52,30,55,48,64,62,66,55|61|1|1.8|2
Antonio Pacheco|2002-01-03|24|SPA|CM|59|600|2026|right|184|||60,58,68,64,60,58,63,71|68|0|-1.3|0
Antonio Puertas|1992-02-21|34|SPA|RW|59|2000|2027|right|183|||73,75,79,80,44,62,68,68|76|0|-2.8|-3
Javi Villar|2003-03-15|23|SPA|CM|59|270|2027||0|||57,51,65,66,54,43,56,66|65|1|-3.2|-1
Mario Soberón|1997-05-18|29|SPA|ST|59|270|2027||0|||63,62,54,60,23,58,61,61|61|1|3.4|3
Rober González|2001-01-08|25|SPA|RW|59|2500|2027|left|169||6,1,1|78,68,67,73,34,42,50,76|71|0|-0.7|0
Víctor Valverde|2001-12-26|25|SPA|ST|59|270|2027||0|||63,63,50,58,19,62,60,58|61|1|2.2|2
Higinio Marín|1993-10-19|33|SPA|ST|59|150|2029||0|||58,67,58,62,26,61,67,58|63|1|2|2
Diego Mariño|1990-05-09|36|SPA|GK|59|300|2027|right|185|||70,72,75,69,68,66,71,50|71|0|-1.7|-2
Víctor San Bartolomé|1999-10-26|27|SPA|CM|59|200|2029|right|186|||53,53,62,61,55,53,61,65|59|0|2.6|3
Fran Gámez|1991-07-27|35|SPA|RB|59|500|2028|right|174|||63,54,71,79,77,57,62,70|71|0|-1.9|-2
Munir El Haddadi|1995-09-01|31|MOR|AM|59|2500|2026|left|177|||69,73,75,78,45,55,64,72|74|0|-0.7|-1
José Corpas|1991-07-07|35|SPA|CM|59|150|2028||0|||52,59,74,70,59,53,58,61|65|1|-0.3|0
Sergio Ortuño|1999-03-02|27|SPA|CM|59|270|2028||0|||57,55,62,62,59,52,60,68|61|1|2|2
Samuel Obeng|1997-05-15|29|GHA|ST|59|500|2026|left|183|||62,67,55,64,19,62,64,60|64|0|2.3|2
Carlos Neva|1996-06-12|30|SPA|LB|59|2500|2028|left|174|||76,53,74,72,73,61,66,76|73|0|-0.7|-1
Lluís López|1997-03-05|29|SPA|CB|59|600|2028|right|182|||64,36,57,54,71,59,62,62|65|0|1.9|2
Pepe Sánchez|2000-03-02|26|SPA|CB|59|200|2026|right|185|||52,32,51,48,65,60,58,52|60|0|2.3|2
Jesús Vallejo|1997-01-05|29|SPA|CB|59|1000|2026|right|184|||60,40,61,57,71,65,70,59|67|0|1.3|1
Dani Bernabéu|2007-01-15|19|SPA|CB|59|150|2028||0|||51,28,49,47,61,56,55,51|64|1|-5.4|2
Agustín Albarracín|2005-08-29|21|URU|LW|59|2300|2029|left|178|66|2,0,0|74,64,65,77,31,47,55,67|78|0|-8|-2
Bruno Iribarne|2004-08-18|22|ESP|GK|60|315|2028|right|191|||62,68,65,62,62,61,59,45|69|1|-6.4|-2
Álex Lizancos|2003-09-14|23|ESP|CB|60|315|2026||0|||54,34,57,50,66,60,64,58|67|1|-3.7|1
Ignasi Vilarrasa|1999-08-23|27|ESP|LB|60|400|2027|left|183|||67,42,61,58,64,63,57,67|63|0|1.5|1
Pablo Galdames|1996-12-30|29|CHI|CM|60|1500|2026|right|176|||66,58,73,72,64,53,67,72|69|0|1.1|1
Marcelo Expósito|2003-02-15|23|ESP|CM|60|315|2028||0|||60,54,68,59,58,49,57,65|64|1|-3.5|3
Sergio González|1997-05-14|29|ESP|CB|60|700|2027|both|184|||58,36,59,52,70,63,70,64|66|0|1.4|1
Jon Karrikaburu|2002-09-19|24|ESP|ST|60|1800|2026|right|183||8,0,0|78,71,62,64,34,64,71,66|73|0|-2.1|-2
Grego Sierra|1993-03-05|33|ESP|CB|60|175|2027|left|186|||51,38,60,55,68,68,64,61|65|1|1.2|1
Álex Forés|2001-04-12|25|ESP|ST|60|700|2026|right|179||19,0,2|71,66,57,66,21,60,64,67|65|0|1.3|2
Kévin Appin|1998-01-20|28|MTQ|CM|60|600|2027|right|176|||58,58,67,68,59,49,57,73|64|0|1.3|2
Víctor Mollejo|2001-01-21|25|ESP|RW|60|300|2027|left|177|||67,54,59,66,30,41,49,61|62|0|1.7|1
Unai Vencedor|2000-11-15|26|ESP|CM|60|1600|2026|right|176||19,0,0|67,60,70,73,69,53,64,75|69|0|0.3|0
Ander Cantero|1995-01-09|31|ESP|GK|60|600|2028|left|189|||69,71,72,64,65,70,66,47|69|0|0.9|1
David González|2002-06-22|24|ESP|CM|60|315|2028||0|||59,57,64,68,54,51,57,64|64|1|-0.7|2
Oier Luengo|1997-11-11|29|ESP|CB|60|315|2028|right|185||3,0,1|53,34,55,52,64,61,71,58|62|1|2.7|3
Curro Sánchez|1996-01-03|30|ESP|RW|60|1500|2028|left|176|||76,67,70,70,34,48,57,75|70|0|0.1|0
Mario Cantero|2002-03-13|24|ESP|CM|60|315|2027||0|||57,53,61,66,61,49,55,73|64|1|-0.8|1
Saúl del Cerro|2004-05-20|22|ESP|CB|60|315|2027||0|||50,31,55,51,65,62,69,53|66|1|-6.2|0
Javi Llabrés|2002-09-11|24|ESP|LW|60|800|2028|both|174||19,1,0|74,62,61,68,35,42,46,64|70|0|-1.1|-2
José Gragera|2000-05-14|26|ESP|CM|60|1500|2027|right|186|39||62,59,74,66,63,68,69,78|69|0|-0.2|0
Fermín García|2003-09-30|23|ESP|CM|60|315|2027||0|||62,54,65,65,59,51,58,61|65|1|-3.4|1
Brais Martínez|2001-12-13|25|ESP|CB|60|315|2028||0|||57,32,52,51,66,61,66,59|62|1|1.3|2
Alberto Dadie|2002-07-20|24|ESP|RW|60|250|2028|right|170|||70,53,55,65,28,31,40,58|64|0|-0.6|2
Santiago Lencina|2005-09-04|21|ARG|AM|60|2000|2027|left|173|212||73,68,70,74,42,47,54,65|78|0|-8.1|-3
Iván Martínez|2005-03-08|21|ESP|CB|60|315|2027||0|||53,34,50,52,66,61,65,58|69|1|-6.8|0
Luis López|2001-05-08|25|ESP|GK|61|300|2026|left|193|||65,60,66,55,66,62,59,41|63|0|1.8|2
Sergio Cubero|1999-09-05|27|ESP|RB|61|400|2027|right|187|||65,43,63,63,61,60,66,68|63|0|1.3|1
Imanol García de Albéniz|2000-06-08|26|ESP|LB|61|1200|2028|left|177|||70,49,68,69,66,58,61,75|68|0|0.3|0
Unai Elgezabal|1993-04-25|33|ESP|CB|61|500|2026|right|185||13,2,1|51,39,63,57,75,71,66,62|69|0|0.7|1
Peru Nolaskoain|1998-10-25|28|ESP|DM|61|1000|2026|right|186|||55,53,69,66,66,71,71,71|67|0|0.3|0
Sergio Álvarez|1992-01-23|34|ESP|CM|61|1200|2026|right|183|||58,70,81,79,67,64,72,71|74|0|-2.3|-2
Adu Ares|2001-10-12|25|ESP|RW|61|2000|2029|right|183|||75,65,69,72,34,53,65,70|70|0|-0.5|0
Ander Madariaga|2002-03-11|24|ESP|CM|61|360|2027||0|||60,59,65,63,53,51,59,71|65|1|-0.8|1
Jon Bautista|1995-07-03|31|ESP|ST|61|800|2027|right|180|||66,72,61,68,31,68,68,63|69|0|0.8|0
Jon Guruzeta|2000-04-03|26|ESP|ST|61|360|2029||0|||63,65,51,65,22,58,62,57|63|1|1.5|1
Jon Magunazelaia|2001-07-13|25|ESP|AM|61|900|2027|right|180|||63,66,70,67,34,47,51,66|66|0|0.7|1
Jonmi Magunagoitia|2000-08-06|26|ESP|GK|61|300|2027|right|183|||67,63,65,55,60,59,56,42|63|0|1.8|2
Lander Olaetxea|1993-04-12|33|ESP|CM|61|200|2029||0|||55,59,70,70,59,50,62,63|65|1|1.6|1
Jair Amador|1989-06-29|37|POR|CB|61|200|2028||0|||45,34,66,52,72,72,71,51|68|1|-1.4|-2
Pejiño|1996-07-29|30|ESP|RW|61|1200|2026|left|178|||76,62,70,70,33,47,61,71|69|0|0.5|1
Markel Arana|2001-11-29|25|ESP|CB|61|360|2028||0|||59,36,54,44,66,64,63,64|63|1|1.5|1
Javi Martón|1999-05-06|27|ESP|ST|61|500|2027|right|181|||60,67,58,66,25,60,62,62|64|0|1.3|1
Iván Gil|2000-01-18|26|ESP|AM|61|800|2026|right|168|||68,63,67,70,40,38,45,64|66|0|1|1
Álvaro Rodríguez|1994-07-22|32|ESP|CB|61|360|2028||0|||52,33,60,51,70,68,69,57|66|1|1|1
Anaitz Arbilla|1987-05-15|39|ESP|CB|61|400|2027|right|178|||52,41,64,63,78,68,70,51|71|0|-1.2|-2
Juan Bernat|1993-03-01|33|ESP|LB|61|1500|2026|left|170|||81,53,75,75,73,56,65,75|74|0|-1.2|-1
Elijah Gift|2006-06-11|20|ESP|LW|61|360|2027|left|185|33||65,56,59,64,27,49,53,61|67|1|-7.2|1
Lucas Núñez|2006-03-18|20|ESP|CM|61|360|2027|right|183|50|1,0,1|58,53,66,62,56,56,55,63|67|1|-6.9|2
Aleix Garrido|2004-02-22|22|ESP|CM|61|500|2029|right|170|||62,55,67,71,57,43,59,67|70|0|-6.2|-2
Rubén Yáñez|1993-10-12|33|ESP|GK|62|1200|2027|right|188|||78,69,81,71,70,72,72,54|75|0|-1|-1
Guille Rosas|2000-05-17|26|ESP|CB|62|540|2028||0|||56,33,56,48,68,70,64,62|65|1|0.7|0
Pablo García|2000-06-05|26|ESP|CB|62|540|2027||0|||57,33,56,51,67,66,72,58|65|1|0.6|0
Emanuel Gularte|1997-09-30|29|URU|CB|62|540|2029||0|||50,34,56,49,68,68,69,60|65|1|1.9|1
Diego Sánchez|2003-07-18|23|ESP|CB|62|540|2027||0|||52,36,57,51,69,64,67,60|69|1|-4|-2
Nacho Martín|2002-03-19|24|ESP|CM|62|540|2027||0|||63,55,71,63,58,53,57,68|67|1|-1.3|-1
Gaspar Campos|2000-03-27|26|ESP|CM|62|540|2027||0|||58,57,71,67,58,49,59,63|64|1|1.3|1
Andrés Ferrari|2003-01-03|23|URU|ST|62|2200|2027|right|190||20,3,1|68,72,58,69,28,72,78,68|72|0|-3.7|1
César Gelabert|2000-10-31|26|ESP|AM|62|1500|2026|right|182|||68,68,71,69,43,53,60,69|69|0|0|0
Konrad de la Fuente|2001-07-16|25|USA|LW|62|1500|2026|right|176||3,0,0|73,65,69,70,34,45,59,71|69|0|-0|0
Egoitz Arana|2002-02-19|24|ESP|GK|62|100|2029|left|197|||57,56,63,49,64,57,51,38|62|0|0|0
Álex Corredera|1996-03-19|30|ESP|CM|62|800|2027|left|178|||59,60,69,68,66,57,67,77|68|0|0.9|0
Pablo Vázquez|1994-10-07|32|ESP|CB|62|540|2026||0|||50,37,58,62,71,73,72,54|68|1|0.7|1
Alejo Sarco|2006-01-06|20|ARG|ST|62|2000|2028|left|179||6,0,0|78,68,64,71,30,63,63,68|74|0|-9.2|2
Antonio Casas|2000-03-30|26|ESP|ST|62|540|2027||0|83||62,66,57,68,27,60,66,59|64|1|1.2|1
Nikita Iosifov|2001-04-11|25|RUS|LW|62|800|2028|right|175|||72,63,63,68,31,43,53,65|66|0|0.4|1
Mamadou Loum|1996-12-30|29|SEN|DM|62|800|2026|right|188|||53,49,64,59,70,71,69,69|66|0|1.7|2
Hugo Guillamón|2000-01-31|26|ESP|DM|62|1500|2026|right|178|||62,60,65,62,73,65,73,72|69|0|0|0
Jorge Sáenz|1996-11-17|30|ESP|CB|62|1000|2028|right|188|||53,34,60,62,70,72,79,65|69|0|0.4|0
Aimar Duñabeitia|2003-02-26|23|ESP|CB|62|540|2028|right|184|||59,31,57,53,69,60,67,62|70|1|-4|-1
Iker Martínez|2004-01-01|22|ESP|CB|62|540|2028||0|||57,37,58,52,67,67,67,63|67|1|-6.6|3
Andrés Cuenca|2007-06-11|19|ESP|CB|62|300|2029|left|186|67||58,31,55,50,62,59,59,61|69|1|-6.9|2
David Gil|1994-01-11|32|ESP|GK|63|700|2026|right|186|||75,69,72,64,70,67,67,49|71|0|0|0
Beñat de Jesús|2002-01-22|24|ESP|CB|63|360|2027||0|||56,31,57,50,66,62,66,59|65|1|-1.4|0
Sergio Arribas|2003-02-10|23|ESP|CB|63|360|2028|left|185|||55,37,55,56,66,63,64,56|66|1|-3.8|-1
Javi Castro|2000-09-13|26|ESP|CB|63|300|2028|right|183|||64,30,56,48,67,56,61,58|62|0|1.4|1
Manu Fernández|2001-04-23|25|ESP|CB|63|1500|2027|right|185||19,0,0|59,35,65,62,72,67,75,66|69|0|-0|0
Iuri Tabatadze|1999-11-29|27|GEO|RW|63|1200|2027|both|183||6,0,2|71,62,70,69,36,58,59,66|68|0|0.5|0
Efe Aghama|2004-06-11|22|NGA|ST|63|360|2027||0|||63,66,53,59,23,61,61,52|68|1|-6|-1
Álvaro García Pascual|2002-01-01|24|ESP|ST|63|360|2026||0|||67,64,52,59,24,61,61,59|66|1|-0.8|0
Javi Ontiveros|1997-09-09|29|ESP|LW|63|1000|2027|right|175|||72,62,61,72,35,44,50,68|67|0|1.4|1
José Antonio de la Rosa|2004-07-28|22|ESP|LW|63|300|2027|right|174|||67,54,60,66,32,34,48,58|65|0|-5.8|2
Giorgi Gocholeishvili|2001-02-14|25|GEO|RB|63|2000|2028|right|178|215|31,0,1|69,51,70,66,72,61,66,77|70|0|0.7|1
Jokin Ezkieta|1996-08-17|30|ESP|GK|63|800|2029|right|193|44||68,69,71,65,75,67,63,49|69|0|0.6|1
Bojan Kovačević|2004-05-22|22|SRB|CB|63|360|2028|right|194|||56,33,53,51,65,65,67,52|67|1|-6.3|0
Kenan Toibibou|2004-12-09|22|COM|CB|63|400|2027|right|186|||55,32,57,53,68,58,67,60|66|0|-6.6|1
Antonio Cordero|2006-11-14|20|ESP|LW|63|360|2029|right|178|16|7,0,0|68,58,54,65,28,41,46,53|67|1|-7.1|4
Aïmen Moueffek|2001-04-09|25|MAR|CM|63|1000|2027|right|179|147||64,57,71,68,60,50,64,76|67|0|0.5|0
Jandro Orellana|2000-08-07|26|ESP|DM|63|1000|2026|right|176||19,0,1|58,44,69,67,68,58,65,73|67|0|1.2|1
Urko Izeta|1999-09-29|27|ESP|ST|63|1400|2026|right|175||16,1,0|74,72,61,69,29,57,61,62|68|0|0.6|1
Borja Vázquez|2005-01-18|21|ESP|ST|63|50|2028||0|||51,57,46,49,22,52,53,49|59|0|-1.6|3
Vladys Kopotun|2000-10-21|26|UKR|ST|63|360|2029||0|||67,64,51,61,25,61,61,61|63|1|1.5|1
Cristian Gutiérrez|2000-11-30|26|ESP|CB|63|360|2028||0|58||51,32,57,48,69,59,64,57|63|1|1.1|1
Damián Rodríguez|2003-03-17|23|ESP|DM|63|500|2027|left|180|36|7,1,0|54,47,65,64,66,60,65,63|67|0|-3.3|1
Ibon Sánchez|2004-03-08|22|ESP|AM|63|360|2029|left|177||1,0,0|60,57,66,68,32,41,45,56|67|1|-6|-1
Gonzalo Petit|2006-09-21|20|URU|ST|63|360|2028||0|46||66,62,52,57,22,61,63,57|70|1|-7.1|-1
Dilan Zárate|2007-08-01|19|ESP|CM|63|200|2027||0|71||50,49,62,63,46,43,52,66|67|1|-5.7|2
Odilon Kossounou|2001-01-04|25|CIV|CB|64|15000|2028|right|191||39,1,1|70,44,74,71,82,82,82,75|80|0|-2.2|-2
Isak Hien|1999-01-13|27|SWE|CB|64|22000|2027|right|191||42,1,0|71,52,72,66,85,89,83,75|82|0|-3.1|-3
Kamaldeen Sulemana|2002-02-15|24|GHA|LW|64|17000|2028|right|174||39,3,2|90,80,72,79,46,49,69,77|83|0|-3.2|-5
Mario Pašalić|1995-02-09|31|CRO|CM|64|6000|2027|right|188||49,10,7|64,76,84,78,72,73,78,81|78|0|0.2|0
Gianluca Scamacca|1999-01-01|27|ITA|ST|64|25000|2027|right|195||38,14,3|80,84,71,75,37,87,88,78|82|0|-2.6|-3
Lazar Samardžić|2002-02-24|24|SRB|AM|64|16000|2028|left|184||38,6,2|80,79,80,83,49,68,72,74|82|0|-3.4|-4
Jonathan Rowe|2003-04-30|23|ENG|LW|64|28000|2028|right|173|65|44,8,5|86,77,77,89,44,57,62,78|85|0|-4.3|-4
Éderson|1999-07-07|27|BRA|CM|64|45000|2026|right|183||42,3,2|77,81,87,88,78,77,84,91|85|0|-2.8|-3
Raoul Bellanova|2000-05-17|26|ITA|RW|64|15000|2028|right|188||36,0,2|82,71,79,84,42,67,74,76|79|0|-1.8|-2
Charles De Ketelaere|2001-03-10|25|BEL|AM|64|30000|2027|left|192||44,5,7|83,84,88,79,48,78,83,79|83|0|-2.2|-2
Giacomo Raspadori|2000-02-18|26|ITA|AM|64|22000|2029|right|172||31,5,4|80,79,84,85,50,61,67,75|81|0|-2.5|-2
Franck Kessié|1996-12-19|30|CIV|CM|64|12000|2029|right|183||8,1,1|71,76,82,84,72,67,78,87|80|0|-0.7|-1
Sead Kolašinac|1993-06-20|33|BIH|CB|64|4000|2026|left|183||31,0,1|66,45,78,68,83,78,79,72|79|0|-0.7|-1
Marco Carnesecchi|2000-07-01|26|ITA|GK|64|30000|2027|right|191||50,0,0|88,84,87,77,81,84,83,65|85|0|-2|-2
Thomas Kristensen|2002-01-17|24|DEN|CB|64|12000|2027|right|198|82|31,3,0|58,43,74,61,82,83,85,70|82|0|-3.7|-5
Relja Obrić|2006-04-11|20|SLO|CB|64|800|2027|left|194|||56,37,56,49,67,69,70,63|73|0|-9.3|-2
Giorgio Scalvini|2003-12-11|23|ITA|CB|64|38000|2027|right|194||30,3,1|64,51,76,68,87,90,90,77|89|0|-4|-5
Lorenzo Bernasconi|2003-11-16|23|ITA|LW|64|20000|2027|left|190||37,0,3|85,75,78,84,46,69,78,77|83|0|-4.9|-2
Marco Sportiello|1992-05-10|34|ITA|GK|64|800|2027|right|192||4,0,0|74,76,73,69,73,77,73,50|74|0|-0.5|-1
Nicola Zalewski|2002-01-23|24|POL|LW|64|20000|2028|right|175||42,2,7|87,72,76,86,46,58,66,82|82|0|-3.5|-2
Gianluca Gaetano|2000-05-05|26|ITA|DM|64|6500|2030|right|183||35,3,4|64,65,75,74,79,69,78,76|76|0|-0.9|-1
Davide Zappacosta|1992-06-11|34|ITA|RW|64|3500|2027|right|182||48,4,4|81,71,84,83,48,62,72,73|79|0|-1.8|-2
Nikola Krstović|2000-04-05|26|MNE|ST|64|30000|2029|right|185||49,12,8|83,84,73,82,34,79,89,81|83|0|-2|-2
Eljif Elmas|1999-09-24|27|MKD|AM|64|13000|2027|right|184|106|44,1,4|78,72,79,85,48,73,73,74|79|0|-1.5|-2
Łukasz Skorupski|1991-05-05|35|POL|GK|65|2000|2026|right|188||29,0,0|84,78,77,73,76,80,73,58|79|0|-0.9|-1
Emil Holm|2000-05-13|26|SWE|RB|65|10000|2027|right|191||27,1,5|74,58,80,76,78,79,79,82|77|0|-1.6|-1
Arthur Theate|2000-05-25|26|BEL|CB|65|17000|2028|left|185|101|35,1,1|73,48,75,70,85,79,84,74|81|0|-3.2|-3
Tommaso Pobega|1999-07-15|27|ITA|CM|65|8000|2027|left|188||38,4,2|68,71,80,75,74,72,79,81|76|0|-1.1|-1
Eivind Helland|2005-04-25|21|NOR|CB|65|8000|2029|right|196||19,0,1|63,41,66,60,78,82,84,67|83|0|-7.6|-3
Nikola Moro|1998-03-12|28|CRO|DM|65|7000|2026|right|183||44,2,1|65,63,77,75,75,75,82,80|76|0|-1|-1
Riccardo Orsolini|1997-01-24|29|ITA|RW|65|15000|2026|left|186||51,14,1|78,81,78,84,45,63,69,80|80|0|-1.5|-1
Mikel Amondarain|2005-01-06|21|ARG|CM|65|3500|2027|right|185|||69,63,78,71,69,65,73,73|78|0|-8|-1
Artem Dovbyk|1997-06-21|29|UKR|ST|65|15000|2028|left|189|79|18,3,2|80,80,69,76,36,81,85,79|79|0|-1.1|-1
Federico Bernardeschi|1994-02-16|32|ITA|RW|65|3500|2026|left|183||45,9,2|71,78,72,83,48,56,66,73|76|0|0.6|1
Samuel Mbangula|2004-01-16|22|BEL|LW|65|8000|2029|right|179|98|27,3,4|83,70,74,80,39,55,58,73|83|0|-6.1|-6
Torbjørn Heggem|1999-01-12|27|NOR|CB|65|13000|2028|left|192||40,0,0|68,41,66,62,83,84,85,75|80|0|-2.5|-3
Nicolò Casale|1998-02-14|28|ITA|CB|65|3800|2027|right|191||18,0,0|61,44,68,57,77,73,80,70|74|0|-1.2|-2
Oussama El Azzouzi|2001-05-29|25|MAR|DM|65|1800|2026|right|189||11,1,0|54,60,69,65,72,74,77,70|70|0|-0.1|0
Marco Libra|2008-03-21|18|VEN|CM|65|2000|2027||0|||63,61,69,70,60,57,60,74|76|1|-10.8|2
Lewis Ferguson|1999-08-24|27|SCO|CM|65|14000|2027|right|181||48,1,0|78,67,83,84,74,71,72,86|80|0|-2.3|-3
Nadir Zortea|1999-06-19|27|ITA|RB|65|7000|2028|right|187||44,0,6|73,52,74,71,81,77,76,79|76|0|-0.9|-1
Jens Odgaard|1999-03-31|27|DEN|AM|65|12000|2028|left|188||41,7,2|78,75,78,82,44,64,71,81|78|0|-1.5|-1
Jay Enem|2003-03-11|23|NED|ST|65|4500|2028|right|195||2,0,1|74,73,67,71,27,79,83,72|76|0|-4.9|-2
Rahim Alhassane|2002-01-01|24|NIG|LB|65|1500|2027|left|184||28,0,0|74,49,66,67,70,62,67,71|70|0|-1.7|0
Massimo Pessina|2007-12-25|19|ITA|GK|65|3500|2028|right|188||4,0,0|74,74,74,65,68,75,65,50|82|0|-10.2|-5
Nicolò Cambiaghi|2000-12-28|25|ITA|LW|65|14000|2028|right|176||42,4,6|82,74,77,84,40,49,64,80|79|0|-1.9|-2
Lorenzo De Silvestri|1988-05-23|38|ITA|RB|65|600|2026|right|187||12,0,0|59,50,83,73,79,72,73,66|72|0|-0.5|0
Juan Miranda|2000-01-19|26|ESP|LB|65|15000|2027|left|185||45,1,6|82,58,74,84,81,77,82,81|80|0|-2.5|-3
Matteo Darmian|1989-12-02|37|ITA|RB|65|1400|2028|right|183||9,0,0|63,55,80,83,83,73,75,72|76|0|-1.8|-2
Martin Vitík|2003-01-21|23|CZE|CB|65|13000|2028|right|193||30,0,0|68,47,72,63,80,86,84,74|84|0|-5|-6
Ukko Happonen|2007-03-13|19|FIN|GK|65|2000|2028|right|0|||68,69,72,66,73,69,63,51|79|1|-10.3|-4
Roberto Piccoli|2001-01-27|25|ITA|ST|65|14000|2029|right|190|68|34,6,1|77,81,68,75,34,84,84,73|79|0|-1.8|-2
Elia Caprile|2001-08-25|25|ITA|GK|66|15000|2028|right|191||40,0,0|84,83,83,78,81,74,76,63|82|0|-2.8|-3
Zé Pedro|1997-06-06|29|POR|CB|66|3000|2027|right|187||26,0,1|68,44,63,57,76,73,74,68|72|0|0.5|1
Riyad Idrissi|2005-06-13|21|ITA|LB|66|4000|2029|left|182||26,2,1|76,56,70,73,75,66,68,71|79|0|-7.1|-1
Alessandro Romano|2006-06-17|20|ITA|DM|66|500|2026|left|180|79||51,50,63,58,67,56,59,67|69|0|-8|2
Harry Winks|1996-02-02|30|ENG|DM|66|7000|2026|right|178|||71,61,80,69,81,68,76,79|77|0|-1.1|-1
Michel Adopo|2000-07-19|26|FRA|CM|66|7000|2028|right|187||41,1,3|71,67,78,76,74,68,77,85|76|0|-1.2|-1
Kevin Carlos|2001-04-10|25|ESP|ST|66|4000|2029|right|186|139|31,2,1|79,73,61,73,30,76,73,69|73|0|-0.5|0
Jacopo Fazzini|2003-03-16|23|ITA|CM|66|8500|2029|right|178|68|23,0,0|73,72,78,80,70,62,77,83|78|0|-4.5|-1
Alen Sherri|1997-12-15|29|ALB|GK|66|800|2027|right|197||1,0,0|66,68,67,65,76,65,65,46|68|0|1.9|2
Alessandro Deiola|1995-08-01|31|ITA|CM|66|1500|2028|right|190||23,0,2|53,62,78,70,69,68,74,75|71|0|1.6|2
Juan Rodríguez|2005-05-30|21|URU|CB|66|10000|2029|left|190||18,1,0|64,41,70,62,82,79,81,68|83|0|-8|-3
Mattia Felici|2001-04-17|25|ITA|LW|66|2500|2026|right|182||14,3,2|76,67,69,74,33,49,62,69|71|0|-0.5|0
M'Bala Nzola|1996-08-18|30|ANG|ST|66|4000|2026|left|185||34,4,1|79,73,67,74,32,77,78,70|75|0|0.8|0
Yael Trepy|2006-05-20|20|FRA|ST|66|2000|2029|left|191||8,1,0|70,71,62,66,26,67,70,64|76|0|-8.9|0
Riccardo Ciervo|2002-04-01|24|ITA|LW|66|1300|2027|right|190|||67,68,69,69,30,56,65,69|71|0|-1.8|-2
Roberto Gagliardini|1994-04-07|32|ITA|CM|66|1300|2027|right|188||29,1,0|61,66,77,75,68,68,75,67|72|0|1.3|1
Boris Radunović|1996-05-26|30|SRB|GK|66|1000|2028|right|194|||73,66,71,68,75,65,65,51|70|0|1.2|2
Giuseppe Aurelio|2000-03-22|26|ITA|LW|66|700|2026|left|186|||68,61,66,66,36,55,59,66|65|0|1.1|1
Yerry Mina|1994-09-23|32|COL|CB|66|2500|2027|right|195||27,2,0|57,40,66,59,76,81,87,63|75|0|0|0
Joseph Liteta|2006-02-22|20|ZAM|CM|66|3500|2029|right|175||4,0,0|69,61,77,77,61,56,68,75|80|0|-9|-4
Yukinari Sugawara|2000-06-28|26|JPN|RB|66|5500|2027|right|179||35,0,6|77,55,72,72,75,66,71,82|75|0|-0.5|-1
Paul Mendy|2007-01-13|19|SEN|ST|66|7000|2030|left|0||9,2,0|80,75,66,73,28,70,69,68|82|0|-9.3|-3
Ivan Sulev|2006-09-11|20|BUL|CM|66|1575|2028|right|180|||63,64,70,71,64,56,62,71|75|1|-9.3|-1
Adam Obert|2002-08-23|24|SVK|LB|66|7000|2029|left|188||37,0,3|78,60,76,77,77,74,79,74|79|0|-3|-3
Alessandro Sugamele|2007-02-22|19|ITA|ST|66|875|2028||0|||67,67,57,62,28,63,61,57|73|1|-9.5|1
Nicola Grandu|2006-07-15|20|ITA|LW|66|1575|2026|right|0|||75,64,64,69,32,44,55,67|77|1|-9.3|-2
Alieu Fadera|2001-11-03|25|GAM|LW|66|4500|2027|right|182|67|30,2,2|79,70,71,75,39,54,68,68|73|0|-0.2|0
Daniel Maldini|2001-10-11|25|ITA|AM|66|9000|2028|right|188|64|25,2,3|76,73,80,79,48,70,70,77|77|0|-1.8|-2
Yanis Massolin|2002-09-20|24|FRA|CM|66|250|2029|left|197|71||49,52,65,60,57,58,65,66|62|0|-0.5|1
Jean Butez|1995-06-08|31|FRA|GK|67|8000|2029|right|189||44,0,1|83,79,84,74,84,80,80,61|82|0|-0.5|-1
Marc-Oliver Kempf|1995-01-28|31|GER|CB|67|3500|2026|left|186||38,4,1|62,42,69,59,80,74,81,73|76|0|1|1
Álex Valle|2004-04-25|22|ESP|LB|67|12000|2028|left|178||31,1,4|80,59,75,81,78,71,71,86|83|0|-6.1|-2
Jacobo Ramón|2005-01-06|21|ESP|CB|67|30000|2029|right|196||37,2,0|71,53,77,67,82,88,92,78|89|0|-6.3|-4
Máximo Perrone|2003-01-07|23|ARG|DM|67|35000|2028|left|177||41,3,4|73,73,84,81,87,79,84,86|86|0|-4.9|-4
Luis Milla|1994-10-07|32|SPA|CM|67|3500|2028|right|175||38,1,10|69,65,84,81,70,63,65,80|77|0|0.2|0
Lucas Da Cunha|2001-06-09|25|FRA|CM|67|20000|2028|left|174||42,8,5|76,77,83,86,77,66,74,87|81|0|-2.8|-3
Maxence Caqueret|2000-02-15|26|FRA|CM|67|13000|2028|right|174||36,2,6|76,69,84,79,72,63,74,86|79|0|-1.8|-2
Anastasios Douvikas|1999-08-02|27|GRE|ST|67|25000|2028|right|186||44,17,3|80,87,65,77,39,84,82,77|82|0|-2.2|-2
Nico Paz|2004-09-08|22|ARG|AM|67|80000|2027|left|185||42,13,8|83,86,92,89,51,73,82,80|93|0|-4.5|-3
Assane Diao|2005-09-07|21|SEN|LW|67|30000|2028|right|185||21,2,1|87,75,77,86,42,65,75,85|87|0|-6.3|-2
Alberto Dossena|1998-10-13|28|ITA|CB|67|6000|2027|right|195||12,0,1|65,41,66,59,75,89,80,70|76|0|-1.9|-2
Adrian Lahdo|2007-12-26|19|SWE|CM|67|10000|2030|right|179||2,0,0|71,67,83,76,66,65,67,79|85|0|-9.1|-3
Kaiki Bruno|2003-03-08|23|BRA|LB|67|14000|2026|left|172|||80,59,79,81,80,65,72,83|81|0|-5.6|-3
Jesús Rodríguez|2005-11-21|21|ESP|LW|67|30000|2029|right|185||36,4,10|89,72,84,83,46,70,74,83|86|0|-6|-2
Edoardo Goldaniga|1993-11-02|33|ITA|CB|67|2000|2027|right|193||3,0,0|60,46,68,58,79,82,77,65|75|0|-0.3|0
Martin Baturina|2003-02-16|23|CRO|AM|67|30000|2029|right|172||37,9,4|89,79,82,86,50,55,69,84|84|0|-4.1|-2
Samuele Ricci|2001-08-21|25|ITA|DM|67|22000|2028|right|181|75|34,1,4|75,62,86,83,79,78,84,83|81|0|-2.4|-2
Mauro Vigorito|1990-05-22|36|ITA|GK|67|150|2026|right|187|||70,68,68,65,63,68,69,48|68|0|0.5|0
Yan Couto|2002-06-03|24|BRA|RB|67|17000|2029|right|168|99|29,3,3|86,66,81,86,77,57,69,82|83|0|-3.6|-4
Ivan Smolčić|2000-08-17|26|CRO|RB|67|3500|2030|right|181||32,0,2|75,51,69,72,74,64,67,80|73|0|-0.3|0
Mattia Liberali|2007-04-06|19|ITA|AM|67|4250|2028|left|172|||79,68,71,77,40,47,52,68|79|1|-10|-1
Jayden Addai|2005-08-26|21|NED|RW|67|20000|2029|left|177||16,3,0|83,77,74,86,42,54,66,77|87|0|-7.4|-6
Willy Kambwala|2004-08-25|22|COD|CB|67|3000|2028|right|192|51|2,0,0|62,34,65,60,76,72,78,63|77|0|-7|-1
Moise Kean|2000-02-28|26|ITA|ST|67|32000|2028|right|183|68|27,8,3|90,82,75,79,32,79,89,77|83|0|-0.6|-1
Robert Sánchez|1997-11-18|29|ESP|GK|67|22000|2029|right|197|5|52,0,1|85,80,83,80,91,81,79,61|84|0|-4.5|-5
Trevoh Chalobah|1999-07-05|27|ENG|CB|67|40000|2027|right|192||50,3,1|75,48,72,68,89,86,89,79|85|0|-3.6|-4
Dodô|1998-11-17|28|BRA|RB|68|16000|2026|right|166||38,2,2|85,60,82,82,77,61,70,87|80|0|-2.3|-2
Marco Brescianini|2000-01-20|26|ITA|CM|68|9000|2029|left|188||30,2,1|68,75,82,73,71,71,79,82|77|0|-1.3|-1
Marin Pongračić|1997-09-11|29|CRO|CB|68|6500|2028|right|193||40,0,0|62,41,66,62,81,81,79,71|77|0|-0.9|-1
Luca Ranieri|1999-04-23|27|ITA|CB|68|6000|2027|left|187||37,2,0|67,43,69,64,79,78,75,68|75|0|-1.1|-1
Arthur Atta|2003-01-14|23|FRA|CM|68|25000|2028|right|189||34,6,4|72,74,89,79,73,80,89,84|86|0|-4.4|-5
João Mário|2000-01-03|26|POR|RB|68|8000|2029|right|178|72|28,2,1|83,59,74,75,76,66,72,80|77|0|-1.5|-2
Luca Lezzerini|1995-03-24|31|ITA|GK|68|350|2027|right|195||1,0,0|65,71,66,61,70,64,59,45|67|0|2.9|3
Álex Jiménez|2005-05-08|21|SPA|RB|68|22000|2027|right|177|2|33,1,1|83,61,78,80,81,73,73,87|86|0|-6.6|-4
Víctor Valdepeñas|2006-10-20|20|ESP|CB|68|6750|2028|left|188||1,0,0|70,43,61,62,78,79,78,70|83|1|-9.3|-4
Beto|1998-01-31|28|GNB|ST|68|18000|2026|right|194||40,10,1|84,82,69,68,34,88,86,77|80|0|-4.2|-4
Alieu Njie|2005-05-14|21|SWE|LW|68|3000|2028|right|185|81|18,1,1|75,65,68,76,36,54,62,70|78|0|-7.3|-2
Cher Ndour|2004-07-27|22|ITA|CM|68|20000|2028|right|190||36,3,1|70,74,86,79,74,81,87,86|83|0|-6.2|-1
Pedro Gonçalves|1998-06-28|28|POR|LW|68|25000|2029|right|173|219|36,14,9|89,82,78,82,44,49,64,77|82|0|-2.3|-2
Wilfried Gnonto|2003-11-05|23|ITA|RW|68|16000|2027|right|170|12|29,1,4|85,72,82,82,42,47,60,81|82|0|-4.8|-3
Franco Mastantuono|2007-08-14|19|ARG|RW|68|45000|2030|left|178|47|35,3,1|83,79,78,90,45,57,61,75|92|0|-6.4|-3
Mateo Pellegrino|2001-10-22|25|ARG|ST|68|15000|2029|left|192||39,12,1|80,81,66,78,33,84,86,73|80|0|-2.4|-3
Viery|2005-01-02|21|BRA|CB|68|6000|2028|left|187|||65,46,70,65,80,72,77,72|82|0|-8.5|-5
Christ Inao Oulaï|2006-04-06|20|CIV|CM|68|23000|2029|right|173||28,2,4|77,72,86,87,72,64,66,82|86|0|-7.4|-3
David de Gea|1990-11-07|36|ESP|GK|68|3500|2027|right|192||39,0,0|83,81,84,79,87,79,76,60|83|0|-2.7|-3
Nicolò Fagioli|2001-02-12|25|ITA|CM|68|16000|2027|right|178||36,2,3|79,66,85,80,73,64,76,87|80|0|-1.9|-2
Oliver Christensen|1999-03-22|27|DEN|GK|68|1400|2027|right|190||9,0,0|76,68,70,60,69,69,65,52|70|0|0.3|1
Fabiano Parisi|2000-11-09|26|ITA|LB|68|6000|2028|left|178||25,1,2|82,58,76,74,73,61,68,78|75|0|-1|-1
Giorgio Cittadini|2002-04-18|24|ITA|CB|69|2400|2027|right|193|64||60,36,60,54,74,76,78,68|72|0|-3.1|-1
Gabriele Calvani|2004-01-12|22|ITA|CB|69|810|2028||0|70||54,30,65,55,71,66,66,58|71|1|-6.8|-1
Ben Lhassine Kone|2000-03-14|26|CIV|CM|69|500|2026|left|172|||67,59,64,67,64,47,57,67|64|0|1.2|1
Wisdom Amey|2005-08-11|21|ITA|CB|69|700|2026|right|187|65||57,29,63,54,68,66,65,58|69|0|-8.3|2
Farès Ghedjemis|2002-09-06|24|ALG|RW|69|600|2029|left|183|||70,62,64,65,35,44,58,62|66|0|-1.5|3
Antonio Raimondo|2004-03-18|22|ITA|ST|69|3000|2026|left|185|65||75,75,64,67,27,72,69,70|78|0|-6.7|-3
Romano Schmid|2000-01-27|26|AUT|AM|69|15000|2026|right|168||38,5,8|84,73,82,87,51,51,54,81|80|0|-2.8|-3
Daniel Bîrligea|2000-04-19|26|ROU|ST|69|4500|2028|right|184||11,5,3|75,76,74,69,26,73,71,72|74|0|-1.1|-1
Matteo Pisseri|1991-11-21|35|ITA|GK|69|450|2027||0|||75,73,74,65,69,68,65,51|72|1|-1.5|-1
Giacomo Calò|1997-02-05|29|ITA|DM|69|750|2026|right|180|||53,52,67,61,67,63,65,72|66|0|2|2
Matteo Cichella|2005-10-04|21|ITA|CM|69|810|2027||0|||58,57,70,72,58,55,65,66|70|1|-8|1
Giorgi Kvernadze|2003-02-07|23|GEO|LW|69|4000|2027|right|188||2,1,0|80,73,70,72,36,61,66,75|77|0|-5.1|-1
Anthony Oyono|2001-04-12|25|GAB|RB|69|2000|2026|right|184|||75,52,67,68,69,62,70,75|70|0|-0.3|0
Lorenzo Palmisani|2004-06-12|22|ITA|GK|69|200|2027|right|0|||65,57,62,56,64,62,57,38|68|0|-5.8|-2
Alessio Zerbin|1999-03-03|27|ITA|RW|69|2000|2027|right|182||33,0,3|77,64,67,73,35,50,59,68|70|0|0.4|1
Kevin Akpoguma|1995-04-19|31|NGA|CB|69|1500|2028|right|192||9,0,0|58,40,64,64,73,75,80,67|72|0|0.5|0
Florian Grillitsch|1995-08-07|31|AUT|DM|69|2500|2028|right|186||34,3,2|59,61,75,64,76,69,85,75|74|0|0.7|1
Ilario Monterisi|2001-12-19|25|ITA|CB|69|2800|2026|right|190|||59,37,64,64,75,75,77,67|72|0|-1.5|-1
Anouar El Azzouzi|2001-05-29|25|MAR|DM|69|650|2028|right|187|||55,53,62,61,67,68,69,70|65|0|1.1|1
Seydou Fini|2006-06-02|20|ITA|RW|69|1000|2027|left|178|70|3,0,0|70,62,63,69,33,44,49,62|72|0|-9.4|0
Luis Hasa|2004-01-06|22|ALB|CM|69|2000|2028|right|172|||62,66,73,74,67,48,63,75|74|0|-6.5|-1
Aleksa Terzić|1999-08-17|27|SRB|LB|69|2500|2027|left|184||6,1,1|76,52,66,71,70,68,74,75|71|0|-0.5|0
Patrizio Masini|2001-01-27|25|ITA|CM|69|4200|2027|right|182|70|31,0,1|64,68,79,74,66,59,71,81|74|0|-0.6|-1
Omar Fayed|2003-07-04|23|EGY|CB|69|600|2026|right|192||8,0,0|57,38,58,53,68,64,72,58|69|0|-4.1|-1
Gabriele Bracaglia|2003-07-19|23|ITA|CB|69|810|2026||0|||55,35,55,54,70,69,70,65|69|1|-4.3|-1
Tomáš Bobček|2001-09-08|25|SVK|ST|69|8000|2029|right|187|||76,78,66,76,35,79,77,69|76|0|-2|-2
Enzo Tchato|2002-11-23|24|CMR|RB|69|1800|2026|right|182|||70,48,67,70,71,63,65,75|73|0|-2.2|-2
Sebastiano Desplanches|2003-03-11|23|ITA|GK|69|1300|2028|left|188|87||74,73,68,65,64,70,66,50|75|0|-4.4|-5
Francesco Gelli|1996-10-15|30|ITA|AM|69|1000|2029|right|173|||67,68,69,73,36,49,47,68|69|0|1|1
Eldin Lolić|2004-05-15|22|BIH|GK|69|75|2028||194|||58,56,59,56,57,51,55,39|61|0|-3|2
Justin Bijlow|1998-01-22|28|NED|GK|70|4000|2028|right|188||17,0,0|76,78,75,69,71,78,72,56|75|0|-0.8|-1
Mario Mitaj|2003-08-06|23|ALB|LB|70|6000|2027|left|180|166||79,59,74,74,75,63,74,80|80|0|-5.3|-4
Kingsley Ehizibue|1995-05-25|31|NED|RB|70|2000|2029|right|189||34,2,0|74,54,73,72,73,73,79,71|73|0|1.5|1
Alex Amorim|2005-05-18|21|BRA|CM|70|8000|2029|right|177||31,2,0|70,70,77,80,73,58,76,82|83|0|-7|-5
Leo Østigård|1999-11-28|27|NOR|CB|70|13000|2029|right|183||34,6,1|74,51,67,68,85,75,80,74|79|0|-2.1|-2
Tommaso Baldanzi|2003-03-23|23|ITA|AM|70|8500|2026|left|170|79|18,1,2|81,74,77,82,45,48,57,75|79|0|-4.9|-3
Vitinha|2000-03-15|26|POR|ST|70|8000|2027|right|178||36,5,2|78,77,73,85,34,71,66,75|77|0|-1.2|-2
Júnior Messias|1991-05-13|35|BRA|RW|70|1100|2026|left|174||22,3,1|70,73,77,82,39,47,59,59|74|0|-1.4|-1
Ethan Meichtry|2005-07-08|21|SUI|CM|70|5000|2029|right|186|||65,69,78,73,68,64,76,80|80|0|-7.9|-4
Cody Drameh|2001-12-08|25|ENG|RB|70|3500|2028|right|175|||77,58,70,71,74,60,63,77|73|0|-1.1|-1
Elias Havel|2003-04-16|23|AUT|ST|70|2200|2029|right|184|||75,73,59,68,30,66,72,63|75|0|-4.5|-1
Milutin Osmajić|1999-07-25|27|MNE|ST|70|2000|2026|right|186||3,0,0|67,74,61,68,31,69,74,66|70|0|-0.5|0
Joi Nuredini|2007-08-05|19|ALB|ST|70|1250|2028|right|191||1,0,0|67,69,54,59,27,69,67,58|73|1|-10.1|0
Stefano Sabelli|1993-01-13|33|ITA|RB|70|1300|2027|right|176||17,0,0|71,52,73,78,76,64,69,72|73|0|0.6|1
Johan Vásquez|1998-10-22|28|MEX|CB|70|12000|2027|left|182||41,1,0|69,48,70,68,85,75,83,73|79|0|-2.6|-2
Hamed Traorè|2000-02-16|26|CIV|LW|70|15000|2029|right|177|137|17,2,2|84,74,77,83,43,56,66,78|79|0|-2.5|-2
Alessandro Marcandalli|2002-10-25|24|ITA|CB|70|14000|2028|right|190||35,1,2|66,44,75,65,81,86,86,75|81|0|-4.2|-4
Lorenzo Colombo|2002-03-08|24|ITA|ST|70|10000|2028|left|183||40,7,3|83,79,68,72,32,78,77,74|79|0|-2.8|-3
David Puczka|2005-01-26|21|AUT|CB|70|2250|2028||0|||60,37,69,55,76,69,67,68|78|1|-8.4|-4
Morten Frendrup|2001-04-07|25|DEN|DM|70|15000|2027|right|178||39,2,0|70,66,81,79,80,73,85,84|80|0|-2.4|-3
Sebastian Otoa|2004-05-13|22|DEN|CB|70|2500|2027|right|198||14,0,0|63,41,59,50,72,81,80,66|77|0|-6.6|-2
Daniele Sommariva|1997-07-18|29|ITA|GK|70|100|2027|right|185||2,0,0|62,57,62,53,52,55,58,38|59|0|4.1|4
Samuel Wiafe|2008-06-22|18|ITA|CM|70|1250|2026||0|||64,61,65,69,60,50,54,71|76|1|-9.7|0
Lorenzo Venturino|2006-06-22|20|ITA|RW|70|5000|2028|right|178||15,0,1|76,70,72,77,34,48,58,71|80|0|-8.8|-2
Mikael Egill Ellertsson|2002-03-11|24|ISL|CM|70|6000|2028|left|182||37,1,2|72,67,78,78,72,68,76,81|77|0|-3|-1
Stephan El Shaarawy|1992-10-27|34|ITA|LW|70|2400|2028|right|178||28,2,3|77,72,77,83,44,52,67,71|77|0|-1.5|-1
Djibril Sow|1997-02-06|29|SUI|CM|70|7500|2028|right|183||37,5,5|69,68,80,79,71,70,77,78|76|0|0.3|0
Franz Stolz|2001-02-14|25|AUT|GK|70|600|2026|right|193|||68,70,65,61,68,62,63,43|67|0|0.8|1
Josep Martínez|1998-05-27|28|ESP|GK|71|10000|2028|right|191||10,0,0|81,82,78,75,80,75,71,57|79|0|-2.3|-2
Aleksandar Stanković|2005-08-03|21|SRB|DM|71|32000|2030|right|185||53,9,4|74,67,81,81,86,83,85,87|88|0|-6.6|-4
John Stones|1994-05-28|32|ENG|CB|71|12000|2028|right|188||19,0,0|68,47,76,69,87,82,85,78|82|0|-2.3|-2
Piotr Zieliński|1994-05-20|32|POL|CM|71|10000|2027|both|180||48,7,4|70,73,90,80,75,71,75,85|81|0|-1.3|-1
Petar Sučić|2003-10-25|23|CRO|CM|71|40000|2029|right|183||52,5,5|78,77,88,82,80,75,84,90|88|0|-4.9|-3
Marcus Thuram|1997-08-06|29|FRA|ST|71|50000|2027|right|192||44,18,8|91,80,73,81,32,93,93,77|84|0|0.1|0
Lautaro Martínez|1997-08-22|29|ARG|ST|71|85000|2028|right|174||43,22,6|90,92,77,88,39,76,89,79|88|0|0.2|0
Luis Henrique|2001-12-14|25|BRA|RW|71|22000|2029|right|181||42,1,3|85,77,76,86,47,64,67,79|81|0|-2.3|-2
Raffaele Di Gennaro|1993-10-03|33|ITA|GK|71|300|2029|right|188||1,0,0|73,69,68,61,66,65,64,46|69|0|2.1|2
Ange-Yoan Bonny|2003-10-25|23|CIV|ST|71|35000|2029|right|189||50,7,9|84,83,83,81,40,83,87,79|87|0|-3.9|-4
Andy Diouf|2003-05-17|23|FRA|CM|71|20000|2029|left|187||29,4,0|70,82,82,80,76,77,83,87|83|0|-4.9|-2
Hakan Çalhanoğlu|1994-02-08|32|TUR|DM|71|16000|2026|right|178||32,12,7|56,74,95,79,79,78,83,88|83|0|2|2
Curtis Jones|2001-01-30|25|ENG|CM|71|35000|2026|right|185||49,3,3|76,74,88,85,79,76,84,90|84|0|-3.8|-4
Henrikh Mkhitaryan|1989-01-21|37|ARM|CM|71|3000|2026|both|177||38,4,3|61,71,92,82,69,71,75,78|80|0|-1.8|-2
Nicolò Barella|1997-02-07|29|ITA|CM|71|50000|2028|right|175||44,3,9|82,76,91,87,78,68,82,90|85|0|0.7|1
Manuel Akanji|1995-07-19|31|SUI|CB|71|17000|2027|right|188||48,2,0|67,49,80,70,85,85,91,76|83|0|-0.1|0
Benjamin Pavard|1996-03-28|30|FRA|CB|71|12000|2027|right|186||35,1,2|70,46,73,65,84,82,82,74|80|0|-0.5|0
Carlos Augusto|1999-01-07|27|BRA|LB|71|23000|2027|left|184||45,2,2|84,57,83,80,79,76,79,86|81|0|-1.8|-2
Yann Bisseck|2000-11-29|26|GER|CB|71|50000|2028|right|196||35,3,3|74,51,80,66,86,91,91,78|85|0|-3|-3
Federico Dimarco|1997-11-10|29|ITA|LB|71|50000|2026|left|175||46,8,18|87,66,94,83,83,69,75,89|85|0|-0|0
Ivan Provedel|1994-03-17|32|ITA|GK|71|3000|2028|right|194||29,0,0|76,76,78,72,84,79,77,56|77|0|0.6|1
Pio Esposito|2005-06-28|21|ITA|ST|71|45000|2029|right|191||48,10,6|83,87,75,79,35,85,85,74|92|0|-5.6|-6
Alessandro Bastoni|1999-04-13|27|ITA|CB|71|65000|2027|left|190||39,2,6|73,55,87,72,88,91,91,79|87|0|0.2|0
Djed Spence|2000-08-09|26|ENG|LB|71|30000|2028|right|184||47,0,0|87,65,81,78,84,77,81,88|83|0|-2.5|-2
Kamil Grabara|1999-01-08|27|POL|GK|72|12000|2027|right|195|114|35,0,0|84,77,82,76,83,79,79,59|81|0|-2.5|-3
Zeki Çelik|1997-02-17|29|TUR|RB|72|14000|2028|right|180||47,1,4|85,63,81,79,77,73,76,80|79|0|-1|-1
Bremer|1997-03-18|29|BRA|CB|72|35000|2028|right|188||31,4,3|77,50,78,70,86,82,89,78|83|0|0.6|1
Federico Gatti|1998-06-24|28|ITA|CB|72|14000|2029|right|190||29,4,0|72,51,72,66,78,89,86,77|79|0|-2.4|-2
Manuel Locatelli|1998-01-08|28|ITA|DM|72|25000|2029|right|185||48,3,2|67,70,82,84,82,76,90,88|82|0|-1.3|-1
Lloyd Kelly|1998-10-06|28|ENG|CB|72|23000|2028|left|189||47,2,2|78,47,76,65,86,81,84,78|82|0|-3|-3
Francisco Conceição|2002-12-14|24|POR|RW|72|30000|2029|left|166||45,4,5|94,77,75,86,46,48,63,85|86|0|-3.7|-5
Teun Koopmeiners|1998-02-28|28|NED|DM|72|14000|2028|left|185||49,2,1|71,69,80,78,77,85,84,83|79|0|-0.1|0
Randal Kolo Muani|1998-12-05|28|FRA|ST|72|20000|2027|right|187||42,5,4|83,80,76,77,31,85,87,73|81|0|-0.8|-1
Kenan Yıldız|2005-05-04|21|TUR|LW|72|75000|2029|both|187||51,11,10|87,78,84,95,51,71,76,86|94|0|-2.7|-5
Edon Zhegrova|1999-03-31|27|KOS|RW|72|10000|2029|left|180||27,0,0|84,73,69,83,43,57,63,74|78|0|0.3|0
Douglas Luiz|1998-05-09|28|BRA|CM|72|18000|2028|right|177||33,1,2|73,70,83,85,74,66,74,89|80|0|-2.1|-2
Jérémie Boga|1997-01-03|29|CIV|LW|72|8000|2028|right|172||37,6,3|80,76,70,80,35,49,61,79|77|0|-0.1|-1
Arkadiusz Milik|1994-02-28|32|POL|ST|72|1500|2026|left|186||2,0,0|76,71,63,68,32,78,80,66|72|0|0.9|1
Pierre Kalulu|2000-06-05|26|FRA|CB|72|32000|2028|right|182||50,2,7|77,49,78,68,90,81,79,80|84|0|-1.6|-2
Kerim Alajbegović|2007-09-21|19|BIH|LW|72|22000|2030|both|186||14,3,1|84,72,79,81,41,65,65,78|87|0|-7.9|-2
Jeff Ekhator|2006-11-11|20|ITA|ST|72|18000|2030|right|188||32,4,0|84,80,66,78,33,77,82,76|87|0|-7.7|-4
Khéphren Thuram|2001-03-26|25|FRA|CM|72|38000|2028|right|192||46,4,5|76,74,90,84,77,80,90,88|84|0|-3.1|-3
Andrea Cambiaso|2000-02-20|26|ITA|LB|72|20000|2028|both|182||48,3,5|82,62,82,77,83,72,81,84|81|0|-1.1|-1
Weston McKennie|1998-08-28|28|USA|CM|72|30000|2029|right|180||52,9,9|75,75,90,84,75,68,82,88|83|0|-3.2|-3
Carlo Pinsoglio|1990-03-16|36|ITA|GK|72|200|2026|left|194|||71,64,71,65,72,70,68,50|69|0|0.1|0
Daniele Rugani|1994-07-29|32|ITA|CB|72|2000|2027|right|190||15,0,0|58,41,77,58,76,75,80,68|74|0|0.3|0
Jhon Lucumí|1998-06-26|28|COL|CB|72|22000|2026|left|187||46,1,1|72,52,75,70,88,80,83,75|82|0|-3.4|-3
Nick Woltemade|2002-02-14|24|GER|ST|72|55000|2030|right|198|16|54,12,5|76,86,78,87,41,94,94,79|88|0|-3.3|-5
Nico González|1998-04-06|28|ARG|LW|72|22000|2028|left|180||42,5,1|87,76,75,85,46,64,67,81|81|0|-2.2|-2
Juan Cabal|2001-01-08|25|COL|LB|72|7000|2028|left|186||19,2,1|76,57,73,76,76,76,81,78|76|0|-1.2|-2
Neto|1989-07-19|37|BRA|GK|72|900|2026|right|190|||81,71,78,69,73,75,69,54|76|0|-1.4|-2
Diogo Leite|1999-01-23|27|POR|CB|73|12000|2027|left|190||25,0,1|68,45,67,62,83,83,81,75|79|0|-2.5|-3
Luca Pellegrini|1999-03-07|27|ITA|LB|73|4500|2026|left|178||26,1,0|80,55,70,75,71,67,75,78|74|0|-0.6|-1
Danilho Doekhi|1998-06-30|28|NED|CB|73|13000|2028|right|190||37,7,1|69,52,71,67,81,85,87,72|80|0|-2.8|-3
Nicolò Rovella|2001-12-04|25|ITA|DM|73|23000|2027|right|179||12,0,1|76,68,84,78,82,76,86,80|81|0|-2.8|-3
Fisayo Dele-Bashiru|2001-02-06|25|NGA|CM|73|6000|2027|right|186||34,2,2|65,64,82,71,71,66,77,82|75|0|-0.7|-1
Bruno Galassi|2007-02-07|19|ESP|CM|73|1875|2029||0|||65,60,68,73,64,56,62,77|78|1|-10.6|-3
Andrea Pinamonti|1999-05-19|27|ITA|ST|73|15000|2026|right|185||37,9,4|78,81,74,78,39,83,80,77|80|0|-2.6|-3
Mattia Zaccagni|1995-06-16|31|ITA|LW|73|7500|2028|right|177||29,4,2|83,73,77,83,45,53,67,77|79|0|1.1|1
Gustav Isaksen|2001-04-19|25|DEN|RW|73|15000|2027|left|181||34,5,1|85,75,76,81,44,57,68,78|79|0|-1.7|-2
Tijjani Noslin|1999-07-07|27|NED|RW|73|8000|2028|right|178||33,5,3|82,72,74,78,42,55,62,80|76|0|-1.2|-1
Romano Floriani Mussolini|2003-01-27|23|ITA|RB|73|2500|2027|right|188||29,0,3|70,54,72,68,74,69,71,73|76|0|-3.9|-2
Davide Frattesi|1999-09-22|27|ITA|CM|73|22000|2027|right|178|71|33,0,3|82,69,89,82,70,68,79,83|81|0|-3|-3
Nuno Tavares|2000-01-26|26|POR|LB|73|12000|2028|left|183||27,0,1|84,57,76,78,76,74,74,84|78|0|-1.8|-2
Reda Belahyane|2004-06-01|22|MAR|DM|73|6800|2028|right|173||14,0,2|65,61,73,76,82,65,75,80|82|0|-6.8|-5
Matteo Cancellieri|2002-02-12|24|ITA|RW|73|7000|2026|left|185||34,4,2|75,80,71,78,40,58,69,75|79|0|-2.6|-3
Alfonso Pedraza|1996-04-09|30|ESP|LB|73|2500|2028|left|184||35,1,4|73,53,73,75,72,70,72,75|73|0|1.4|1
Kenneth Taylor|2002-05-16|24|NED|CM|73|25000|2029|left|182||39,5,6|78,75,87,83,77,77,80,85|84|0|-3.9|-5
Oliver Provstgaard|2003-06-04|23|DEN|CB|73|16000|2028|left|194||27,0,0|66,46,66,65,83,86,86,70|81|0|-5.2|-3
Adrian Przyborek|2007-01-01|19|POL|AM|73|6000|2029|right|184||1,0,0|74,67,76,77,40,60,63,70|80|0|-9.7|0
Manuel Lazzari|1993-11-29|33|ITA|RB|73|2000|2026|right|174||24,0,1|75,55,76,79,77,59,66,76|75|0|0.4|0
Danilo Cataldi|1994-08-06|32|ITA|DM|73|3500|2026|right|180||30,3,3|62,64,86,72,74,67,79,77|76|0|0.1|0
Christos Mandas|2001-09-17|25|GRE|GK|73|8000|2028|right|189||1,0,0|76,81,82,72,77,79,71,58|79|0|-2.4|-3
Josip Šutalo|2000-02-28|26|CRO|CB|73|12000|2027|right|185|162|34,0,0|70,49,72,65,83,80,79,71|79|0|-2.2|-2
Edoardo Motta|2005-01-13|21|ITA|GK|73|8000|2029|right|194||11,0,0|81,80,76,71,79,76,73,50|83|0|-8|-5
Alessio Furlanetto|2002-02-07|24|ITA|GK|73|350|2027|right|191||2,0,0|61,64,67,62,68,62,60,46|65|0|-0.9|2
Davide Renzetti|2006-06-09|20|ITA|GK|73|100|2027|right|194|||59,57,59,52,56,55,51,37|63|0|-5.2|2
Federico Serra|2006-01-03|20|ITA|ST|73|450|2027|right|0|||65,64,51,62,22,61,61,59|70|0|-7.8|0
Valerio Farcomeni|2006-01-18|20|ITA|CM|73|3375|2029|right|176|||72,60,75,77,68,57,67,72|79|1|-9.3|-2
Filipe Bordon|2005-06-24|21|BRA|CB|73|800|2027|right|193|||55,38,57,53,69,70,68,62|70|0|-8.5|2
Adam Marušić|1992-10-17|34|MNE|RB|73|2500|2027|right|185||37,1,2|76,53,75,78,85,76,70,74|78|0|-1.7|-2
Albert Guðmundsson|1997-06-15|29|ISL|AM|73|12000|2028|right|177|68|36,6,4|79,73,81,83,50,57,66,76|78|0|-0.7|0
Marco Bleve|1995-10-18|31|ITA|GK|74|150|2026|right|184|||63,65,66,59,57,62,56,47|63|0|3.2|3
Ali Dembélé|2004-01-05|22|FRA|RB|74|300|2027|right|189|81|4,0,0|64,41,59,60,61,63,61,66|67|0|-5.6|-1
Corrie Ndaba|1999-12-25|27|IRL|LB|74|900|2027|left|188||15,0,0|66,47,66,65,65,68,70,75|67|0|1|0
Kialonda Gaspar|1997-09-27|29|ANG|CB|74|3000|2026|right|193||27,0,0|58,41,62,56,75,76,80,61|72|0|0.7|1
Jamil Siebert|2002-04-02|24|GER|CB|74|4500|2027|right|193||23,1,0|64,38,65,61,75,82,82,66|76|0|-3.2|-1
Amar Fatah|2004-02-19|22|SWE|LW|74|800|2026|right|180||33,9,3|70,68,61,66,33,48,56,68|70|0|-5.4|2
Sadik Fofana|2003-05-16|23|TOG|DM|74|800|2028|right|192||5,0,0|52,53,62,57,68,73,78,70|69|0|-3.7|-1
Nikola Štulić|2001-09-08|25|SRB|ST|74|3500|2028|right|188||39,6,0|77,73,59,71,29,73,78,67|73|0|-0|0
Medon Berisha|2003-10-21|23|ALB|CM|74|5000|2027|right|186||14,2,3|65,71,80,74,64,67,78,78|77|0|-4.5|-2
Konan N'Dri|2000-10-27|26|NIG|RW|74|1500|2026|left|174||28,2,0|76,63,63,73,36,40,56,66|69|0|0.7|1
Youssef Maleh|1998-08-22|28|MAR|CM|74|1500|2026|left|179||23,1,0|67,63,72,71,65,56,65,72|69|0|0.5|0
Omri Gandelman|2000-05-16|26|ISR|AM|74|3000|2028|left|188||37,9,2|69,73,71,75,47,68,72,69|72|0|-0|0
Danilo Veiga|2002-09-25|24|POR|RB|74|2500|2026|right|183||38,0,1|76,48,66,71,73,69,69,75|74|0|-2.1|-3
Gaby Jean|2000-02-19|26|FRA|CB|74|1500|2026|left|191||7,0,0|59,44,63,54,70,75,76,66|69|0|-0.4|0
Ivan Ilić|2001-03-17|25|SRB|CM|74|7000|2026|left|186|81|8,0,0|66,68,79,79,69,74,75,82|76|0|-1.6|-2
Paco Esteban|2006-05-02|20|ESP|ST|74|1350|2026||0|||71,68,64,62,23,66,67,62|75|1|-9.2|-2
Antonino Gallo|2000-01-05|26|ITA|LB|74|3500|2026|left|183||39,0,4|76,57,77,70,72,70,74,75|73|0|-0.7|0
Olaf Gorter|2005-01-31|21|NED|DM|74|1350|2028|right|185||3,0,0|59,53,72,66,64,67,74,74|73|1|-7.9|1
Lassana Coulibaly|1996-04-10|30|MLI|CM|74|2200|2026|right|183||39,3,1|66,68,77,77,61,67,72,77|73|0|0.7|0
Wladimiro Falcone|1995-04-12|31|ITA|GK|74|3500|2027|right|195||39,0,0|80,79,75,69,82,79,75,58|78|0|-0.8|-1
Elijah Scott|2006-02-03|20|USA|CB|74|1350|2026|right|0|||63,35,61,62,71,68,65,62|74|1|-9.8|0
Alexandru Borbei|2003-06-27|23|ROU|GK|74|150|2027|right|191|||58,56,65,56,64,62,51,40|63|0|-3|1
Plamen Penev|2008-04-22|18|BUL|GK|74|750|2029|left|193|||65,61,66,59,67,64,60,41|72|1|-9.8|1
Tiago Gabriel|2004-12-26|22|POR|CB|74|15000|2026|right|196||39,2,0|67,45,74,62,80,90,88,76|85|0|-7|-5
Santiago Pierotti|2001-04-03|25|ARG|RW|74|4000|2026|right|189||39,1,2|78,67,69,77,38,60,71,73|73|0|-0.2|0
Willem Geubbels|2001-08-16|25|FRA|ST|74|5000|2029|right|186||24,5,0|72,77,60,75,38,73,78,72|74|0|-0.8|-1
Mohamed Kaba|2001-10-27|25|GUI|CM|74|2500|2026|right|185||29,1,2|68,67,74,73,67,60,72,72|71|0|0.2|0
Oumar Ngom|2004-03-09|22|MTN|DM|74|3000|2028|right|190||26,0,1|58,57,71,72,71,75,82,76|77|0|-5.8|-2
Niko Kovač|2005-04-08|21|BIH|DM|74|1350|2028|both|185|||58,54,66,62,70,69,76,69|72|1|-7.9|0
Joël Monteiro|1999-08-05|27|SUI|LW|74|3500|2026|right|191||9,3,2|74,71,68,76,43,58,67,73|73|0|-0.7|-1
Pietro Terracciano|1990-03-08|36|ITA|GK|75|900|2026|right|193||2,0,0|75,79,77,67,76,76,70,54|76|0|-1.6|-2
Pervis Estupiñán|1998-01-21|28|ECU|LB|75|12000|2029|left|175||24,1,1|82,64,80,76,78,66,72,81|78|0|-1.9|-2
Koni De Winter|2002-06-12|24|BEL|CB|75|23000|2029|right|191||29,1,1|72,52,75,70,83,86,86,74|84|0|-3.8|-3
Ruben Loftus-Cheek|1996-01-23|30|ENG|CM|75|8500|2026|right|191||32,3,1|65,74,81,78,74,74,79,87|78|0|0|0
Gonçalo Ramos|2001-06-20|25|POR|ST|75|30000|2030|right|185||45,11,1|76,90,71,80,35,78,83,77|83|0|-2.7|-3
Christian Pulisic|1998-09-18|28|USA|RW|75|40000|2026|right|177||36,10,5|95,77,80,85,40,63,63,78|84|0|0.2|0
Adrien Rabiot|1995-04-03|31|FRA|CM|75|18000|2027|left|191||35,6,6|75,82,88,81,74,80,85,90|83|0|-1.3|-1
Sankhoun Diawara|2006-01-13|20|FRA|CB|75|8100|2029||0|||68,42,67,64,80,75,77,67|85|1|-9|-6
Luka Modrić|1985-09-09|41|CRO|CM|75|3500|2027|right|172||43,2,4|50,70,95,86,79,66,67,73|81|0|1.3|1
Mike Maignan|1995-07-03|31|FRA|GK|75|20000|2030|right|191||44,0,0|88,84,86,83,85,85,81,61|86|0|0.3|0
Omari Hutchinson|2003-10-30|23|ENG|AM|75|30000|2029|left|174|17|41,1,8|84,76,87,86,47,58,68,79|85|0|-4.2|-3
Samuel Chukwueze|1999-05-22|27|NGA|RW|75|18000|2027|left|172||31,3,6|88,76,80,81,43,51,58,78|80|0|-3.3|-3
Diego Moreira|2004-08-06|22|BEL|LW|75|25000|2028|left|179||28,4,8|87,79,82,81,48,60,70,82|85|0|-5.8|-2
Fikayo Tomori|1997-12-19|29|ENG|CB|75|17000|2026|right|185||37,0,3|72,46,76,73,86,77,81,76|81|0|-0.9|-1
Christian Comotto|2008-04-25|18|ITA|CM|75|4500|2027||0|||67,60,74,73,66,56,64,76|78|1|-10.1|0
Ardon Jashari|2002-07-30|24|SUI|DM|75|25000|2029|left|181||18,0,1|73,65,83,81,83,77,89,80|84|0|-3.9|-5
Strahinja Pavlović|2001-05-24|25|SRB|CB|75|40000|2027|left|194||38,5,1|69,51,73,71,87,93,87,81|84|0|-3.4|-3
Davide Bartesaghi|2005-12-29|20|ITA|LB|75|22000|2029|left|193||33,2,1|81,59,80,75,80,83,85,82|87|0|-7.1|-3
Mario Gila|2000-08-29|26|ESP|CB|75|30000|2030|right|185||35,0,0|77,50,75,70,87,86,84,77|84|0|-2.5|-3
Valeri Vladimirov|2008-06-05|18|BUL|CB|75|4500|2028|right|190|||63,40,70,59,74,72,69,64|81|1|-10.7|-1
Filippo Terracciano|2003-02-08|23|ITA|CB|75|4500|2027|right|186||37,2,0|66,41,66,66,80,74,74,70|80|0|-4.9|-5
Matteo Gabbia|1999-10-21|27|ITA|CB|75|17000|2028|right|185||31,0,0|75,46,74,71,85,80,77,70|80|0|-0.3|0
Alexis Saelemaekers|1999-06-27|27|BEL|RW|75|20000|2030|right|180||41,4,5|89,75,80,82,51,63,70,80|81|0|-2.3|-2
Alphadjo Cisse|2006-10-22|20|ITA|AM|75|6000|2026|right|181|||76,70,76,78,46,58,62,69|81|0|-9|-2
Francesco Camarda|2008-03-10|18|ITA|ST|75|15000|2027|right|189||23,1,1|78,78,64,71,32,81,73,72|87|0|-8.2|-3
Yunus Musah|2002-11-29|24|USA|CM|75|14000|2027|right|178||29,2,1|72,73,83,81,73,65,74,86|81|0|-3.4|-4
Lorenzo Torriani|2005-01-31|21|ITA|GK|75|800|2029|right|197|||70,66,65,65,73,65,66,44|74|0|-8.4|-4
Noel Törnqvist|2002-02-01|24|SWE|GK|76|2000|2027|left|195|67||73,72,71,70,75,72,62,50|76|0|-2.8|-3
Saba Goglichidze|2004-06-25|22|GEO|CB|76|3500|2029|right|192|82|9,0,0|61,37,63,55,74,80,83,65|77|0|-6.9|-2
Lorenzo Lucchesi|2003-05-09|23|ITA|CB|76|1350|2027|left|190|||58,36,62,55,71,70,74,63|71|1|-4.4|-1
Jan Ziółkowski|2005-06-05|21|POL|CB|76|12000|2029|right|194|79|29,1,1|68,38,71,61,78,84,87,75|85|0|-7.3|-4
Yvan Maye|2006-03-21|20|FRA|CB|76|1350|2027|left|190|71||62,36,63,55,67,72,74,61|76|1|-9.8|-2
Valentin Antov|2000-11-09|26|BUL|CB|76|800|2026|right|187|||53,32,60,55,70,67,69,60|66|0|0.5|1
Ricardo Mangas|1998-03-19|28|POR|LB|76|2000|2028|left|179|219|20,2,1|75,57,71,68,68,59,63,76|70|0|0.2|0
Manga Foe Ondoa|2005-12-12|21|FRA|AM|76|400|2027|right|183|||61,62,64,64,35,50,57,60|67|0|-7.3|3
Gustavo Varela|2005-01-30|21|POR|ST|76|3000|2027|right|184||32,6,3|72,72,67,72,28,70,75,67|78|0|-7.2|-2
Patrick Cutrone|1998-01-03|28|ITA|ST|76|5000|2028|right|183||17,1,0|77,76,64,75,31,71,76,75|75|0|-1.4|-2
Omari Forson|2004-07-20|22|ENG|RW|76|2000|2027|left|179|||72,67,67,74,37,50,56,70|74|0|-6.3|-2
Ebenezer Akinsanmiro|2004-11-25|22|NGA|CM|76|7000|2028|right|184|71|25,0,1|67,63,79,80,75,66,80,79|82|0|-6.2|-5
Cyril Ngonge|2000-05-26|26|BEL|RW|76|7000|2027|left|180|77|32,1,4|81,70,74,79,40,54,65,74|76|0|-1.1|-1
Keita Baldé|1995-03-08|31|SEN|LW|76|900|2026|both|178|||72,64,66,74,38,48,52,70|69|0|1.4|1
Samuele Birindelli|1999-07-19|27|ITA|RB|76|2500|2027|right|176|||76,53,70,71,69,62,62,79|71|0|-0.7|-1
Demba Thiam|1998-03-05|28|SEN|GK|76|350|2027|right|202|||60,66,65,60,73,62,63,44|64|0|1.6|2
Leonardo Colombo|2005-06-04|21|ITA|DM|76|400|2028|right|179|||57,51,62,64,64,58,61,64|69|0|-6.9|-1
Exequiel Zeballos|2002-04-24|24|ARG|RW|76|7000|2028|right|175|||86,69,68,78,39,54,62,77|79|0|-3.4|-4
Adam Bakoune|2006-02-06|20|MAR|CB|76|1350|2027||0|||56,36,58,58,69,75,70,64|76|1|-9.8|-2
Patrick Ciurria|1995-02-09|31|ITA|RW|76|1000|2027|both|178|||71,69,72,70,32,46,56,68|70|0|1.3|1
Idrissa Touré|1998-04-29|28|GER|RW|76|5000|2026|right|188||34,1,1|78,65,73,79,45,65,67,71|74|0|-0.4|0
Andrea Colpani|1999-05-11|27|ITA|AM|76|6000|2027|left|184|||72,72,78,78,41,60,70,71|75|0|-1.7|-2
Matteo Pessina|1997-04-21|29|ITA|CM|76|5000|2026|left|187|||66,66,79,79,67,66,71,80|75|0|-0.7|-1
Aljaž Strajnar|2007-08-16|19|SVN|GK|76|750|2028||0|||65,69,66,60,66,60,62,45|74|1|-10.2|-2
Andrea Carboni|2001-02-04|25|ITA|CB|76|2500|2028|left|187|||62,41,64,56,74,74,77,68|72|0|-1.2|-2
Jay Robinson|2007-03-15|19|ENG|LW|76|8000|2028|right|176|23||83,73,68,75,38,46,55,71|82|0|-9.3|-2
Dany Mota|1998-05-02|28|POR|ST|76|5000|2026|right|180|||80,79,66,68,34,67,69,69|74|0|-1.5|-1
Eddy Kouadio|2006-05-07|20|ITA|CB|76|2500|2026|right|191|68|3,0,0|62,38,60,57,73,76,73,66|77|0|-9.7|-1
Kevin Martins|2005-01-31|21|ITA|RW|76|1350|2026|right|180|||71,66,68,69,32,47,55,66|73|1|-8.1|-1
Mathis Mout|2007-08-06|19|ITA|CM|76|750|2028||0|||65,57,68,64,59,51,58,63|70|1|-8.7|3
Michael Folorunsho|1998-02-07|28|ITA|CM|76|5000|2028|right|190|77|28,2,0|68,67,78,75,69,71,78,79|74|0|-0.9|0
Alex Meret|1997-03-22|29|ITA|GK|77|8000|2026|left|190||12,0,1|81,78,81,73,74,75,77,57|78|0|1.5|2
Costantino Favasuli|2004-04-26|22|ITA|LW|77|200|2028|right|0|93||65,56,61,61,27,36,46,57|66|0|-4.9|0
Alessandro Buongiorno|1999-06-06|27|ITA|CB|77|30000|2028|left|190||42,0,1|78,43,67,71,87,86,87,79|83|0|-1.3|-1
Benoît Badiashile|2001-03-26|25|FRA|CB|77|15000|2029|left|194|5|16,0,0|68,46,74,65,81,84,86,75|80|0|-2.8|-3
Billy Gilmour|2001-06-11|25|SCO|DM|77|20000|2028|right|170||20,1,0|75,66,80,78,85,67,77,87|81|0|-2.8|-3
David Neres|1997-03-03|29|BRA|RW|77|23000|2027|left|176||25,6,4|88,75,80,83,46,59,70,82|81|0|-1.3|-1
Scott McTominay|1996-12-08|30|SCO|CM|77|40000|2027|right|193||47,14,4|73,86,88,84,78,90,94,93|86|0|-0.7|-1
Kevin De Bruyne|1991-06-28|35|BEL|AM|77|8000|2026|right|181||24,6,4|63,82,94,85,48,64,72,78|84|0|0.4|0
Amir Rrahmani|1994-02-24|32|KOS|CB|77|10000|2026|right|192||27,2,1|66,47,73,67,86,81,88,76|82|0|0.4|0
Nikita Contini|1996-05-21|30|UKR|GK|77|400|2030|right|190||1,0,0|64,68,68,63,68,65,66,50|66|0|2.7|3
Rafa Marín|2002-05-19|24|ESP|CB|77|12000|2028|right|191||31,1,1|66,44,73,64,80,84,85,76|82|0|-3.7|-6
Mathías Olivera|1997-10-31|29|URU|LB|77|15000|2029|left|185||36,0,2|85,57,77,76,78,79,78,85|79|0|-0.9|0
Rasmus Højlund|2003-02-04|23|DEN|ST|77|60000|2029|left|191||44,16,8|81,89,82,83,39,91,87,82|92|0|-5.2|-6
Lorenzo Lucca|2000-09-10|26|ITA|ST|77|20000|2029|right|201||32,3,0|79,80,70,77,29,90,92,75|81|0|-3.6|-4
Matteo Politano|1993-08-03|33|ITA|RW|77|5000|2027|left|171||44,2,6|81,76,82,86,46,51,57,70|80|0|-0.2|0
Giovanni Di Lorenzo|1993-08-04|33|ITA|RB|77|7500|2027|right|183||35,2,3|82,62,82,79,83,78,82,85|82|0|0.2|0
Giovane|2003-11-24|23|BRA|ST|77|12000|2029|left|184||36,3,6|88,76,71,80,39,76,77,74|83|0|-4.5|-6
Antonio Vergara|2003-01-16|23|ITA|AM|77|15000|2029|left|182||19,3,4|76,78,80,83,47,64,72,79|83|0|-5.2|-5
Alisson Santos|2002-09-27|24|BRA|LW|77|28000|2029|right|177||43,7,3|88,81,79,83,44,60,66,83|83|0|-3.3|-2
Sam Beukema|1998-11-17|28|NED|CB|77|22000|2029|right|188||32,2,0|76,46,76,64,85,84,81,73|82|0|-2.8|-3
Vanja Milinković-Savić|1997-02-20|29|SRB|GK|77|20000|2029|right|202||38,0,1|84,81,86,71,90,82,80,57|83|0|-3.4|-3
Luca Marianucci|2004-07-23|22|ITA|CB|77|7000|2029|right|186||13,0,1|64,42,68,63,81,81,74,66|82|0|-6.9|-3
Leonardo Spinazzola|1993-03-25|33|ITA|LB|77|3500|2027|right|186||42,3,5|74,59,81,74,79,78,83,80|78|0|0.4|0
Stanislav Lobotka|1994-11-25|32|SVK|DM|77|10000|2026|right|168||41,1,1|71,69,87,80,85,65,75,82|82|0|2.5|2
Noa Lang|1999-06-17|27|NED|LW|77|22000|2029|right|176||46,3,5|91,75,77,83,46,56,67,76|81|0|-2.3|-2
Frank Anguissa|1995-11-16|31|CMR|CM|77|15000|2026|right|184||22,4,2|70,77,86,84,75,71,84,86|82|0|0.3|0
Abdoulaye Ndiaye|2002-04-10|24|SEN|CB|78|6000|2028|left|195||12,0,0|64,42,61,57,76,85,87,65|79|0|-3.6|-4
Vincent Sierro|1995-10-08|31|SUI|CM|78|3500|2026|right|185|||70,69,81,78,67,68,67,77|75|0|0|0
Lautaro Valenti|1999-01-14|27|ARG|CB|78|2000|2026|left|188||28,0,0|60,37,65,57,73,70,76,66|70|0|0.2|1
Ousmane Diallo|2007-06-12|19|SPA|ST|78|1250|2026||0|||71,66,56,68,22,61,64,61|74|1|-10|1
Benjamin Cremaschi|2005-03-02|21|USA|CM|78|4000|2030|right|180||9,0,0|68,67,75,74,71,63,75,76|78|0|-7.8|-3
David Romero|2003-03-25|23|ARG|ST|78|5000|2029|right|179|||73,77,70,76,26,70,69,74|76|0|-4.9|-1
Adrián Bernabé|2001-05-26|25|ESP|CM|78|15000|2026|left|170||34,3,2|76,69,81,86,74,62,72,87|79|0|-1.9|-2
Pontus Almqvist|1999-07-10|27|SWE|RW|78|1800|2026|left|183||14,0,1|74,65,70,71,40,54,57,68|70|0|0.2|0
Emanuele Valeri|1998-12-07|28|ITA|LB|78|3000|2027|left|180||35,0,4|78,50,71,71,71,61,70,72|72|0|0.3|0
Enrico Delprato|1999-11-10|27|ITA|RB|78|6000|2026|right|183||38,2,0|78,56,72,71,80,70,74,77|76|0|-1.3|-2
Mandela Keita|2002-05-10|24|BEL|DM|78|20000|2028|right|180||40,1,1|69,64,81,79,85,74,80,86|82|0|-4|-2
El Bilal Touré|2001-10-03|25|MLI|LW|78|13000|2027|right|185|64|26,5,5|88,72,80,78,46,59,71,78|79|0|-2.3|-2
Matija Frigan|2003-02-11|23|CRO|ST|78|7000|2029|left|185||4,1,0|77,78,67,75,32,76,73,67|80|0|-5|-2
Simone Ghidotti|2000-03-19|26|ITA|GK|78|350|2029|right|193|||64,66,65,58,63,66,64,45|64|0|1.5|2
Nesta Elphege|2001-01-09|25|FRA|ST|78|4000|2029|left|196||9,2,1|73,74,59,70,32,83,77,72|73|0|-1.1|-1
Thomás de Martis|2008-06-26|18|ARG|ST|78|125|2026|right|185|||59,57,45,50,18,53,49,50|65|0|-4.6|3
Sascha Britschgi|2006-08-27|20|SUI|RB|78|10000|2029|right|182||31,1,2|80,55,77,75,76,68,73,79|85|0|-7.9|-6
Franco Carboni|2003-04-04|23|ARG|LB|78|900|2029|left|190||9,0,0|67,49,67,59,67,73,71,72|71|0|-3.8|0
Giovanni Daffara|2004-12-05|22|ITA|GK|78|600|2027|right|194|||68,65,67,59,69,68,63,48|69|0|-6.3|1
Christian Ordóñez|2004-07-24|22|ARG|CM|78|6500|2029|right|177||31,1,0|74,69,78,77,72,63,74,80|79|0|-6|-2
Diego Carlos|1993-03-15|33|BRA|CB|78|5000|2027|right|185|185|31,1,1|65,45,74,67,84,79,85,67|80|0|-1.2|-1
Mariano Troilo|2003-06-28|23|ARG|CB|78|10000|2029|both|194||23,1,0|67,45,67,61,79,84,86,78|80|0|-5.2|-1
Edoardo Corvi|2001-03-23|25|ITA|GK|78|1500|2028|right|187||17,0,0|73,73,71,61,71,67,70,53|71|0|0.1|0
Hans Nicolussi Caviglia|2000-06-18|26|ITA|DM|78|6000|2029|right|184||26,0,4|62,63,82,69,74,67,79,79|75|0|-1.2|-1
Abdou-Salam Konate|2006-11-25|20|SEN|CM|78|2250|2026|right|189|||66,65,74,70,60,69,73,72|77|1|-9.3|-1
Dominik Drobnič|2007-04-05|19|SVN|CB|78|1250|2028|left|0|||60,35,63,55,67,70,69,62|73|1|-10.6|2
Simone Lontani|2008-01-17|18|ITA|CM|78|1250|2026||0|||64,57,70,70,60,51,50,63|75|1|-9.8|0
Giovanni Fabbian|2003-01-14|23|ITA|AM|78|10000|2029|right|190|68|37,2,1|73,75,77,82,41,72,74,78|80|0|-4.4|-3
Devyne Rensch|2003-01-18|23|NED|RB|79|8500|2028|right|181||32,1,5|78,61,84,76,73,71,79,78|80|0|-4.3|-4
Konstantinos Koulierakis|2003-11-28|23|GRE|CB|79|25000|2028|left|188||31,4,1|68,53,70,68,86,86,86,73|87|0|-4.9|-7
Bryan Cristante|1995-03-03|31|ITA|DM|79|7000|2026|right|186||46,2,2|59,62,76,77,82,82,90,81|79|0|-0.2|0
Evan Ndicka|1999-08-20|27|CIV|CB|79|35000|2027|left|192||46,5,0|74,51,74,60,87,90,90,77|84|0|-1.3|-1
Lorenzo Pellegrini|1996-06-19|30|ITA|AM|79|8000|2026|right|186||33,7,4|77,75,81,80,48,57,71,77|78|0|0.9|1
Santiago Castro|2004-09-18|22|ARG|ST|79|32000|2029|right|179||51,11,4|88,85,78,82,39,75,82,84|89|0|-5.6|-5
Donyell Malen|1999-01-19|27|NED|ST|79|45000|2029|right|178||52,22,5|87,90,75,83,43,77,79,75|85|0|-2.8|-3
Marten de Roon|1991-03-29|35|NED|DM|79|3200|2026|right|186||50,2,4|58,71,88,71,80,81,87,75|80|0|-2.6|-3
Manu Koné|2001-05-17|25|FRA|CM|79|50000|2028|right|185||39,2,3|75,75,88,91,82,78,85,90|85|0|-4.4|-4
Matías Soulé|2003-04-15|23|ARG|RW|79|35000|2028|left|182||42,7,8|85,83,82,84,44,69,69,84|86|0|-3.1|-3
Nahuel Molina|1998-04-06|28|ARG|RB|79|15000|2026|right|179||48,2,4|79,62,78,80,82,67,73,83|79|0|-0.4|0
Paulo Dybala|1993-11-15|33|ARG|AM|79|5000|2029|left|177||27,3,8|61,76,85,86,50,58,62,76|79|0|2.8|3
Mario Hermoso|1995-06-18|31|ESP|CB|79|7000|2026|left|184||35,4,2|71,51,72,67,85,74,79,73|79|0|-0.1|0
Gianluca Mancini|1996-04-17|30|ITA|CB|79|15000|2026|right|190||45,5,2|68,48,77,69,85,84,85,78|82|0|0.1|0
Leonardo Balerdi|1999-01-26|27|ARG|CB|79|18000|2027|right|188|137|33,0,1|74,49,75,68,83,82,82,73|80|0|-1.4|-1
Devis Vásquez|1998-05-12|28|COL|GK|79|1500|2026|right|195||1,0,0|69,73,73,65,73,65,67,49|71|0|-0.1|0
Wesley|2003-09-06|23|BRA|RB|79|40000|2029|right|178||39,5,2|90,66,83,86,82,76,76,89|89|0|-4.3|-4
Niccolò Pisilli|2004-09-23|22|ITA|CM|79|30000|2028|right|180||34,4,4|78,71,89,84,72,73,81,90|86|0|-5.5|-4
Antonio Arena|2009-02-10|17|ITA|ST|79|4500|2027|left|188||3,1,0|74,69,60,68,26,71,63,62|80|1|-10.2|0
Giorgio De Marzi|2007-04-18|19|USA|GK|79|4500|2026|right|0|||73,78,75,68,70,71,73,50|83|1|-9.9|-4
Emanuele Lulli|2007-08-17|19|ITA|RB|79|4500|2026|right|184|||75,49,70,72,72,66,66,75|79|1|-9.8|0
Rodrigo Mora|2007-05-05|19|POR|AM|79|38000|2029|right|168||38,4,2|89,79,80,87,49,49,58,79|89|0|-5.8|-3
Daniele Ghilardi|2003-01-06|23|ITA|CB|79|18000|2029|right|189||28,0,0|76,46,69,66,82,84,87,75|83|0|-5.3|-5
Pierluigi Gollini|1995-03-18|31|ITA|GK|79|800|2026|right|194||1,0,0|77,70,64,65,75,69,68,49|71|0|1.8|1
Mile Svilar|1999-08-27|27|SRB|GK|79|35000|2029|right|189||48,0,0|89,85,85,81,84,83,81,61|86|0|0.5|0
Josh Doig|2002-05-18|24|SCO|LB|80|4500|2027|left|189||31,1,0|71,54,66,72,80,74,79,78|75|0|-2.5|-2
Fali Candé|1998-01-24|28|GNB|CB|80|3000|2028|left|184||13,0,0|66,40,65,59,77,71,72,70|72|0|-0.9|-1
Sebastian Walukiewicz|2000-04-05|26|POL|RB|80|5000|2027|right|188||36,0,1|74,52,72,77,75,76,77,81|75|0|-1.2|-1
Cristian Volpato|2003-11-15|23|AUS|AM|80|10000|2027|left|187||28,2,4|74,73,82,80,47,65,71,73|82|0|-4.7|-5
Andrea Ghion|2000-02-23|26|ITA|DM|80|550|2028|right|174||2,0,0|59,49,63,64,67,57,63,69|64|0|1.3|2
Kieron Bowie|2002-09-21|24|SCO|ST|80|7000|2029|left|190||43,13,4|76,80,68,67,32,84,79,70|80|0|-3.3|-5
Domenico Berardi|1994-08-01|32|ITA|RW|80|7000|2028|left|183||27,8,6|80,79,81,81,43,60,68,72|79|0|0.7|1
Daniel Boloca|1998-12-22|28|ROU|DM|80|4000|2027|right|185||4,0,0|64,58,77,63,73,71,78,78|73|0|-1.1|-1
Giacomo Satalino|1999-05-20|27|ITA|GK|80|400|2028|right|188|||63,66,67,63,65,62,62,47|65|0|1.4|1
Duje Ćaleta-Car|1996-09-17|30|CRO|CB|80|2800|2026|right|193||32,1,0|61,41,66,62,74,78,83,67|73|0|0.8|1
Fedde Leysen|2003-07-09|23|BEL|CB|80|3500|2028|left|191|224|35,1,1|62,37,62,63,76,76,79,65|75|0|-4.3|0
Vasilije Adžić|2006-05-12|20|MNE|AM|80|8000|2028|right|185|72|17,1,0|79,75,76,76,46,64,63,74|82|0|-8.3|-3
Nemanja Matić|1988-08-01|38|SRB|DM|80|1600|2026|left|194||34,1,1|44,65,80,76,78,88,91,66|77|0|-1.1|-2
Laurs Skjellerup|2002-08-12|24|DEN|ST|80|150|2028|right|195||2,0,0|57,61,52,48,21,68,63,59|62|0|-0.3|2
Ignace Van Der Brempt|2002-04-01|24|BEL|RB|80|3000|2027|right|187|67|23,0,2|72,53,70,71,72,68,73,80|73|0|-2.2|0
Jay Idzes|2000-06-02|26|IDN|CB|80|14000|2028|right|190||35,0,0|69,43,72,67,82,84,84,78|80|0|-2.7|-3
Lorenzo Nyarko|2007-10-20|19|ITA|GK|80|1250|2028||0|||70,70,71,61,60,66,64,46|78|1|-11.2|-5
Benja Domínguez|2003-09-19|23|ARG|LW|80|9000|2028|right|172|65|20,0,3|80,77,73,80,37,51,57,72|80|0|-4.7|-2
Cas Odenthal|2000-09-26|26|NED|CB|80|1500|2026|right|190||1,0,0|58,38,61,55,71,73,75,62|69|0|-0.2|0
Yeferson Paz|2002-06-13|24|COL|RB|80|500|2026|right|176|||67,43,65,65,65,50,56,64|65|0|-1.3|3
Rafa Obrador|2004-02-24|22|ESP|LB|80|5000|2029|left|181||18,1,3|75,51,75,71,77,66,70,78|78|0|-6.3|-2
Luca Lipani|2005-05-18|21|ITA|DM|80|7500|2027|right|185||26,0,1|66,61,75,73,76,76,83,80|81|0|-7.2|-4
Giorgio Vezzosi|2007-01-14|19|ITA|CB|80|1250|2029|right|0|||62,33,60,50,70,67,66,59|75|1|-10.6|1
Kristian Thorstvedt|1999-03-13|27|NOR|CM|80|12000|2026|left|189||35,4,4|66,72,81,78,78,71,83,85|79|0|-1.9|-2
Armand Laurienté|1998-12-04|28|FRA|LW|80|19000|2028|right|177||39,7,9|81,73,85,86,43,55,64,77|81|0|-2.3|-3
Simone Cinquegrano|2004-06-25|22|ITA|RW|80|2250|2026|right|192|||74,69,65,73,38,63,67,70|76|1|-6.5|-3
Arijanet Muric|1998-11-07|28|KOS|GK|80|7500|2026|right|198||32,0,0|77,77,81,70,85,83,70,54|79|0|-2|-2
Darryl Bakola|2007-11-30|19|FRA|AM|80|8000|2029|right|178||15,0,2|76,73,80,72,43,55,59,75|84|0|-9.1|-4
Ibrahim Sulemana|2003-05-22|23|GHA|DM|80|6000|2027|right|180|64|20,1,0|70,62,71,73,76,73,81,82|79|0|-4.3|-2
Nicholas Pierini|1998-08-06|28|ITA|RW|80|750|2026|right|176||13,0,0|70,64,68,66,36,41,48,62|66|0|1|1
Stefano Turati|2001-09-05|25|ITA|GK|80|3000|2027|right|188||8,0,0|73,79,74,69,71,72,73,51|74|0|-0.7|-1
Ismaël Koné|2002-06-16|24|CAN|CM|80|25000|2029|right|188||38,6,0|75,80,88,77,75,73,83,89|83|0|-3.8|-2
Sebastiano Esposito|2002-07-02|24|ITA|AM|80|15000|2029|right|183|66|39,8,6|76,80,82,79,52,68,71,79|80|0|-3.2|-2
Nathan Patterson|2001-10-16|25|SCO|RB|81|10000|2026|right|183||11,0,0|79,60,79,77,78,75,77,77|78|0|-2.2|-3
Cristiano Biraghi|1992-09-01|34|ITA|LB|81|900|2026|left|185||15,0,0|65,55,77,76,76,69,70,72|73|0|-0.6|-1
Eray Cömert|1998-02-04|28|SUI|CB|81|2500|2029|right|183||21,2,1|65,39,61,61,77,73,68,64|72|0|-0.5|-1
Emirhan İlkhan|2004-06-01|22|TUR|CM|81|6000|2026|right|175||22,2,2|71,69,78,78,68,59,71,84|80|0|-6.2|-2
Zakaria Aboukhlal|2000-02-18|26|MAR|RW|81|6000|2028|both|179||18,0,0|84,73,74,72,42,52,61,78|75|0|-1.1|-1
Rolando Mandragora|1997-06-29|29|ITA|DM|81|9000|2027|left|183||35,7,4|70,67,78,74,78,79,79,76|77|0|-0.1|0
Pietro Pellegri|2001-03-17|25|ITA|ST|81|3000|2027|right|189|||67,76,64,72,29,73,71,66|72|0|-1|-1
Nikola Vlašić|1997-10-04|29|CRO|AM|81|10000|2026|right|179||43,10,5|80,72,80,82,46,59,71,77|78|0|-0.8|-1
Gaetano Oristanio|2002-09-28|24|ITA|AM|81|5000|2026|left|174|83|21,1,0|79,69,75,80,44,52,58,70|78|0|-2.6|-5
Ricardo Rodriguez|1992-08-25|34|SUI|LB|81|1400|2026|left|182||38,0,1|69,58,76,80,77,66,74,75|75|0|-0.5|-1
Pietro Comuzzo|2005-02-20|21|ITA|CB|81|18000|2028|right|188|68|30,1,0|70,44,73,65,81,83,88,73|84|0|-7.2|-3
Sandro Kulenović|1999-12-04|27|CRO|ST|81|3500|2028|right|191||22,2,2|70,74,67,72,29,75,78,62|73|0|-0.5|-1
Giovanni Simeone|1995-07-05|31|ARG|ST|81|7000|2027|right|180||35,11,2|80,84,71,75,25,69,73,68|78|0|0.2|0
Ché Adams|1996-07-13|30|SCO|ST|81|5000|2026|right|175||39,8,3|80,77,72,83,34,66,68,74|76|0|0.3|0
Lucas Perri|1997-12-10|29|BRA|GK|81|10000|2028|right|197|12|20,0,0|81,78,79,74,85,74,71,52|79|0|-0.8|-1
Daniel Bragança|1999-05-27|27|POR|CM|81|12000|2026|left|178|219|20,6,1|76,71,85,78,72,63,69,84|79|0|-2.3|-3
Cesare Casadei|2003-01-10|23|ITA|CM|81|15000|2028|right|192||36,7,0|72,74,82,78,70,82,86,88|84|0|-4.4|-5
Saúl Coco|1999-02-09|27|EQG|CB|81|7500|2028|right|187||42,1,1|67,48,69,66,78,82,83,70|77|0|-1.8|-2
Diego Mascardi|2006-09-26|20|ITA|GK|81|2475|2028||0|||75,72,71,63,72,71,66,50|81|1|-9.3|-6
Kian Fitz-Jim|2003-07-05|23|NED|CM|81|3000|2026|right|174||22,1,0|75,63,75,76,65,59,67,76|77|0|-4.1|-2
Niccolò Fortini|2006-02-13|20|ITA|LB|81|10000|2026|right|185|68|17,0,0|80,59,74,71,78,72,80,77|85|0|-8.2|-5
Ardian Ismajli|1996-09-30|30|ALB|CB|81|5000|2026|right|187||27,0,1|63,43,70,65,81,75,78,72|76|0|-0.2|0
Rafik Belghali|2002-06-07|24|ALG|RB|81|7000|2028|right|180||37,3,0|77,60,71,78,79,64,71,77|79|0|-2.5|-4
Gvidas Gineitis|2004-04-15|22|LTU|CM|81|5500|2028|left|191||31,0,1|71,67,78,74,73,73,78,78|79|0|-6|-1
Lapo Siviero|2006-11-23|20|ITA|GK|81|500|2028|right|195|||66,64,63,61,69,62,60,41|72|0|-9.1|0
Alessio Cacciamani|2007-06-29|19|ITA|LW|81|1375|2029|right|0|||72,62,62,69,33,44,51,64|74|1|-10.3|0
Franco Israel|2000-04-22|26|URU|GK|81|2500|2027|right|190||10,0,0|75,71,72,70,77,75,74,54|73|0|-0.8|0
Duván Zapata|1991-04-01|35|COL|ST|81|2500|2027|right|188||30,3,1|70,81,68,80,36,86,80,66|78|0|-2.2|-2
Sandi Lovrić|1998-03-28|28|SVN|CM|82|3500|2026|right|180||17,0,1|69,66,75,73,68,65,65,81|72|0|-0.4|0
David Alaba|1992-06-24|34|AUT|CB|82|3000|2027|left|180||19,0,1|67,44,81,70,85,75,71,66|79|0|-0.5|-1
Oier Zarraga|1999-01-04|27|ESP|CM|82|1500|2026|right|175||26,0,0|63,60,75,69,64,52,63,73|69|0|0.7|1
Idrissa Gueye|2006-09-16|20|SEN|ST|82|8000|2029|right|185||24,1,0|81,76,65,72,35,73,79,78|82|0|2.6|-1
Jesper Karlström|1995-06-21|31|SWE|DM|82|4000|2027|right|182||40,1,0|62,59,78,72,77,70,82,84|77|0|0.1|0
Keinan Davis|1998-02-13|28|ENG|ST|82|10000|2030|left|189||32,10,4|75,81,69,75,35,79,80,71|78|0|-1.8|-2
Nicolò Zaniolo|1999-07-02|27|ITA|AM|82|15000|2028|left|190||38,6,7|80,75,82,80,43,68,76,81|79|0|-1.8|-2
Hassane Kamara|1994-03-05|32|CIV|LB|82|3000|2026|left|170||27,0,2|76,56,72,81,78,61,61,80|76|0|0.1|0
Nicolò Bertola|2003-03-23|23|ITA|CB|82|7000|2029|right|192||29,0,1|67,40,64,62,80,81,79,68|79|0|-4.9|-1
James Abankwah|2004-01-16|22|IRL|CB|82|3500|2027|right|188||1,0,0|62,41,65,60,78,72,74,69|76|0|-6.8|-2
Vakoun Bayo|1997-01-10|29|CIV|ST|82|2500|2027|right|184||16,0,2|77,73,59,73,29,66,66,63|71|0|0.8|1
Matteo Palma|2008-03-13|18|ITA|CB|82|5000|2027|right|195||8,0,0|60,39,64,55,72,81,74,66|82|0|-10.3|-1
Juan David Arizala|2005-10-10|21|COL|LW|82|3500|2029|left|183||10,0,0|73,70,71,75,35,54,67,71|78|0|-7.6|-2
Mërgim Vojvoda|1995-02-01|31|KOS|RB|82|2500|2027|right|187||34,2,3|74,57,74,75,72,72,71,79|74|0|1.4|1
Jakub Piotrowski|1997-10-04|29|POL|CM|82|4500|2028|right|188||39,2,1|63,64,78,76,71,67,78,77|74|0|0.7|1
Christian Kabasele|1991-02-24|35|BEL|CB|82|750|2026|right|187||31,3,0|56,37,75,62,75,71,81,62|73|0|-0.9|-1
Oumar Solet|2000-02-07|26|CIV|CB|82|23000|2026|right|192||38,3,1|74,46,70,68,88,81,85,78|82|0|-3.3|-3
Giorgi Chakvetadze|1999-08-29|27|GEO|AM|82|3500|2028|right|183|||73,69,76,74,47,54,65,74|73|0|-1.2|-1
Jurgen Ekkelenkamp|2000-04-05|26|NED|CM|82|10000|2028|right|188||33,5,4|75,72,81,80,69,68,80,82|78|0|-1.7|-2
Lennon Miller|2006-08-25|20|SCO|CM|82|10000|2029|right|182||26,1,2|72,69,82,80,70,69,66,77|85|0|-7.9|-4
Maduka Okoye|1999-08-28|27|NGA|GK|82|10000|2027|right|198||30,0,0|78,80,81,69,88,76,76,54|79|0|-1.8|-1
Bartosz Mrozek|2000-02-23|26|POL|GK|82|3000|2027|right|194||6,0,0|77,72,76,71,72,70,75,50|74|0|-1.2|-1
Giulio Vinciati|2007-08-29|19|ITA|ST|82|875|2028|right|180|||74,65,54,64,24,61,58,57|75|1|-9.6|-3
Unai Gómez|2003-05-25|23|SPA|AM|82|5000|2030|left|183||37,2,1|76,72,74,76,41,60,70,75|78|0|-3.7|-3
Alessandro Zanoli|2000-10-03|26|ITA|RB|82|4500|2028|right|188||20,1,3|76,57,71,72,74,71,77,78|74|0|-0.9|-1
Enzo Ebosse|1999-03-11|27|CMR|CB|82|2800|2026|left|185||18,0,1|63,47,69,59,76,70,73,62|72|0|-0.5|-1
Lazar Jovanović|2006-11-30|20|SRB|RW|82|3500|2028|left|184||6,0,0|76,68,67,74,35,58,62,73|80|0|-9|-4
Daniele Padelli|1985-10-25|41|ITA|GK|82|150|2026|right|191||2,0,0|70,69,67,61,68,66,65,48|68|0|1.4|1
Filip Stanković|2002-02-25|24|SRB|GK|83|5000|2028|right|187|||79,77,78,71,73,70,72,54|78|0|-3.5|-4
Matías Moreno|2003-09-24|23|ARG|CB|83|6000|2028|right|193|68|29,0,0|64,45,70,59,75,78,89,69|80|0|-4.5|-3
Joël Schingtienne|2002-08-14|24|BEL|CB|83|2000|2028|right|188|||62,39,61,58,74,69,76,66|73|0|-2.7|-1
Bartol Franjić|2000-01-14|26|CRO|LB|83|1400|2028|left|188|||67,46,68,63,71,67,75,73|69|0|0|0
Ridgeciano Haps|1993-06-12|33|SUR|LB|83|900|2026|left|175|||70,52,73,73,75,57,63,73|72|0|0.2|0
Gianluca Busio|2002-05-28|24|USA|CM|83|5500|2027|right|172|||74,69,78,81,65,55,68,80|77|0|-3.4|-3
Albion Rrahmani|2000-08-31|26|KVX|ST|83|7000|2028|both|188||6,3,0|78,78,65,70,33,79,77,71|76|0|-1.7|-2
Lamine Fanne|2004-01-30|22|ESP|CM|83|810|2028|right|187|||57,60,68,66,62,63,74,71|70|1|-6.1|1
Andrea Adorante|2000-02-05|26|ITA|ST|83|200|2029|right|184|||60,65,50,55,18,54,58,56|60|0|2.4|2
John Yeboah|2000-06-23|26|ECU|AM|83|1500|2027|left|170||5,2,1|74,70,64,75,39,38,55,69|69|0|0.1|0
Thierry Correia|1999-03-09|27|POR|RB|83|2500|2026|right|176||25,0,2|78,52,69,66,72,63,66,74|71|0|-0.1|0
Juan Jesus|1991-06-10|35|BRA|CB|83|1500|2029|left|185||35,0,0|59,38,69,60,84,73,77,66|76|0|-2.1|-2
Rufai Mohammed|2006-03-15|20|GHA|CB|83|350|2028||198|||49,28,55,47,61,68,73,59|69|0|-7.7|-1
Armel Bella-Kotchap|2001-12-11|25|GER|CB|83|7000|2029|right|190||20,0,0|68,39,63,62,80,78,80,72|76|0|-1.7|-2
Antoine Hainaut|2002-02-18|24|FRA|RB|83|1700|2027|right|187|||71,48,68,64,70,64,72,77|73|0|-2.3|-3
Simon Sohm|2001-04-11|25|SUI|CM|83|8000|2029|right|188|68|34,0,1|65,66,80,79,73,70,79,82|76|0|-1.1|-1
Richie Sagrado|2004-01-30|22|BEL|RB|83|2000|2027|right|185|||68,51,74,66,70,64,70,78|76|0|-6.4|-4
Þórir Jóhann Helgason|2000-09-28|26|ISL|CM|83|1800|2028|right|187||10,0,0|64,66,72,77,60,63,69,72|70|0|-0|0
Matteo Grandi|1992-10-12|34|ITA|GK|83|75|2027|right|190|||65,67,62,55,63,59,60,46|63|0|1.6|2
Redouane Halhal|2003-03-05|23|MAR|CB|83|5000|2026|right|189||34,1,2|70,40,67,66,78,77,78,67|79|0|-5.1|-4
Toma Bašić|1996-11-25|30|CRO|CM|83|3000|2028|left|190||25,2,3|65,65,79,72,64,72,79,81|73|0|0.6|1
Lion Lauberbach|1998-02-15|28|GER|ST|83|1700|2028|left|194||22,6,1|68,69,58,67,27,80,74,69|69|0|0.4|1
Matteo Dagasso|2004-04-01|22|ITA|CM|83|810|2026||0|||62,57,63,77,60,59,59,78|70|1|-6.2|0
Alfred Duncan|1993-03-10|33|GHA|CM|83|4000|2027|left|178|||69,74,87,80,69,66,75,76|78|0|-1.5|-1
Marin Šverko|1998-02-04|28|CRO|CB|83|400|2027|left|187|||51,30,57,58,66,65,66,59|63|0|1.1|1
Akor Adams|2000-01-29|26|NGA|ST|83|15000|2028|right|190||40,12,6|78,81,72,74,41,81,87,72|79|0|-1.6|-2
Simone Panada|2002-06-02|24|ITA|DM|83|350|2028|right|175|||58,51,64,63,63,54,63,64|66|0|-1|-1
Kornel Lisman|2006-02-20|20|POL|LW|83|600|2029|right|186||4,1,0|66,61,58,68,29,49,52,63|69|0|-8.5|3
Pasquale Mazzocchi|1995-07-27|31|ITA|RB|83|1500|2026|right|183|77|20,0,1|69,54,68,69,76,68,71,75|71|0|1.2|2
Kike Pérez|1997-02-14|29|ESP|CM|83|2200|2026|left|184|||65,63,78,73,61,63,70,71|71|0|0.4|0
Toni Fernández|2008-07-15|18|ESP|AM|83|450|2026|left|175|35|1,0,0|60,58,63,62,28,46,43,55|72|1|-7.4|-1
Ale Gomes|2008-02-14|18|ESP|CB|83|450|2027||0|||52,24,50,52,64,64,60,58|70|1|-8|0
Lorenzo Montipò|1996-02-20|30|ITA|GK|83|1200|2027|right|191||36,0,1|73,73,73,61,75,69,70,53|72|0|1.1|1
Peter Vindahl|1998-02-16|28|DEN|GK|84|2000|2026|right|195|218|6,0,0|72,71,72,67,79,68,70,51|72|0|-0.3|0
Mattia Viti|2002-01-24|24|ITA|CB|84|5000|2026|left|190||12,0,0|64,41,64,59,79,76,78,66|76|0|-3.2|0
Stefan Gartenmann|1997-02-02|29|SUI|CB|84|1500|2027|right|187||8,0,0|59,42,59,58,74,64,76,64|69|0|1|1
Bjorn Meijer|2003-03-18|23|NED|LB|84|3000|2026|left|190||38,1,3|69,54,76,71,72,71,74,74|75|0|-3.5|-2
Liam Henderson|1996-04-25|30|SCO|CM|84|1400|2026|right|183|||61,64,77,69,67,59,67,70|70|0|0.6|1
Manuel Cicconi|1997-06-27|29|ITA|CM|84|900|2026||0|||65,58,70,71,59,52,64,70|66|1|1.7|2
Tobias Lauritsen|1997-08-30|29|NOR|ST|84|3500|2028|right|196||37,14,6|71,72,68,67,32,84,83,76|73|0|0.6|1
Lorenzo Insigne|1991-06-04|35|ITA|LW|84|8000|2029|right|163|||83,76,90,89,47,49,58,78|83|0|-9.3|-9
Tjaš Begić|2003-06-30|23|SVN|LW|84|900|2029|right|175||1,0,0|69,62,68,70,35,45,49,62|68|1|-4.1|0
Andrey Krastev|2008-08-04|18|BUL|GK|84|500|2027||0|||63,65,65,58,58,57,59,48|73|1|-9.1|-1
Luca Ravanelli|1997-01-06|29|ITA|CB|84|1400|2027|right|187|||61,32,60,61,73,69,70,67|69|0|0.6|1
Yann Karamoh|1998-07-08|28|FRA|LW|84|1000|2028|right|184||2,0,0|73,64,62,69,35,53,58,64|67|0|0.4|0
Filippo Delli Carri|1999-05-03|27|ITA|CB|84|300|2028|left|191|76||50,37,58,48,62,69,67,53|62|0|1.6|1
Yari Verschaeren|2001-07-12|25|BEL|AM|84|3000|2028|right|170||32,2,4|71,69,73,78,40,46,56,70|72|0|-0.2|0
Nikola Sekulov|2002-02-18|24|ITA|RW|84|800|2027|right|185|||67,63,66,68,25,50,61,65|69|0|-1.5|-1
Danel Sinani|1997-04-05|29|LUX|AM|84|3000|2027|left|185||33,5,3|70,69,72,76,44,60,66,73|72|0|1.1|1
Fabio Depaoli|1997-04-24|29|ITA|RB|84|3000|2026|right|182|||75,54,75,71,71,66,69,72|72|0|0.2|0
Alex Ferrari|1994-07-01|32|ITA|CB|84|1000|2028|right|191|||58,41,64,60,71,80,77,61|71|0|-0.1|0
Oliver Abildgaard|1996-06-10|30|DEN|DM|84|500|2026|left|192|||50,50,65,56,65,71,78,69|65|0|2.1|2
Alessandro Di Pardo|1999-07-18|27|ITA|RB|84|800|2028|right|182||5,0,0|66,53,63,64,67,63,63,72|66|0|1|1
Lorenzo Mezzotero|2008-08-16|18|AZE|ST|84|500|2029||0|||59,64,52,59,21,60,55,58|70|1|-7.6|3
Kevin Mbabu|1995-04-19|31|SUI|RB|84|2200|2027|right|184||35,0,3|71,57,74,73,71,71,75,83|73|0|1.1|1
Antoine Makoumbou|1998-07-18|28|CGO|DM|84|4000|2028|right|187||34,1,1|63,60,73,71,72,81,80,78|73|0|-0.3|0
Salvatore Esposito|2000-10-07|26|ITA|DM|84|3300|2026|right|178|||67,56,72,74,74,66,72,77|72|0|-1|-1
Samuele Massolo|1996-05-04|30|ITA|GK|84|200|2028|right|191|||66,61,63,57,66,59,60,43|63|0|2.9|3
Gennaro Tutino|1996-08-20|30|ITA|ST|84|2000|2027|right|177|||75,73,66,76,30,63,66,70|72|0|0.2|0
Simone Scuffet|1996-05-31|30|ITA|GK|85|900|2027|right|193||8,0,0|75,71,66,64,72,66,68,51|70|0|1|1
Rosen Bozhinov|2005-01-23|21|BUL|CB|85|4000|2029|left|193||25,1,0|65,41,62,60,73,80,82,68|80|0|-7.5|-4
Samuele Angori|2003-10-07|23|ITA|LW|85|4500|2026|left|186||37,0,3|79,61,72,81,39,59,62,69|78|0|-3.8|-3
Antonio Caracciolo|1990-06-30|36|ITA|CB|85|800|2026|right|185||36,2,0|51,42,71,62,79,76,80,60|75|0|-2.4|-3
Simone Canestrelli|2000-09-11|26|ITA|CB|85|4500|2027|right|192||39,1,0|66,43,72,57,77,75,80,68|75|0|-1.2|-2
Mehdi Léris|1998-05-23|28|ALG|RW|85|1800|2026|right|186||35,2,3|74,66,68,71,37,53,67,68|70|0|0.7|0
Filippo Pittarello|1996-10-09|30|ITA|ST|85|495|2027||0|||68,67,57,61,23,64,70,64|65|1|1.7|2
Mattéo Tramoni|2000-01-20|26|FRA|AM|85|4500|2029|right|175||29,2,2|71,70,76,78,44,51,57,78|74|0|-0.7|-1
Ichem Ferrah|2005-09-23|21|FRA|RW|85|100|2026|left|171|||59,49,55,62,24,30,36,56|60|0|-3.5|3
Felipe Loyola|2000-11-09|26|CHI|CM|85|7000|2029|right|180||11,1,0|72,67,80,79,70,64,74,79|76|0|-1.6|-2
Louis Buffon|2007-12-28|18|CZE|ST|85|275|2026|left|0||5,0,0|62,57,53,60,23,55,53,58|66|1|-6.1|4
Emanuele Rao|2006-01-01|20|ITA|CM|85|495|2026||0|77||59,56,66,67,54,49,59,69|69|1|-8|3
Tomás Esteves|2002-04-03|24|POR|RW|85|1100|2027|right|180||1,0,0|74,60,68,69,37,45,55,67|70|0|-1.9|-1
İsak Vural|2006-05-28|20|TUR|CM|85|5000|2027|right|189||16,0,1|65,61,81,72,64,76,77,76|81|0|-8.4|-4
Leonardo Loria|1999-03-28|27|ITA|GK|85|275|2028|right|195|||67,62,59,56,67,63,65,47|63|0|2.1|2
Francesco Coppola|2005-04-11|21|ITA|CB|85|3500|2028|right|195||7,0,0|61,40,66,61,72,82,79,63|77|0|-8.2|-1
Stefano Moreo|1993-06-30|33|ITA|ST|85|1200|2026|right|191||38,7,1|68,73,67,73,31,80,82,64|73|0|0.5|1
Arturo Calabresi|1996-03-17|30|ITA|CB|85|800|2026|right|186||27,0,1|59,35,67,53,70,62,77,61|68|0|1.9|1
Gabriele Piccinini|2001-04-06|25|ITA|CM|85|3000|2027|right|184||26,0,0|68,65,74,73,67,65,77,78|72|0|-0.2|0
Andrea Petagna|1995-06-30|31|ITA|ST|85|500|2026|left|190|||61,69,64,64,29,67,70,61|66|0|2|2
Daniel Denoon|2004-01-28|22|SUI|CB|85|500|2028|right|188||2,0,0|55,34,56,52,65,70,71,58|70|0|-6.6|-3
Mateus Lusuardi|2004-01-08|22|BRA|CB|85|300|2028|left|190||3,0,0|50,31,52,52,63,71,66,54|68|0|-6.2|-2
Giuseppe Leone|2001-05-05|25|ITA|CM|85|495|2027||0|||55,61,67,63,59,50,63,70|64|1|1.5|1
Elia Giani|2000-12-20|26|ITA|ST|85|225|2029|right|185|||64,60,56,59,23,61,60,60|60|0|2.1|2
Alessandro Confente|1998-06-07|28|ITA|GK|85|250|2027|right|194|||64,61,63,57,65,63,57,43|63|0|1.9|2
Nicola Leali|1993-02-17|33|ITA|GK|86|1000|2027|right|193||24,0,0|76,75,71,71,75,76,72,49|74|0|0.3|0
Martin Frese|1998-01-04|28|DEN|LB|86|2500|2026|left|179||32,2,0|73,56,69,74,70,64,70,76|71|0|0.1|0
Gabriele Zappa|1999-12-22|27|ITA|RB|86|3000|2029|right|187|66|33,0,3|71,51,76,74,70,71,71,74|72|0|0.2|0
Andrias Edmundsson|2000-12-18|26|FRO|CB|86|3000|2028|left|196||15,0,0|57,42,64,56,75,79,76,65|72|0|-0.8|-1
Domagoj Bradarić|1999-12-10|27|CRO|LB|86|1500|2027|left|178||30,1,1|70,50,67,67,71,61,62,73|69|0|0.9|1
Suat Serdar|1997-04-11|29|GER|CM|86|2800|2027|right|184||21,2,0|71,65,75,74,68,63,68,73|72|0|0.8|1
Amin Sarr|2001-03-11|25|SWE|ST|86|2400|2028|right|188||36,0,1|70,72,68,67,35,76,74,68|71|0|0.2|0
Tomáš Suslov|2002-06-07|24|SVK|AM|86|4000|2027|left|174||11,0,0|71,66,77,78,42,52,56,74|74|0|-2.6|0
Mattia Compagnon|2001-11-06|25|ITA|RW|86|400|2028|left|171|83||74,57,60,63,32,36,45,63|63|0|1.3|1
Dailon Livramento|2001-05-04|25|CPV|ST|86|800|2027|right|185||27,0,1|73,64,54,64,23,70,68,63|66|0|1.6|1
Andréa Le Borgne|2006-07-27|20|FRA|DM|86|585|2027|right|189|67|1,0,0|51,51,62,58,64,68,72,67|72|1|-8.3|-2
Samuele Mulattieri|2000-10-07|26|ITA|ST|86|4000|2027|right|183|80|3,0,0|75,76,68,72,26,69,71,74|73|0|-1.4|-1
Grigoris Kastanos|1998-01-30|28|CYP|CM|86|1300|2026|left|179||8,0,0|62,62,73,71,62,56,63,71|68|0|0.4|1
Abdou Harroui|1998-01-13|28|MAR|CM|86|1600|2027|both|182||23,1,0|63,63,72,73,63,63,67,73|69|0|0.5|1
Giacomo Toniolo|2004-04-01|22|ITA|GK|86|75|2028|right|192|||59,60,52,56,58,57,56,38|60|0|-2.8|4
Nunzio Lella|2000-07-28|26|ITA|CM|86|650|2027|right|186|||61,62,69,61,62,58,65,68|65|0|1.1|1
Antoine Bernède|1999-05-26|27|FRA|CM|86|3500|2027|right|178||33,1,2|67,67,77,77,65,62,67,75|73|0|-0.1|0
Daniel Mosquera|1999-10-20|27|COL|ST|86|1800|2027|right|180||23,0,2|72,73,65,67,28,63,65,65|69|0|0.5|1
Paweł Dawidowicz|1995-05-20|31|POL|CB|86|500|2027|both|189|||56,33,60,56,71,65,69,59|67|0|1.7|1
Tobias Slotsager|2006-01-01|20|DEN|CB|86|3000|2027|right|190||9,0,0|64,42,59,64,76,73,72,62|79|0|-9.6|-2
Simone Perilli|1995-01-07|31|ITA|GK|86|400|2026|right|196||4,0,0|68,66,67,62,73,63,64,46|67|0|2.3|2
Salvatore Cerbone|2007-10-22|19|ITA|ST|86|325|2026||0|||62,58,60,59,22,64,56,58|68|1|-6.7|1
Ruben Akalé|2007-05-28|19|FRA|ST|86|325|2027|right|186|||62,60,52,58,18,63,58,58|68|1|-6.8|2
Edoardo Iannoni|2001-04-11|25|ITA|CM|86|800|2027|right|185||17,1,0|55,59,71,70,57,58,66,70|66|0|1.2|1
Seid Korać|2001-10-20|25|LUX|CB|86|1300|2028|right|191|83|2,0,0|55,36,62,50,71,72,73,61|68|0|0.1|0
Fallou Cham|2006-02-14|20|GAM|RB|86|1000|2027|right|185||8,0,0|71,44,62,65,66,62,64,69|75|0|-9.6|-2
Davide De Battisti|2006-03-21|20|ITA|LB|86|585|2028|left|0||1,0,0|71,45,62,60,62,57,59,66|72|1|-8.4|-2
Kacper Sezonienko|2003-03-23|23|POL|LW|86|600|2029|right|193|||62,63,68,67,32,48,63,65|66|0|-3.7|3
Caleb Ekuban|1994-03-23|32|GHA|ST|86|1200|2026|right|182||32,4,1|71,75,63,70,27,66,74,65|71|0|0.9|1
Mattia Perin|1992-11-10|34|ITA|GK|87|2000|2026|right|188||14,0,0|79,81,81,72,74,72,75,54|78|0|-2.4|-2
Tommaso Augello|1994-08-30|32|ITA|LB|87|1200|2026|left|180|||72,52,75,75,70,64,71,71|71|0|-0|0
Antonio Palumbo|1996-08-06|30|ITA|CM|87|1600|2026|left|182|||63,65,73,71,65,63,71,80|71|0|0.4|0
Claudio Gomes|2000-07-23|26|FRA|DM|87|1400|2026|right|180|||62,58,68,66,70,64,76,68|68|0|0|1
Gabriel Strefezza|1997-04-18|29|BRA|RW|87|6500|2028|right|168||34,3,7|82,65,80,79,36,44,54,73|76|0|0|0
Jacopo Segre|1997-02-17|29|ITA|CM|87|1700|2027|right|185|||61,67,73,72,61,63,72,73|69|0|0.8|1
Dominic Vavassori|2005-12-09|21|ITA|AM|87|2000|2028|right|177|64|1,0,0|71,67,72,72,40,52,63,65|77|0|-8.1|-2
Filippo Ranocchia|2001-05-14|25|ITA|CM|87|4000|2027|both|186|||65,68,76,76,68,67,75,76|73|0|-1.1|-1
Emanuel Gyasi|1994-01-11|32|GHA|RW|87|1000|2027|right|181|||73,67,70,74,40,53,62,63|71|0|0.2|0
Mattia Bani|1993-12-10|33|ITA|CB|87|2500|2027|right|188|||66,47,75,58,79,80,79,67|77|0|-1.7|-2
Mattia Fortin|2003-07-08|23|ITA|GK|87|675|2026||0|133||69,69,68,62,63,64,65,49|71|1|-4|-4
Dennis Johnsen|1998-02-17|28|NOR|LW|87|1200|2028|right|185||12,1,1|72,67,62,69,34,54,64,67|68|0|0.6|0
Joel Pohjanpalo|1994-09-13|32|FIN|ST|87|3500|2028|right|186||1,0,0|72,79,69,77,35,79,76,66|76|0|-1.3|-1
Hernani|1994-03-27|32|BRA|CM|87|1500|2027|both|188||5,0,0|59,61,82,70,67,70,73,74|72|0|-0.1|0
Nahuel Estévez|1995-11-14|31|ARG|DM|87|1400|2027|right|181||35,0,1|53,56,76,67,72,69,74,73|71|0|1.3|2
Niccolò Pierozzi|2001-09-12|25|ITA|RB|87|1800|2027|right|184|||73,54,66,71,69,62,68,73|70|0|-0.2|-1
Patryk Peda|2002-04-16|24|POL|CB|87|675|2028||0|||55,34,59,53,71,65,66,60|67|1|-2.1|0
Pietro Ceccaroni|1995-12-21|31|ITA|CB|87|1600|2026|left|188|||59,41,65,62,74,77,75,61|72|0|0.3|0
Luca Mazzitelli|1995-11-15|31|ITA|CM|87|1200|2026|right|184||20,2,2|61,67,77,70,66,65,69,68|70|0|1.4|2
Jesse Joronen|1993-03-21|33|FIN|GK|87|500|2026|right|197||1,0,0|76,68,70,65,74,66,64,50|71|0|0.3|0
Tommaso Cassandro|2000-01-09|26|ITA|CB|87|800|2028|right|186|||61,38,62,58,68,68,68,65|66|0|0.3|1
Federico Barba|1993-09-01|33|ITA|CB|87|500|2026|left|187|||52,37,64,53,75,70,71,56|69|0|0.2|1
Giangiacomo Magnani|1995-10-04|31|ITA|CB|87|3000|2027|right|192|||59,45,67,60,78,78,83,66|75|0|-0.9|-1
Alessandro Gabrielloni|1994-07-10|32|ITA|ST|87|500|2027|right|178|67||69,69,59,71,24,60,66,63|67|0|1.3|2
Andrea Fulignati|1994-10-31|32|ITA|GK|88|650|2027|right|190|||74,70,71,64,68,68,66,48|71|0|0.6|0
Morten Thorsby|1996-05-05|30|NOR|CM|88|2800|2027|right|188||26,3,2|64,67,80,73,65,67,75,77|73|0|0.2|1
Giuseppe Pezzella|1997-11-29|29|ITA|LB|88|2000|2027|left|187||32,0,1|76,52,67,71,68,67,69,73|70|0|1.6|2
Tommaso Barbieri|2002-08-26|24|ITA|RB|88|3800|2027|right|181||29,0,1|75,54,68,76,77,65,66,72|75|0|-2.3|-2
Sebastiano Luperto|1996-09-06|30|ITA|CB|88|4000|2029|left|191||36,1,1|60,39,69,60,77,83,82,66|76|0|-0.6|-1
Federico Baschirotto|1996-09-20|30|ITA|CB|88|3500|2027|right|187||30,2,0|63,38,68,62,77,79,79,68|75|0|-0.4|-1
David Stückler|2004-10-07|22|DEN|ST|88|810|2027||0|||69,67,54,65,23,69,65,61|70|1|-6.3|1
Simone Lottici Tessadri|2006-06-30|20|ITA|DM|88|810|2028|right|0||1,0,0|59,50,70,64,67,55,64,62|71|1|-9.4|0
Manuel De Luca|1998-07-17|28|ITA|ST|88|1400|2027|both|192||3,1,0|66,69,60,64,26,79,74,63|68|0|0.1|1
Adin Ličina|2007-01-06|19|GER|CM|88|450|2026||0|72||60,56,66,64,51,54,59,64|70|1|-7.8|1
Milan Đurić|1990-05-22|36|BIH|ST|88|1000|2026|right|199||24,0,1|57,81,69,67,37,88,83,61|75|0|-2|-2
Marco Festa|1992-06-06|34|ITA|GK|88|400|2029|right|190|||73,70,68,67,75,71,68,48|71|0|-0.7|-1
Fellipe Jack|2006-01-12|20|ITA|CB|88|1800|2027|left|190|67|1,0,0|64,40,63,57,70,72,72,63|75|0|-9.7|1
Tommaso Berti|2004-03-07|22|ITA|CM|88|810|2029||0|||56,57,70,70,60,52,62,73|69|1|-6.2|3
Matteo Bianchetti|1993-03-17|33|ITA|CB|88|800|2026|right|189||28,0,2|55,40,65,59,75,73,76,60|71|0|0.7|1
Fabio Gerli|1996-12-23|30|ITA|CB|88|810|2027||0|||56,29,57,59,71,69,75,66|68|1|0.7|1
Adrian Lickūnas|2006-03-28|20|LTU|RW|88|810|2028|left|184|||73,61,63,64,31,48,52,65|72|1|-9.2|1
Michele Collocolo|1999-11-08|27|ITA|CM|88|2400|2028|right|188||9,0,0|60,60,78,69,67,68,74,76|71|0|-0.6|0
Marco Nasti|2003-09-17|23|ITA|ST|88|810|2028||0|||69,67,58,64,27,64,70,62|69|1|-4|-1
Simone Pontisso|1997-03-20|29|ITA|DM|88|275|2027|right|184|||52,49,62,58,62,61,68,61|61|0|3|3
Dachi Lordkipanidze|2005-03-08|21|GEO|CM|88|810|2026|both|186||1,0,0|63,57,70,67,57,57,71,67|73|1|-7.8|-3
Jari Vandeputte|1996-02-14|30|BEL|CM|88|3000|2027|right|177||33,1,6|65,64,82,73,68,56,68,76|74|0|0.5|0
Alberto Grassi|1995-03-07|31|ITA|DM|88|1400|2026|right|183||31,0,0|55,54,73,65,72,71,75,76|71|0|1.5|1
Alessandro Vogliacco|1998-09-14|28|ITA|CB|88|2500|2026|right|186||14,2,0|65,40,58,59,78,66,75,72|72|0|-0.8|-1
Salvatore Elia|1999-06-30|27|ITA|RW|88|750|2028|right|183|||73,60,62,67,32,50,53,67|66|0|0.8|0
Federico Bonazzoli|1997-05-21|29|ITA|ST|88|2500|2027|left|185||36,10,2|75,73,64,66,36,68,74,69|71|0|1.4|2
Louis Mouquet|2004-07-21|22|POR|GK|89|150|2027|right|187|||59,62,62,56,57,63,56,37|63|0|-4.8|1
Antonio Barreca|1995-03-18|31|ITA|LB|89|800|2028|left|180|||67,50,74,67,69,66,66,68|68|0|1.2|2
Matteo Lovato|2000-02-14|26|ITA|CB|89|4000|2026|right|188|||67,42,65,62,75,79,78,67|74|0|-1.8|-2
Kevin Varas|1993-05-26|33|ECU|CM|89|200|2028||0|||55,64,70,67,59,53,58,66|65|1|1.5|1
Luca Moro|2001-01-25|25|ITA|ST|89|1800|2026|right|189||15,0,0|70,69,65,67,31,74,75,64|70|0|0.3|0
Gianluca Caprari|1993-07-30|33|ITA|AM|89|4000|2028|right|171|||76,74,82,83,49,51,62,72|78|0|-1.9|-2
Simone Scaglia|2004-07-12|22|ITA|GK|89|25|2027|right|196|||54,55,56,50,61,54,48,33|62|0|-1.8|-1
Marco Pompetti|2000-05-22|26|ITA|DM|89|450|2028|left|182|||51,54,62,62,64,58,68,69|63|0|1.6|2
Kevin Lasagna|1992-08-10|34|ITA|ST|89|950|2026|left|186|||67,75,69,74,35,75,72,63|73|0|-1.6|-2
Mattia Bortolussi|1996-05-02|30|ITA|ST|89|360|2026||0|||66,62,56,67,25,66,66,54|64|1|2.2|2
Emanuele Zuelli|2001-11-22|25|ITA|CM|89|500|2028|both|179|||62,58,68,64,55,50,59,71|64|0|1.4|1
Alessandro Sorrentino|2002-04-03|24|ITA|GK|89|450|2028|right|190|||68,64,67,60,64,62,59,47|67|0|-1.4|-1
Francesco Di Mariano|1996-04-20|30|ITA|LW|89|1400|2026|right|177|||76,66,66,72,37,48,55,69|70|0|0.4|0
Lorenzo Carissoni|1997-02-07|29|ITA|RB|89|450|2027|right|177|||68,46,60,60,64,58,56,68|63|0|2.6|3
Nicolas Galazzi|2000-12-18|26|ITA|RW|89|450|2029|left|182|76||67,60,59,67,30,42,53,60|63|0|1.5|2
Alessandro Dellavalle|2004-05-11|22|ITA|CB|89|800|2028|right|189|81||51,34,61,54,70,66,72,62|70|0|-6.7|1
Filippo Sgarbi|1997-12-29|28|ITA|CB|89|360|2026||0|||53,35,57,50,63,69,67,58|63|1|1.5|1
Matteo Cocchi|2007-02-01|19|ITA|LB|89|1500|2029|left|179|71|3,0,0|73,46,68,67,66,55,61,65|77|0|-10.6|-2
Christian Pastina|2001-02-15|25|ITA|CB|89|450|2027|left|185|||58,35,51,51,69,61,67,55|64|0|1.1|1
Gabriele Artistico|2002-07-14|24|ITA|ST|89|75|2027|right|177|||59,57,46,58,18,47,50,51|59|0|0.9|0
Cristian Buonaiuto|1992-12-29|33|ITA|LW|89|800|2028|right|179|||73,68,71,75,33,55,60,59|71|0|-0.2|0
Luca Zanimacchia|1998-07-19|28|ITA|RW|89|1800|2028|right|178|||73,62,68,75,32,47,55,67|70|0|-0.2|-1
Alessandro Siano|2001-04-28|25|ITA|GK|90|630|2028||0|||72,65,68,60,64,62,66,45|67|1|0.7|1
Mark Natta|2002-11-28|24|AUS|CB|90|600|2028|left|189|||59,33,58,48,66,71,69,56|69|0|-1.7|-1
Antonio David|2004-01-08|22|ROU|CB|90|630|2028||0|||56,32,59,52,69,69,65,61|70|1|-6.9|-2
Jacopo Gelli|2001-05-11|25|ITA|CB|90|630|2027||0|69||59,33,61,51,69,66,65,59|65|1|0.5|1
Mihajlo Ilić|2003-06-04|23|SRB|CB|90|2000|2027|right|192|65|10,0,0|64,34,61,62,71,75,79,66|72|0|-4.8|0
Gianluca Frabotta|1999-06-24|27|ITA|LB|90|1400|2027|left|187|||70,53,63,70,69,65,75,72|69|0|-0.1|0
Cristian Shpendi|2003-05-19|23|ALB|ST|90|630|2027|right|181||1,0,0|68,66,59,62,26,60,67,63|68|1|-3.5|-1
Riccardo Pagano|2004-11-28|22|ITA|CM|90|2500|2027|right|175|||70,64,77,72,66,54,63,73|76|0|-6.5|-1
Maat Daniel Caprini|2006-02-11|20|ITA|LW|90|2000|2026|right|180|68||71,66,65,73,37,53,53,67|75|0|-9.2|-1
Luca Ferretti|1983-03-06|43|ITA|GK|90|350|2028||0|||70,69,76,67,74,71,71,52|72|1|0.2|0
Xavello Druiventak|2004-05-03|22|NED|ST|90|630|2029||0|||66,66,60,62,24,67,66,61|71|1|-6.3|0
Andrea Ciofi|1999-06-28|27|ITA|CB|90|500|2026|right|187|||53,33,55,53,68,66,65,60|64|0|1.1|1
Luca D'Andrea|2004-09-06|22|ITA|RW|90|2500|2026|left|173|80||72,65,69,78,36,43,56,70|77|0|-6.5|-3
Vittorio Magni|2006-06-01|20|ITA|CB|90|630|2026||0|||55,34,55,51,70,64,63,56|70|1|-9.1|2
Massimiliano Mangraviti|1998-01-24|28|ITA|CB|90|900|2029|left|188|||55,38,60,58,69,72,68,63|67|0|0.3|0
Dimitri Bisoli|1994-03-25|32|ITA|CM|90|1500|2027|right|180|||63,72,79,75,62,60,68,74|73|0|-0.6|-1
Matteo Piacentini|1999-04-20|27|ITA|CB|90|630|2027||0|||61,34,60,55,67,65,69,59|65|1|0.8|1
Marco Dalla Vecchia|2005-02-13|21|ITA|CM|90|500|2029|right|175|81||62,54,65,68,58,45,57,71|70|0|-7.5|-1
Emil Bohinen|1999-03-12|27|NOR|DM|90|1300|2027|left|189|83||65,50,65,67,68,71,78,72|68|0|0.1|0
Jonathan Klinsmann|1997-04-08|29|USA|GK|90|2500|2027|right|195||1,0,0|73,70,76,66,77,75,70,49|73|0|0.1|0
Antony Iannarilli|1990-12-18|36|ITA|GK|91|188|2027||0|||70,73,68,65,65,70,68,50|69|1|-1.3|-1
Filippo Missori|2004-03-24|22|ITA|RB|91|1500|2027|right|182|80||74,51,65,70,68,66,69,69|72|0|-6.4|2
Marco Sala|1999-06-04|27|ITA|LB|91|400|2027|left|182|||63,48,60,60,64,55,62,71|63|0|1.5|1
Armando Izzo|1992-03-02|34|ITA|CB|91|1300|2027|right|183|||60,44,71,65,80,71,76,63|74|0|-2.5|-2
Luca Palmiero|1996-05-01|30|ITA|DM|91|600|2028|right|177|||58,54,68,62,69,57,63,70|66|0|1.3|1
Luca Pandolfi|1998-03-14|28|ITA|ST|91|338|2028||0|||67,61,54,60,24,65,63,56|62|1|1.9|2
Luca Di Maggio|2005-03-31|21|ITA|CM|91|338|2028||0|||59,53,62,65,61,45,58,66|68|1|-6.3|1
Walid Cheddira|1998-01-22|28|MAR|ST|91|2000|2027|right|187||34,4,1|72,70,58,69,29,73,76,66|70|0|0.6|1
Raffaele Russo|1999-02-25|27|ITA|LW|91|275|2027|right|171|||67,53,62,64,27,29,43,64|61|0|2|2
Daniel Fila|2002-08-21|24|CZE|ST|91|2300|2026|left|190|83||71,70,65,67,30,76,78,70|72|0|-2.5|-1
Tommaso Biasci|1994-11-10|32|ITA|AM|91|600|2028|right|182|||64,63,76,68,37,61,60,62|68|0|0.6|1
Giacomo Faticanti|2004-07-31|22|ITA|DM|91|800|2027|right|186|72||59,50,66,64,67,64,70,70|72|0|-6.4|-1
Thomas Berenbruch|2005-05-31|21|ITA|CM|91|1200|2028|left|177|71||64,61,70,71,61,53,64,74|75|0|-8.2|-2
Martin Palumbo|2002-03-05|24|NOR|CM|91|700|2028|left|183|||59,58,71,65,59,59,67,69|67|0|-1.6|1
Michael Venturi|1999-01-23|27|ITA|CB|91|338|2028||0|83||55,33,55,50,65,64,66,59|62|1|1.4|2
Dimitris Sounas|1994-08-12|32|GRE|CM|91|375|2026|right|177|||56,60,73,67,62,50,58,67|66|0|1.3|1
Brando Moruzzi|2004-07-20|22|ITA|CB|91|338|2027||0|72||56,36,51,51,64,64,70,56|68|1|-6.2|-1
Tommaso Cancellotti|1992-05-22|34|ITA|CB|91|188|2028||0|||49,30,59,54,68,68,75,54|66|1|-0.2|0
Michele Besaggio|2002-04-28|24|ITA|CM|91|338|2029||0|||60,60,67,63,56,51,55,63|65|1|-1|0
Lorenco Šimić|1996-07-15|30|CRO|CB|91|750|2028|right|195|||53,41,59,54,70,70,75,61|67|0|0.8|1
Tommaso Martinelli|2006-01-06|20|ITA|GK|91|2000|2026|right|194|68||73,71,70,64,73,68,67,49|78|0|-9.4|-2
Patrick Enrici|2001-05-02|25|ITA|CB|91|350|2028|left|183|||58,33,55,52,66,62,63,61|62|0|1.4|2
Andrea Favilli|1997-05-17|29|ITA|ST|91|1000|2027|right|191|||68,69,60,62,24,70,68,63|67|0|1.4|1
Leandro Chichizola|1990-03-27|36|ARG|GK|92|400|2026|right|185|||71,76,74,63,69,74,66,52|72|0|-1.8|-2
Alessandro Sersanti|2002-02-16|24|ITA|CM|92|400|2028|right|0|||59,52,69,60,56,52,60,71|65|0|-0.9|1
Francesco Zampano|1993-09-30|33|ITA|RW|92|800|2026|right|177|||72,69,71,73,34,46,62,70|71|0|0.1|0
Simone Santoro|1999-09-20|27|ITA|CM|92|360|2027||0|||60,54,66,64,55,52,62,70|63|1|1.5|1
Daniele Montevago|2003-03-18|23|ITA|ST|92|800|2027|right|184|||65,69,61,63,20,66,64,61|69|0|-4|1
Giuseppe Caso|1998-12-09|28|ITA|LW|92|1500|2029|right|172|||74,65,64,73,30,37,52,65|69|0|0|0
Andrea Belotti|1993-12-20|33|ITA|ST|92|1500|2029|right|181||8,2,0|70,78,72,70,29,77,68,68|74|0|-0.7|-1
Tito Fabbri|2009-01-01|17|ITA|CM|92|200|2027||0|||51,49,60,57,47,45,47,58|65|1|-5.2|5
Gastón Brugman|1992-09-07|34|URU|DM|92|2000|2028|right|175|||64,64,78,76,77,69,81,76|76|0|-2.6|-3
Kleis Bozhanaj|2001-03-01|25|ALB|CM|92|360|2028||0|||63,58,65,67,53,51,59,66|62|1|1.6|2
Steven Nador|2002-06-23|24|TOG|CB|92|360|2026||0|||56,32,55,52,65,65,66,58|65|1|-1.3|1
Bryant Nieling|2002-10-31|24|NED|CB|92|25|2026||193|||42,27,45,42,53,62,62,43|55|0|1.8|5
Francesco Folino|2002-01-23|24|ITA|CB|92|800|2027|right|192|88|18,1,0|57,35,55,51,69,71,72,62|68|0|-1.7|-1
Antonio Cannoni|2009-10-04|17|CHI|CB|92|200|2028||0|||51,28,48,40,60,57,50,51|66|1|-5.7|3
Paulo Azzi|1994-07-15|32|BRA|LW|92|750|2026|right|188|||69,69,70,70,36,58,67,68|69|0|0.4|1
Davide Adorni|1992-08-09|34|ITA|CB|92|200|2028||0|||51,34,60,58,70,63,72,58|66|1|-0.1|0
Wisdom Acquah|2007-02-07|19|ITA|DM|92|200|2028|left|184|81||49,45,61,58,56,58,59,59|68|1|-5.7|2
Stênio|2003-04-05|23|BRA|RW|92|600|2026|right|180||5,0,0|68,62,60,69,33,45,52,60|69|0|-3.7|0
Alessandro Bianco|2002-10-01|24|ITA|CM|92|4000|2026|right|173||21,2,0|70,66,77,79,68,52,65,76|76|0|-2.5|-3
Giuseppe Ambrosino|2003-09-10|23|ITA|ST|92|1800|2029|right|187|77|5,0,0|73,70,59,68,28,71,73,65|73|0|-4.3|-1
Giacomo Olzer|2001-04-14|25|ITA|AM|92|600|2027|left|188|||59,60,70,65,39,53,59,68|65|0|1|1
Marco Imperiale|1999-05-01|27|ITA|LB|93|250|2029|left|182|||65,42,57,57,61,56,60,66|61|0|2.1|2
Matias Antonini|1998-04-09|28|BRA|CB|93|275|2026|right|193|||48,32,51,48,64,63,72,54|62|0|1.6|1
Pietro Iemmello|1992-03-06|34|ITA|ST|93|900|2028|right|186|||63,75,69,74,32,75,76,61|72|0|-1.5|-1
Jacopo Petriccione|1995-02-22|31|ITA|DM|93|650|2028|right|176|||55,58,72,68,66,62,70,71|68|0|1.1|1
Samuel Giovane|2003-03-28|23|ITA|CM|93|1400|2027|left|181|||63,60,74,68,65,52,68,74|72|0|-4.6|1
N'dri Philippe Koffi|2002-03-09|24|CIV|ST|93|800|2026|right|187|||69,67,61,65,22,63,65,61|69|0|-1.6|0
Simone Pafundi|2006-03-14|20|ITA|AM|93|5000|2027|left|166|82|1,0,0|81,70,73,77,44,51,49,71|80|0|-8.8|0
Federico Cassa|2006-02-01|20|ITA|AM|93|700|2027|right|0|65||72,59,67,65,35,48,48,65|71|0|-8.9|0
Mirko Pigliacelli|1993-06-30|33|ITA|GK|93|1100|2026|right|184|||80,72,74,68,72,72,72,49|74|0|-0.8|0
Franck Tchaouna|2005-09-09|21|CHA|ST|93|360|2027||0|||66,61,53,60,20,61,68,56|69|1|-6.5|-1
Antonio Candela|2000-04-27|26|ITA|RB|93|900|2027|right|185|||68,43,64,64,68,65,68,71|67|0|0.4|0
Franky Tchaouna|2005-09-19|21|CHA|CM|93|360|2028||0|||60,55,65,61,62,49,53,67|67|1|-6.8|2
Federico Di Francesco|1994-06-14|32|ITA|LW|93|1400|2028|right|171|||74,73,70,75,30,47,51,65|72|0|-0.5|0
Emanuele Pecorino|2001-07-15|25|ITA|ST|93|360|2027||0|||67,63,53,61,20,61,64,58|62|1|1.6|2
Solomon Loubao|2005-12-03|21|FRA|ST|93|360|2027||0|76||64,63,56,60,20,62,64,52|70|1|-6.9|-2
Marco D'Alessandro|1991-02-17|35|ITA|RW|93|175|2028|right|173|||66,62,64,73,30,42,53,60|66|0|-0.6|0
Mehdi Dorval|2001-02-09|25|ALG|LB|93|1800|2026|both|176||1,0,0|74,55,68,66,70,60,61,75|70|0|-0.1|-1
Nicola Mosti|1998-02-07|28|ITA|AM|93|250|2026|left|177|||60,62,61,64,33,42,53,55|61|0|1.9|2
Manuel Nicoletti|1998-12-09|28|ITA|LB|94|100|2027|left|180|||59,38,56,57,57,50,50,58|56|0|3.3|4
Samuele Damiani|1998-01-30|28|ITA|DM|94|350|2026|both|178|||56,51,61,61,65,53,62,66|62|0|1.8|2
Lorenzo Venuti|1995-04-12|31|ITA|RB|94|1200|2026|right|179|||65,49,73,76,71,62,66,75|70|0|0.5|1
Andrea Silipo|2001-04-17|25|ITA|ST|94|292|2027||0|||65,62,49,63,23,61,62,59|62|1|1.7|1
Mohammed Chakir|2000-10-29|26|ITA|ST|94|292|2028||0|||61,64,51,61,23,60,62,54|61|1|2|2
Sergiu Perciun|2006-04-23|20|MDA|AM|94|1500|2026|right|185|81||70,67,70,69,40,50,60,63|75|0|-9.8|-1
Gennaro Acampora|1994-03-29|32|ITA|CM|94|650|2027|left|174|||63,63,73,74,63,52,60,69|68|0|0.5|1
Andrea Oliveri|2003-01-14|23|ITA|RW|94|400|2027|right|181|64||64,59,65,65,31,43,53,62|65|0|-3.5|2
Simone D'Uffizi|2004-01-01|22|ITA|ST|94|292|2029||0|||63,62,57,61,24,58,63,61|64|1|-5.5|3
Abdoul Guiebre|1997-07-17|29|BFA|CB|94|292|2028||0|||56,31,57,48,62,66,67,56|62|1|2.7|2
Giacomo De Pieri|2006-12-29|19|ITA|RW|94|1500|2028|left|174|71||72,65,65,67,30,43,46,67|76|0|-10.5|-2
Matteo Ricci|1994-05-27|32|ITA|DM|94|1600|2028|both|176|||60,58,78,74,72,66,74,73|73|0|-0.6|-1
Marcos Curado|1995-05-09|31|ARG|CB|94|400|2027|right|187|||57,39,57,57,69,66,70,58|66|0|1.4|1
Federico Gattoni|1999-02-16|27|ARG|CB|94|800|2026|right|183||1,0,0|60,36,58,56,73,58,67,64|66|0|0.5|1
Nicholas Rizzo|2000-03-11|26|ITA|CB|94|292|2027||0|||54,27,56,49,63,66,65,57|62|1|1.6|1
Gabriele Gori|1999-02-13|27|ITA|ST|94|550|2029|left|187|||64,66,59,62,26,70,61,58|64|0|1|1
Gian Marco Crespi|2001-06-28|25|ITA|GK|94|100|2028|right|189|||64,56,60,53,55,53,54,39|59|0|2.9|3
Tommaso Milanese|2002-07-31|24|ITA|CM|94|1200|2027|right|173|||71,60,70,72,61,49,63,72|70|0|-1.8|-1
Don Bolsius|1998-11-29|28|NED|ST|94|292|2028||0|||61,65,53,57,18,60,62,57|61|1|2|2
Matteo Brunori|1994-11-01|32|ITA|ST|94|4700|2028|right|180|87||76,80,72,81,37,71,81,68|78|0|-2.2|-2
Samuele Perisan|1997-08-21|29|ITA|GK|95|400|2029|left|192|||68,65,67,55,63,60,59,41|65|0|2.3|2
Duccio Degli Innocenti|2003-04-28|23|ITA|DM|95|500|2027|right|180|||59,55,67,64,62,63,65,65|69|0|-3.6|-1
Simone Romagnoli|1990-02-09|36|ITA|CB|95|800|2028|right|193|||54,39,73,61,76,80,79,58|74|0|-3.3|-3
Luca Magnino|1997-08-13|29|ITA|CM|95|1000|2027|right|185|||57,59,74,68,58,56,66,72|67|0|1.5|1
Stiven Shpendi|2003-05-19|23|ALB|ST|95|2700|2028|right|181|||77,74,63,66,32,69,69,68|73|0|-4.6|1
Jacopo Seghetti|2005-02-17|21|ITA|GK|95|150|2027|right|189|||58,59,63,60,58,60,58,40|66|0|-5.6|-1
Joseph Ceesay|1998-06-03|28|GAM|CM|95|270|2026||0|||58,56,66,58,56,48,54,68|61|1|2.1|2
Filippo Distefano|2003-08-28|23|ITA|AM|95|600|2028|right|0|||67,64,66,66,38,51,53,64|68|0|-4|-1
Gerard Yepes|2002-08-25|24|ESP|DM|95|500|2027|right|170|||56,50,68,66,65,48,59,67|65|0|-1.1|3
Filippo Bandinelli|1995-03-29|31|ITA|CM|95|2500|2029|left|180|||65,67,79,77,65,61,74,77|74|0|-0.5|-1
Marco Curto|1999-01-05|27|ITA|CB|95|1400|2028|right|191|||58,38,58,61,71,73,76,64|69|0|-0.6|0
Cristian Cauz|1996-08-15|30|ITA|LB|95|300|2027|left|188|||65,45,57,58,66,62,64,69|63|0|1.9|2
Matteo Egan|2007-01-01|19|IRL|CM|95|150|2027||0|||58,50,58,58,52,44,47,63|63|1|-5|3
Edoardo Biondini|2009-01-01|17|ITA|CM|95|150|2029||0|||54,48,59,53,50,43,39,54|66|1|-4.5|4
Lapo Deli|2006-04-25|20|ITA|DM|95|270|2026|left|0|68||53,50,56,55,64,56,60,65|66|1|-6.2|2
Luca Belardinelli|2001-03-14|25|ITA|CM|95|700|2027|right|190|||59,59,70,67,59,62,67,66|65|0|1|1
Bohdan Popov|2007-04-04|19|UKR|ST|95|3000|2027|right|193|||65,73,64,65,25,75,73,62|79|0|-10.1|-2
Niccolò Corrado|2000-03-19|26|ITA|CB|95|270|2028||0|69||50,33,52,46,64,65,67,57|61|1|1.6|2
Karim Zedadka|2000-06-09|26|ALG|LW|95|250|2026|right|184|||60,56,61,66,25,40,51,59|61|0|2.1|2
Finn Dahmen|1998-03-27|28|GER|GK|96|12000|2026|right|186||35,0,0|82,84,84,76,74,73,76,57|81|0|-3.8|-4
Calvin Brackelmann|1999-08-22|27|GER|CB|96|2250|2027||0|||66,34,67,58,74,70,72,66|71|1|-0.8|-1
Han-Noah Massengo|2001-07-07|25|FRA|CM|96|8000|2029|right|178||34,2,1|70,73,79,83,69,63,71,80|76|0|-1.2|-1
Chrislain Matsima|2002-05-15|24|FRA|CB|96|22000|2029|right|193||20,1,1|71,46,73,67,83,85,89,74|82|0|-4.2|-3
Jeffrey Gouweleeuw|1991-07-10|35|NED|CB|96|1000|2026|right|188||12,0,1|54,36,71,60,79,75,79,57|74|0|-1.9|-2
Seol Young-woo|1998-12-05|28|KOR|RB|96|6500|2026|right|180||18,0,1|78,54,72,77,76,65,74,78|75|0|-1.1|-1
Sima Suso|2005-05-28|21|GER|CM|96|2250|2026||0|||63,63,75,73,62,59,65,75|74|1|-7.8|-1
Rodrigo Ribeiro|2005-04-28|21|POR|ST|96|4000|2030|right|186||16,2,0|77,73,65,72,32,70,77,64|77|0|-7.5|-1
Mert Kömür|2005-07-17|21|GER|AM|96|12000|2028|both|184||30,2,4|70,78,82,79,47,68,69,70|83|0|-6.9|-4
Michael Gregoritsch|1994-04-18|32|AUT|ST|96|1500|2026|left|193||33,9,5|67,76,72,65,26,76,78,59|72|0|1.2|2
Yannik Keitel|2000-02-15|26|GER|DM|96|2000|2026|both|186|113|6,0,0|60,57,69,63,72,68,76,77|70|0|-0.4|0
Steve Mounié|1994-09-29|32|BEN|ST|96|1500|2026|right|189||24,3,1|74,72,65,70,28,76,80,64|72|0|0.8|1
Hennes Behrens|2005-01-19|21|GER|LB|96|5000|2027|right|175||16,1,2|79,55,73,77,73,62,68,74|80|0|-7.6|-3
Tim Breithaupt|2002-02-07|24|GER|DM|96|2000|2028|right|192|||61,56,68,64,71,77,78,74|73|0|-2.4|-3
Robin Fellhauer|1998-01-21|28|GER|DM|96|3500|2028|right|182||36,3,3|62,61,71,72,75,72,80,75|73|0|-0.5|0
Alexis Claude-Maurice|1998-06-06|28|FRA|AM|96|15000|2026|right|176||30,5,4|79,77,80,83,47,60,70,75|79|0|-1.8|-2
Arijon Ibrahimović|2005-12-11|21|GER|AM|96|10000|2027|right|178|110|34,2,5|83,69,80,81,45,60,62,74|81|0|-7|-1
Nediljko Labrović|1999-10-10|27|CRO|GK|96|2000|2028|right|196||1,0,0|70,74,71,68,81,71,71,50|72|0|-0.7|0
Faik Sakar|2008-01-14|18|GER|AM|96|1250|2026|right|178|||64,59,67,70,34,49,49,58|76|1|-9.6|-2
Marius Wolf|1995-05-27|31|GER|RB|96|2500|2026|right|188||31,1,2|71,55,75,79,74,74,73,75|74|0|1|1
Anton Kade|2004-01-17|22|GER|AM|96|10000|2028|right|185||29,6,1|72,74,80,81,46,67,69,77|82|0|-6.1|-4
Fabian Rieder|2002-02-16|24|SUI|AM|96|12000|2029|left|181||38,6,4|77,80,80,78,46,62,68,77|80|0|-2.9|-3
Juma Bah|2006-04-11|20|SLE|CB|96|10000|2030|right|195|14|34,0,0|65,40,66,57,81,80,81,69|83|0|-8.3|-3
Tim Schnitzer|2008-02-07|18|GER|DM|96|1250|2028||0||1,0,0|60,54,67,59,68,57,58,65|74|1|-9.5|0
Uchenna Ogundu|2006-05-12|20|NGR|ST|96|4000|2030|right|180||22,2,3|77,71,69,74,33,70,69,72|80|0|-8.4|-1
Noahkai Banks|2006-12-01|20|GER|CB|96|20000|2028|right|193||23,1,1|67,46,72,66,81,88,84,71|88|0|-8.1|-6
Mahmut Küçükşahin|2004-04-07|22|TUR|DM|96|150|2026|right|182|||48,43,52,57,64,54,62,64|61|0|-3.8|2
Tom Wisbereit|2007-11-17|19|GER|GK|96|1250|2027||195|||69,65,68,59,75,66,64,49|75|1|-10.8|-1
Frederik Rønnow|1992-08-04|34|DEN|GK|97|2000|2027|right|188||33,0,0|78,79,81,72,80,81,72,54|79|0|-2.2|-2
Felix Uduokhai|1997-09-09|29|GER|CB|97|3500|2026|left|193||20,0,0|66,39,62,58,75,77,78,67|73|0|0.3|0
Andrik Markgraf|2006-03-07|20|GER|LB|97|300|2029|left|172|||60,45,66,62,59,50,50,65|69|0|-6.7|1
Zeno Van Den Bosch|2003-07-06|23|BEL|CB|97|6000|2028|right|191||35,0,1|70,45,69,61,77,81,83,66|79|0|-5.3|-2
Marvin Friedrich|1995-12-13|31|GER|CB|97|1800|2026|right|193||7,0,0|61,39,65,56,72,82,81,61|73|0|0.5|0
Aljoscha Kemlein|2004-08-02|22|GER|DM|97|12000|2028|right|188||32,0,2|66,63,79,72,79,79,86,81|83|0|-6|-5
Oliver Burke|1997-04-07|29|SCO|ST|97|3000|2028|right|188||31,6,2|72,72,67,71,28,71,80,68|72|0|1.1|1
Rani Khedira|1994-01-27|32|TUN|DM|97|2000|2027|right|188||38,5,2|56,61,75,67,74,76,87,76|74|0|0.5|0
Livan Burcu|2004-09-28|22|TUR|LW|97|4000|2028|right|180||19,1,1|78,67,71,77,39,52,64,72|76|0|-6.1|0
Jeong Woo-yeong|1999-09-20|27|KOR|AM|97|3500|2028|right|179||31,5,1|71,76,71,76,43,53,63,68|73|0|-0.1|-1
András Schäfer|1999-04-13|27|HUN|CM|97|4500|2026|right|178||31,2,1|69,68,78,76,67,60,67,79|74|0|-0.4|-1
Leopold Querfeld|2003-12-20|23|AUT|CB|97|20000|2029|right|190||34,7,0|70,49,78,64,84,86,86,74|85|0|-6.1|-6
Tom Rothe|2004-10-29|22|GER|LB|97|10000|2027|left|193||24,2,0|79,61,75,74,76,83,83,85|80|0|-6.3|-1
Derrick Köhn|1999-02-04|27|GHA|LB|97|4000|2028|left|180||29,1,2|77,56,71,73,74,70,68,74|73|0|-0.4|0
Josip Juranović|1995-08-16|31|CRO|RB|97|2000|2028|right|173||11,1,1|76,52,73,74,74,59,58,75|73|0|0.8|0
Janik Haberer|1994-04-02|32|GER|CM|97|2000|2026|right|187||31,0,2|60,67,80,73,67,65,79,77|74|0|0.7|0
Michel Aebischer|1997-01-06|29|SUI|CM|97|4000|2028|right|183||39,1,2|69,65,76,81,68,64,71,78|74|0|0.3|0
Tim Skarke|1996-09-07|30|GER|ST|97|1500|2029|right|181||25,1,1|74,70,65,72,29,69,68,68|70|0|1.5|2
Andrej Ilić|2000-04-03|26|SRB|ST|97|9000|2026|right|189||34,6,12|78,78,75,74,33,82,76,68|77|0|-1.6|-1
Robert Skov|1996-05-20|30|DEN|LW|97|2000|2029|left|185||4,1,0|71,69,69,76,37,59,64,75|72|0|0.5|0
Carl Klaus|1994-01-16|32|GER|GK|97|350|2029|right|189||4,0,0|69,70,67,67,64,68,66,47|68|0|1.7|2
Marin Ljubičić|2002-02-28|24|CRO|ST|97|2500|2027|right|183||2,2,0|74,74,62,68,26,68,72,66|75|0|-2.7|-3
Christopher Trimmel|1987-02-24|39|AUT|RB|97|600|2026|right|189||31,0,4|62,51,79,74,77,73,73,69|72|0|0.1|0
Emmanuel Latte Lath|1999-01-01|27|CIV|ST|97|10000|2027|right|176|||89,77,65,78,33,74,72,71|78|0|-2.4|-3
Kastriot Imeri|2000-06-27|26|SUI|LW|97|2000|2026|right|178|||72,63,65,79,36,48,54,66|70|0|-0.5|0
Matheo Raab|1998-12-18|28|GER|GK|97|600|2028|right|186||2,0,0|68,64,71,60,62,68,61,43|67|0|1|1
Mekhi Gray|2007-02-19|19|JAM|ST|97|500|2029||0|||68,62,55,60,23,62,56,57|72|1|-7.9|-1
Stanley Nsoki|1999-04-09|27|FRA|CB|97|2000|2028|left|184||14,1,2|62,43,65,57,75,67,72,68|70|0|-0.2|0
Linus Güther|2010-04-08|16|GER|LW|97|1000|2027|right|175||1,0,0|76,51,50,64,23,32,32,59|75|0|-8.1|2
Karl Hein|2002-04-13|24|EST|GK|98|3000|2029|right|193||2,0,0|73,75,74,72,76,75,73,51|75|0|-3.1|-2
Olivier Deman|2000-04-06|26|BEL|LB|98|3500|2027|left|181||17,1,3|73,53,71,70,77,68,67,73|73|0|-0.6|-1
Oskar Wójcik|2003-07-21|23|POL|CB|98|5000|2030|right|191|||61,43,66,62,77,76,84,71|78|0|-5.4|-3
Niklas Stark|1995-04-14|31|GER|CB|98|2500|2028|right|190||15,0,0|59,40,69,58,77,77,80,60|74|0|0.2|0
Amos Pieper|1998-01-17|28|GER|CB|98|4000|2028|right|192||19,0,0|66,40,62,56,75,79,83,73|74|0|-1.4|-1
Jens Stage|1996-11-08|30|DEN|CM|98|14000|2027|right|187||29,10,2|69,77,84,80,79,77,81,84|81|0|-1.2|-2
Mitchell Weiser|1994-04-21|32|GER|RB|98|3000|2026|right|177|||78,58,76,75,75,64,66,83|76|0|-0.8|-1
Keke Topp|2004-03-25|22|GER|ST|98|3000|2027|right|192||21,1,1|74,73,62,64,26,75,80,70|77|0|-5.8|-3
Niclas Füllkrug|1993-02-09|33|GER|ST|98|3500|2027|right|189|20|29,1,0|75,80,74,78,37,76,81,71|78|0|-0.7|-1
Justin Njinmah|2000-11-15|26|GER|RW|98|5000|2027|right|185||34,5,0|75,75,69,77,41,62,63,75|74|0|-0.5|0
Arthur|2003-03-17|23|BRA|RB|98|8000|2030|right|174|107|31,2,3|83,62,75,77,75,64,70,77|81|0|-4.2|-4
Senne Lynen|1999-02-19|27|BEL|DM|98|8000|2027|right|185||32,0,1|61,60,79,70,80,75,80,80|77|0|-1.9|-2
Ludovit Reis|2000-06-01|26|SVK|CM|98|3000|2028|right|178||11,0,0|68,70,75,72,66,59,72,76|72|0|-0.5|-1
Moussa N'Diaye|2002-06-18|24|SEN|LB|98|4000|2027|left|181|169|19,0,0|82,53,66,74,71,69,69,78|75|0|-2.4|-1
Marco Grüll|1998-07-06|28|AUT|LW|98|4000|2029|both|181||34,3,1|78,66,69,78,39,58,65,73|73|0|-0.3|0
Eren Dinkçi|2001-12-13|25|TUR|RW|98|6000|2028|right|188|102|26,4,3|79,68,75,78,39,64,65,77|75|0|-1.1|-1
Kenny Quetant|2006-07-17|20|HAI|ST|98|3000|2029|right|189||9,1,0|70,72,64,71,36,73,73,59|77|0|-9|-1
Chuki|2004-04-29|22|ESP|AM|98|4000|2028|left|176|||74,70,77,75,41,54,62,72|79|0|-6.8|-3
Dariusz Stalmach|2005-12-08|21|POL|CM|98|1575|2027||0|||60,62,72,73,63,56,61,75|75|1|-8.1|-1
Markus Kolke|1990-08-18|36|GER|GK|98|300|2028|right|187|||72,72,75,62,66,69,70,49|71|0|-1|-1
Cedric Itten|1996-12-27|29|SUI|ST|98|1800|2028|right|190||4,1,0|65,74,63,62,29,73,76,66|70|0|0.8|1
Felix Agu|1999-09-27|27|NGA|LB|98|4500|2026|right|180||12,0,1|76,50,76,72,73,71,68,77|74|0|-0.9|-1
Skelly Alvero|2002-05-04|24|FRA|DM|98|2500|2027|right|202||2,0,0|56,60,76,62,68,77,81,76|72|0|-2.7|-1
Salim Musah|2006-02-22|20|GER|ST|98|2000|2026|right|198||8,1,0|63,70,57,67,28,77,78,67|76|0|-9|-1
Alexander Schlager|1996-02-01|30|AUT|GK|98|2000|2028|right|185||14,0,0|74,73,78,69,70,70,71,52|74|0|0.6|0
Marco Friedl|1998-03-16|28|AUT|CB|98|10000|2027|left|187||32,1,0|70,48,70,63,81,82,79,74|78|0|-2.1|-2
Mick Schmetgens|2007-09-09|19|GER|CB|98|700|2028|right|190||2,0,0|61,39,50,53,66,66,69,56|74|0|-9.3|-2
Mats Heitmann|2006-02-11|20|GER|CB|98|1575|2028||195|||59,38,58,53,71,74,71,61|75|1|-9.9|0
Stefan Smarkalev|2007-05-14|19|BUL|GK|98|150|2026|right|188|||63,54,59,51,58,56,52,40|68|0|-6.3|-1
Paul Erevbenagie|2007-08-19|19|GER|ST|98|875|2026||0|||68,67,58,58,22,67,60,57|73|1|-9.5|0
Youri Regeer|2003-08-18|23|NED|DM|98|5000|2028|right|177|162|35,0,3|67,60,77,75,73,71,75,80|76|0|-4.1|0
Gregor Kobel|1997-12-06|29|SUI|GK|99|40000|2027|right|196||52,0,0|85,87,87,80,90,88,81,64|86|0|0.7|1
Waldemar Anton|1996-07-20|30|GER|CB|99|18000|2027|right|189||47,3,0|71,49,78,67,86,85,85,78|83|0|-0.8|-1
Nico Schlotterbeck|1999-12-01|27|GER|CB|99|55000|2030|left|191||39,6,2|72,50,74,69,92,87,90,83|86|0|-0.4|0
Ramy Bensebaini|1995-04-16|31|ALG|CB|99|7000|2026|left|187||41,7,3|67,51,74,67,82,82,82,75|79|0|-0.3|0
Jobe Bellingham|2005-09-23|21|ENG|CM|99|40000|2029|right|191||46,0,4|72,75,86,84,78,84,88,91|90|0|-5.2|-6
Felix Nmecha|2000-10-10|26|GER|CM|99|50000|2029|right|190||47,6,5|74,76,92,85,75,82,90,91|85|0|-4.1|-4
Serhou Guirassy|1996-03-12|30|GUI|ST|99|32000|2027|right|187||48,25,6|80,90,73,80,39,90,86,80|85|0|-0.1|0
Maximilian Beier|2002-10-17|24|GER|ST|99|40000|2028|right|185||46,11,10|83,87,81,81,39,83,85,82|85|0|-4.3|-2
Carney Chukwuemeka|2003-10-20|23|AUT|CM|99|20000|2029|right|187||41,3,2|73,75,87,80,71,74,82,85|85|0|-4.7|-5
Ethan Nwaneri|2007-03-21|19|ENG|AM|99|35000|2029|left|176|0|21,3,1|78,78,86,82,45,60,66,79|90|0|-5.9|-2
Konstantinos Karetsas|2007-11-19|19|GRE|AM|99|35000|2028|left|173||47,2,16|83,71,88,85,53,59,60,83|89|0|-6.6|-1
Marcel Sabitzer|1994-03-17|32|AUT|CM|99|6000|2026|right|178||39,2,5|68,69,87,79,74,67,70,80|79|0|-0.5|-1
Fábio Silva|2002-07-19|24|POR|ST|99|22000|2029|right|185||39,3,7|81,81,80,84,34,79,81,80|82|0|-3.4|-3
Joane Gadou|2007-01-17|19|FRA|CB|99|20000|2030|right|195||11,0,0|74,47,70,64,81,83,80,73|88|0|-8.6|-3
Emre Can|1994-01-12|32|GER|CB|99|3000|2026|right|186||16,3,0|64,49,71,63,79,81,74,64|76|0|0.1|0
Daniel Svensson|2002-02-12|24|SWE|LB|99|22000|2028|left|183||49,4,2|85,61,80,80,84,76,80,83|86|0|-4.3|-7
Joey Veerman|1998-11-19|28|NED|CM|99|25000|2027|right|185||41,8,15|69,75,93,80,73,76,79,85|82|0|-2.8|-2
Julian Ryerson|1997-11-17|29|NOR|RB|99|25000|2027|right|183||46,0,18|87,61,86,83,79,75,82,84|82|0|-3.4|-3
Justin Lerma|2008-05-05|18|ECU|CM|99|5500|2028||0|||65,59,75,76,69,59,62,76|79|1|-9.9|1
Patrick Drewes|1993-02-04|33|GER|GK|99|300|2026|right|194|||70,70,68,63,67,69,65,47|69|0|2.1|2
Alexander Meyer|1991-04-13|35|GER|GK|99|500|2026|right|195|||75,70,74,63,79,69,72,52|73|0|-0.8|-1
Kauã Prates|2008-08-12|18|BRA|LB|99|10000|2026|left|184|||75,52,67,78,77,68,67,78|84|0|-9.4|-1
Filippo Mane|2005-03-08|21|ITA|CB|99|2500|2027|right|188||6,0,0|65,41,64,65,73,69,78,65|78|0|-8.1|-2
Samuele Inácio|2008-04-02|18|ITA|AM|99|15000|2028|right|176||7,1,0|74,71,81,78,47,58,62,72|86|0|-8.7|-3
Mathis Albert|2009-05-21|17|USA|LW|99|5500|2026|right|179||1,0,0|77,66,69,71,37,49,48,66|80|1|-10.4|2
Jan-Luca Riedl|2009-05-29|17|GER|CB|99|5500|2027||0|||63,39,64,55,76,73,63,65|80|1|-10.8|2
Enzo dos Santos|2009-01-28|17|LUX|CM|99|5500|2027|right|186|||65,66,75,68,62,65,64,75|81|1|-10|0
Giannis Konstantelias|2003-03-05|23|GRE|AM|99|22000|2028|both|178||34,13,8|75,78,86,83,51,60,75,78|86|0|-4.7|-7
Mussa Kaba|2008-11-17|18|GER|DM|99|5500|2030|right|196|||60,55,68,66,75,78,78,72|82|1|-10.1|0
Luca Reggiani|2008-01-09|18|ITA|CB|99|10000|2028|right|194||9,1,0|63,40,68,62,77,84,73,65|86|0|-9.9|-5
Frank Lehmann|1989-04-29|37|GER|GK|100|300|2027||0|||73,73,68,65,71,74,67,51|71|1|-1.1|-1
Nicholas Mickelson|1999-07-24|27|THA|LB|100|1000|2026|right|179||1,0,0|72,47,62,66,67,58,65,72|67|0|0.5|0
Florian Le Joncour|1995-02-03|31|FRA|CB|100|600|2027|left|193|||51,32,61,55,69,71,76,62|67|0|1.3|2
Amara Condé|1997-01-06|29|GUI|DM|100|800|2027|right|173|||63,51,67,66,67,55,63,74|66|0|1.7|2
Maurice Krattenmacher|2005-08-11|21|GER|AM|100|3500|2028|both|180|||72,68,73,77,39,54,65,72|80|0|-8.1|-5
Łukasz Poręba|2000-03-13|26|POL|DM|100|2000|2026|right|179|||63,59,72,70,68,68,72,77|70|0|-0.4|0
Noel Futkeu|2002-12-06|24|GER|ST|100|400|2028|right|183|101||64,64,54,63,23,62,63,56|65|0|-0.9|2
Noah Darvich|2006-09-25|20|GER|AM|100|4000|2026|left|184|113||75,71,73,73,40,57,60,71|79|0|-8.9|-1
Raif Adam|2005-09-07|21|GER|CM|100|540|2029||0|||63,56,70,64,54,52,62,65|69|1|-7.6|1
Luca Pfeiffer|1996-08-20|30|GER|ST|100|1200|2026|right|196|||67,69,63,63,30,80,81,65|69|0|0.5|1
Frederik Schmahl|2002-12-21|24|GER|CM|100|540|2026||0|||56,52,70,67,60,51,60,68|66|1|-1.3|2
Lukas Pinckert|2000-01-22|26|GER|CB|100|540|2027||0|||56,31,60,54,67,66,67,56|65|1|0.9|0
Nicolas Kristof|1999-12-20|27|AUT|GK|100|540|2027||0|||68,64,69,61,65,67,58,48|66|1|0.7|1
Lasse Günther|2003-03-21|23|GER|LB|100|800|2027|left|183|||64,43,64,66,69,56,64,71|69|0|-3.9|-1
Luca Schnellbacher|1994-05-06|32|GER|ST|100|540|2028||0|||64,71,60,69,20,66,68,59|68|1|0.9|1
Lukas Petkov|2000-11-01|26|BUL|RW|100|3000|2026|right|183||2,0,0|76,68,70,75,38,58,63,70|72|0|-1.1|-1
Luca Sirch|1999-06-14|27|GER|CB|100|540|2027||0|||59,35,57,53,67,64,71,52|65|1|0.8|0
Tim Boss|1993-06-28|33|GER|GK|100|300|2028||0|||71,68,70,58,69,64,65,46|68|1|1.2|2
Tom Zimmerschied|1998-09-22|28|GER|CM|100|540|2028||0|||62,53,68,70,55,50,61,71|64|1|1.1|1
Jan Gyamerah|1995-06-18|31|GHA|CB|100|540|2028||0|||53,29,60,56,70,72,69,61|67|1|1.2|1
Maximilian Rohr|1995-06-27|31|GER|CB|100|540|2026||0|||55,36,68,58,68,69,74,54|67|1|1.1|1
Cole Campbell|2006-02-20|20|USA|RW|100|5000|2029|left|170||6,0,0|79,69,71,76,34,42,51,72|79|0|-8.9|0
Francis Onyeka|2007-04-29|19|GER|AM|100|6000|2027|left|186|107||75,67,78,73,44,60,63,73|80|0|-9.5|0
David Mokwa|2004-05-03|22|FRA|ST|100|1000|2028|right|180|||67,71,62,64,22,62,65,62|73|0|-6.3|-2
Felix Keidel|2003-06-14|23|GER|CB|100|540|2027||0|||57,32,57,50,66,67,70,62|69|1|-3.9|0
Noah Atubolu|2002-05-25|24|GER|GK|101|25000|2026|right|190|102|49,0,0|85,89,84,75,83,82,82,61|87|0|-5.3|-5
Elias Baum|2005-10-26|21|GER|RB|101|4000|2027|right|180||5,0,0|75,59,67,72,75,65,68,77|81|0|-7.7|-4
Lilian Brassier|1999-11-02|27|TOG|CB|101|12000|2028|left|186||27,0,1|67,46,73,69,81,80,82,77|78|0|-2|-2
Robin Koch|1996-07-17|30|GER|CB|101|10000|2029|right|192||42,3,3|65,45,71,69,84,82,86,74|80|0|-1.3|-1
Otávio|2005-11-25|21|BRA|CB|101|1500|2028|left|193||22,0,1|61,36,59,55,69,74,76,63|73|0|-7.6|1
Oscar Højlund|2005-01-04|21|DEN|CM|101|15000|2028|right|184||28,1,2|67,69,84,84,73,69,79,82|86|0|-7.2|-4
Ansgar Knauff|2002-01-10|24|GER|RW|101|15000|2027|right|180||38,7,4|91,75,75,78,46,52,66,81|81|0|-3.3|-3
Farès Chaïbi|2002-11-28|24|ALG|AM|101|15000|2027|right|183||46,4,10|81,76,84,81,47,63,73,78|84|0|-4|-6
Jonathan Burkardt|2000-07-11|26|GER|ST|101|30000|2029|right|181||29,15,2|84,84,70,84,40,80,85,77|83|0|-2.5|-3
Younes Ebnoutalib|2003-09-13|23|GER|ST|101|8000|2030|right|191||7,1,0|76,79,65,69,34,83,79,75|80|0|-5|-4
Noël Aséko|2005-11-22|21|GER|DM|101|6000|2028|right|178|||67,61,74,71,77,69,77,79|80|0|-7.9|-1
Ritsu Dōan|1998-06-16|28|JPN|RW|101|17000|2029|left|172||43,7,7|91,78,71,82,41,57,61,76|80|0|-2.5|-2
Timothy Chandler|1990-03-29|36|USA|RB|101|350|2026|right|187||1,0,0|60,56,73,71,75,69,71,69|70|0|-0.6|-1
Niko Iličević|2010-10-31|16|GER|CM|101|2500|2027||0|||62,61,72,65,54,52,49,69|76|1|-9.8|4
Raphael Onyedika|2001-04-19|25|NGA|DM|101|23000|2026|right|184||46,5,2|72,64,83,81,84,83,85,81|82|0|-2.8|-3
Keita Kosugi|2006-03-18|20|JPN|LB|101|5000|2030|left|172|||82,54,74,76,68,60,60,77|82|0|-8.7|-4
Mario Götze|1992-06-03|34|GER|AM|101|3000|2027|right|176||29,0,2|78,71,84,82,46,56,66,70|78|0|-1.7|-2
Ayoube Amaimouni|2004-11-30|22|MAR|RW|101|10000|2030|left|179||19,2,3|84,74,72,80,42,51,63,74|83|0|-6.2|-5
Love Arrhov|2008-05-17|18|SWE|AM|101|5000|2027|right|178||5,0,0|72,67,70,80,43,48,48,64|80|0|-10|-1
Jens Grahl|1988-09-22|38|GER|GK|101|200|2026|right|192||1,0,0|68,69,72,65,71,65,61,52|69|0|0.4|1
Nnamdi Collins|2004-01-10|22|GER|CB|101|20000|2029|right|188||30,1,2|71,45,74,69,83,85,86,76|85|0|-6.8|-4
Malik Pimpong|2008-01-01|18|DEN|LW|101|2500|2030|right|190|||70,69,62,70,33,49,57,62|79|1|-10.7|0
Jeremiaha Maluze|2004-11-11|22|GER|CB|101|4500|2028||0|||62,47,67,64,78,76,76,69|77|1|-7.1|-1
Amil Šiljević|2007-01-19|19|BIH|GK|101|2500|2028|right|192|||72,69,72,62,74,73,70,47|79|1|-10.3|-2
Kauã Santos|2003-04-11|23|BRA|GK|101|7000|2029|right|196||16,0,0|77,81,78,74,77,78,75,59|83|0|-5|-7
Can Uzun|2005-11-11|21|TUR|AM|101|45000|2028|right|186||30,10,7|77,82,91,83,50,75,78,80|90|0|-6.1|-4
Jessic Ngankam|2000-07-20|26|GER|ST|101|700|2027|right|184||4,0,0|68,65,59,64,25,67,67,63|65|0|1.1|1
Mio Backhaus|2004-04-16|22|GER|GK|102|15000|2027|right|194||32,0,0|82,82,82,77,89,78,75,58|87|0|-7.1|-7
Philipp Lienhart|1996-07-11|30|AUT|CB|102|10000|2029|right|189||35,2,0|68,43,74,64,81,80,88,75|79|0|-0.6|0
Anthony Jung|1991-11-03|35|GER|CB|102|600|2026|left|186||15,0,0|54,37,71,61,78,71,72,62|72|0|-1.4|-1
Patrick Osterhage|2000-02-01|26|GER|DM|102|12000|2028|left|186||31,2,0|64,66,80,74,78,76,85,84|78|0|-1.9|-1
Derry Scherhant|2002-11-10|24|GER|LW|102|7500|2028|right|185||48,7,2|85,74,67,77,40,59,70,72|77|0|-2.4|-1
Maximilian Eggestein|1996-12-08|30|GER|CM|102|10000|2029|right|181||52,6,1|72,72,81,86,75,71,76,84|79|0|-0.7|0
Lucas Höler|1994-07-10|32|GER|ST|102|3000|2029|right|184||47,5,3|73,78,70,76,30,74,77,71|76|0|0.5|0
Yuito Suzuki|2001-10-25|25|JPN|AM|102|24000|2027|right|175||42,9,7|83,78,86,84,48,59,70,82|82|0|-2.8|-3
Yannik Engelhardt|2001-02-07|25|GER|DM|102|7000|2026|right|184||33,2,2|67,64,78,71,78,71,79,77|76|0|-1.3|-1
Lukas Kübler|1992-08-30|34|GER|RB|102|1500|2027|right|182||34,4,2|68,59,83,75,78,71,70,75|75|0|-0.8|-1
Niklas Beste|1999-01-04|27|GER|RW|102|10000|2029|left|175||47,3,7|83,73,69,85,44,56,62,71|78|0|-1.8|-2
Rihito Yamamoto|2001-12-12|25|JPN|DM|102|7000|2029|left|179||38,5,8|67,62,76,71,80,72,77,79|76|0|-1.3|-1
Florian Müller|1997-11-13|29|GER|GK|102|1200|2027|left|190||4,0,0|70,74,71,63,67,69,66,51|70|0|1|1
Cyriaque Irié|2005-06-20|21|BFA|RW|102|8000|2026|left|185||15,0,0|80,75,72,77,38,63,71,75|82|0|-7.5|-4
Florent Muslija|1998-07-06|28|KVX|LW|102|1800|2029|right|172||2,1,1|72,65,66,75,39,43,50,70|70|0|-0.1|-1
Jannik Huth|1994-04-15|32|GER|GK|102|400|2027|right|185|||66,69,74,66,63,67,64,49|68|0|1.8|2
Berkay Yılmaz|2005-02-25|21|TUR|CB|102|3150|2027||0|||59,39,63,61,76,73,77,66|80|1|-8.4|-5
Matthias Ginter|1994-01-19|32|GER|CB|102|5000|2026|right|189||51,5,8|59,49,73,64,83,81,85,70|79|0|-1.2|-1
Philipp Treu|2000-12-03|26|GER|RB|102|15000|2026|right|173||45,1,3|83,60,76,85,80,68,73,84|80|0|-2.5|-3
Christian Günter|1993-02-28|33|GER|LB|102|2000|2029|left|184||37,0,6|71,56,80,77,76,72,75,77|75|0|0.5|1
Igor Matanović|2003-03-31|23|CRO|ST|102|22000|2029|right|194||51,15,4|78,82,72,80,35,86,87,81|86|0|-4.7|-5
Vincenzo Grifo|1993-04-07|33|ITA|LW|102|4000|2026|right|180||52,14,10|78,80,81,81,44,56,69,73|79|0|-0.9|-1
Jordy Makengo|2001-08-03|25|COD|LB|102|6000|2027|left|191||32,0,2|77,57,68,72,74,80,79,86|75|0|-0.7|-1
Max Rosenfelder|2003-02-10|23|GER|CB|102|6000|2029|right|186||18,0,0|67,43,70,65,79,74,79,71|77|0|-5|-2
Rouven Tarnutzer|2007-07-24|19|SUI|CM|102|175|2026|right|184||1,0,0|50,44,63,59,51,52,52,61|65|0|-5.3|2
Keisuke Gotō|2005-06-03|21|JPN|ST|102|10000|2028|right|191||39,11,7|80,79,70,72,40,76,88,74|85|0|-7.6|-5
Bruno Ogbus|2005-12-17|21|SUI|CB|102|15000|2029|right|188||24,0,0|72,44,67,62,83,82,83,72|86|0|-7.6|-6
Daniel Heuer Fernandes|1992-11-13|34|POR|GK|103|1200|2027|right|188||34,0,0|80,74,79,69,72,76,74,57|76|0|-1.3|-1
David Møller Wolfe|2002-04-23|24|NOR|LB|103|8000|2029|left|185|21|28,2,4|78,59,74,78,79,76,71,75|80|0|-3|-3
Bilal Nadir|2003-11-28|23|MAR|CM|103|8000|2026|left|179||24,0,4|70,69,79,80,71,64,74,84|79|0|-4.6|-3
Martin Adeline|2003-12-02|23|FRA|AM|103|3000|2026|right|180|||71,65,76,76,43,54,61,69|76|0|-4.6|-3
Albert Sambi Lokonga|1999-10-22|27|BEL|CM|103|12000|2027|right|183||26,5,0|73,77,77,82,75,69,80,84|78|0|-1.8|-2
Zakaria El Ouahdi|2001-12-31|24|MAR|RB|103|17000|2027|right|171||44,12,6|85,64,78,83,81,62,68,84|81|0|-3.8|-1
Terem Moffi|1999-05-25|27|NGA|ST|103|8000|2026|left|188||28,5,1|77,77,66,76,37,82,78,69|77|0|-1.4|-2
Immanuel Pherai|2001-04-25|25|SUR|AM|103|2500|2026|right|175||7,0,0|74,69,71,75,46,45,58,73|71|0|-0.6|0
Albert Grønbæk|2001-05-23|25|DEN|AM|103|5000|2029|right|181||13,1,2|78,71,77,75,43,60,67,73|74|0|-1.3|-1
Sander Tangvik|2002-11-29|24|NOR|GK|103|3000|2029|right|193||7,0,0|76,72,75,71,73,72,67,51|75|0|-2.8|-2
Yussuf Poulsen|1994-06-15|32|DEN|ST|103|1000|2026|right|192||16,1,0|69,71,64,71,30,73,75,65|71|0|1.1|1
Warmed Omari|2000-04-23|26|COM|CB|103|4000|2029|right|188||21,0,1|66,35,67,54,75,78,78,74|74|0|-0.9|-1
Bakery Jatta|1998-06-06|28|GAM|RW|103|1000|2028|right|184||16,2,1|75,63,64,67,36,52,58,64|67|0|0.8|1
Otto Stange|2007-02-09|19|GER|ST|103|4000|2027|right|187||12,0,0|73,75,59,68,28,68,71,66|79|0|-9.6|-1
Fábio Vieira|2000-05-30|26|POR|AM|103|18000|2026|left|170||31,7,6|83,78,82,82,49,55,63,79|80|0|-2.1|-2
Nicolai Remberg|2000-06-19|26|GER|DM|103|9000|2027|right|188||34,0,3|68,60,77,74,77,78,90,80|78|0|-1.8|-2
Kofi Amoako|2005-05-06|21|GER|DM|103|400|2027||186|||53,48,59,58,64,67,68,69|67|0|-7.2|2
Jordan Torunarigha|1997-08-07|29|NGA|CB|103|4000|2027|left|191||27,0,0|66,44,59,55,77,77,79,69|74|0|0.3|0
Nicolás Capaldo|1998-09-14|28|ARG|CB|103|8000|2027|right|177||27,1,3|74,42,70,69,83,71,73,78|77|0|-1.8|-2
Patson Daka|1998-10-09|28|ZAM|ST|103|15000|2029|right|183||3,1,0|82,81,73,78,32,73,80,80|79|0|-2.7|-2
Miro Muheim|1998-03-24|28|SUI|LB|103|5000|2026|left|182||33,0,6|76,54,75,70,75,68,71,82|75|0|-0.9|-1
Sebastiaan Bornauw|1999-03-22|27|BEL|CB|103|8000|2028|right|191|12|17,0,0|64,45,69,61,81,79,80,68|77|0|-2.1|-2
Louis Lemke|2009-10-08|17|GER|LB|103|1250|2027|left|0||1,0,0|68,46,60,62,62,56,51,71|76|1|-9|-1
Alexander Røssing-Lelesiit|2007-01-20|19|NOR|LW|103|5000|2029|right|184||14,0,1|79,69,73,71,36,55,57,73|80|0|-9.5|0
Fernando Dickes|2007-10-13|19|GER|GK|103|300|2027|left|193|||63,58,62,55,66,62,59,43|68|0|-8.1|3
Shafiq Nandja|2007-01-15|19|GER|CB|103|500|2029|right|195||2,0,0|52,27,54,50,63,72,62,54|69|0|-8.2|2
Mario Vušković|2001-11-16|25|CRO|CB|103|2250|2027||0|||57,37,64,53,74,75,75,67|71|1|-0.8|-1
Oliver Baumann|1990-06-02|36|GER|GK|104|2500|2027|right|187||36,0,0|86,83,78,77,76,83,80,58|81|0|-0.3|0
Robin Hranáč|2000-01-29|26|CZE|CB|104|10000|2027|right|189||34,1,0|70,45,73,66,80,82,79,74|78|0|-2|-2
Sean Dulic|2005-06-05|21|GER|CB|104|3375|2027||0|||62,39,63,58,73,80,78,67|79|1|-8.2|-2
Ozan Kabak|2000-03-25|26|TUR|CB|104|15000|2029|right|187||27,4,0|69,46,70,62,85,78,82,73|79|0|-2.3|-2
Leon Avdullahu|2004-02-23|22|KOS|DM|104|30000|2030|right|185||35,0,1|68,67,80,81,86,80,91,89|89|0|-6.2|-7
Patrick Wimmer|2001-05-30|25|AUT|RW|104|12000|2030|right|182||29,4,6|83,73,80,79,45,62,70,75|78|0|-1.7|-1
Max Moerstedt|2006-01-15|20|GER|ST|104|7000|2029|right|194||23,4,0|72,78,61,70,32,81,76,73|83|0|-8.2|-2
Adam Hložek|2002-07-25|24|CZE|ST|104|10000|2028|right|188||8,0,0|76,81,68,72,31,80,81,72|79|0|-3.8|-3
Fisnik Asllani|2002-08-08|24|KOS|ST|104|35000|2028|both|191||35,11,10|86,84,76,78,38,86,85,82|84|0|-4.1|-3
Bernardo|1995-05-14|31|BRA|LB|104|4000|2026|left|186||31,0,0|69,56,73,74,80,77,78,85|76|0|0.7|1
Adam Daghim|2005-09-28|21|DEN|RW|104|7500|2027|left|189||31,2,3|81,69,78,75,45,66,74,76|83|0|-6.9|-5
Valentin Gendrey|2000-06-21|26|FRA|RB|104|6000|2027|right|179||8,1,1|77,52,77,79,73,67,70,79|75|0|-1.5|-1
Luis Engelns|2007-03-11|19|GER|DM|104|4000|2028|right|190||2,0,0|55,55,71,66,70,77,79,79|81|0|-9.7|-3
Nathan De Cat|2008-07-19|18|BEL|CM|104|27000|2027|right|192||41,2,4|70,69,85,80,77,80,81,77|90|0|-7.2|-2
Wouter Burger|2001-02-16|25|NED|DM|104|20000|2029|left|191||32,5,9|66,66,82,75,80,86,87,86|81|0|-2.4|-3
Tim Lemperle|2002-02-05|24|GER|ST|104|17000|2030|right|187||31,8,2|75,83,69,79,34,80,85,81|81|0|-3.5|-2
Bambasé Conté|2003-07-07|23|GER|LW|104|700|2026|left|182|||62,66,63,71,33,49,55,63|68|0|-4|2
Albian Hajdari|2003-05-18|23|KOS|CB|104|25000|2030|left|189||32,1,2|75,50,78,66,84,86,84,78|87|0|-5.1|-6
Alexander Prass|2001-05-26|25|AUT|LW|104|9000|2027|left|180||35,3,2|81,74,73,80,41,52,64,78|77|0|-1.2|-1
Andrej Kramarić|1991-06-19|35|CRO|AM|104|2500|2027|right|177||38,15,8|69,81,81,81,44,63,71,69|78|0|1.7|2
Kōki Machida|1997-08-25|29|JPN|CB|104|6000|2028|left|190||2,0,0|67,41,68,59,80,74,81,66|76|0|-1.2|-1
Cajetan Lenz|2006-06-16|20|GER|CM|104|3375|2026||0|||71,62,71,77,70,62,66,75|77|1|-8.8|-1
Vladimír Coufal|1992-08-22|34|CZE|RB|104|2500|2027|right|175||38,1,10|76,58,82,75,80,69,68,81|78|0|-1.5|-2
Lúkas Petersson|2004-02-09|22|ISL|GK|104|600|2026|right|195|||67,68,66,59,71,64,66,49|70|0|-6.3|-2
Luca Philipp|2000-11-28|26|GER|GK|104|750|2027|right|192|||69,65,69,63,70,64,63,49|67|0|0.8|1
Mats Rots|2006-03-11|20|NED|LB|104|12000|2030|left|190||37,5,4|80,59,73,73,81,83,78,78|84|0|-8.1|-3
Marvin Schwäbe|1995-04-25|31|GER|GK|105|3000|2026|right|190||34,0,0|78,76,79,69,77,79,69,52|77|0|0.2|0
Joël Schmied|1998-09-23|28|SUI|CB|105|3000|2028|right|188||18,0,0|64,42,65,58,76,70,80,69|73|0|-1|-1
Borna Sosa|1998-01-21|28|CRO|LB|105|3000|2027|left|187|7|14,0,0|72,53,71,73,72,70,74,76|72|0|-0.6|-1
Timo Hübers|1996-07-20|30|GER|CB|105|1500|2026|right|190||9,0,0|63,37,63,54,73,71,77,64|70|0|1|1
Tom Krauß|2001-06-22|25|GER|DM|105|4500|2028|right|182||27,0,2|61,52,76,70,76,70,76,77|74|0|-0.7|-1
Ellyes Skhiri|1995-05-10|31|TUN|DM|105|5000|2026|right|185||41,1,0|58,60,78,73,80,74,81,79|77|0|0.4|0
Luca Waldschmidt|1996-05-19|30|GER|ST|105|2000|2026|left|181||26,5,4|74,76,70,65,26,65,72,64|72|0|1|1
Ísak Jóhannesson|2003-03-23|23|ISL|CM|105|8000|2029|left|184||33,2,4|67,65,83,77,69,66,78,84|80|0|-4.5|-4
Ragnar Ache|1998-07-28|28|GER|ST|105|9000|2028|right|183||31,8,7|80,80,72,73,31,72,75,75|77|0|-1.4|-1
Said El Mala|2006-08-26|20|GER|LW|105|45000|2029|both|187||36,13,5|86,81,80,86,47,64,71,81|93|0|-5.5|-5
Reigan Heskey|2008-01-19|18|ENG|LW|105|750|2028|right|184||1,0,0|66,61,61,63,30,48,47,63|71|1|-8.7|3
Gideon Mensah|1998-07-18|28|GHA|LB|105|4000|2027|left|178||33,0,1|76,55,69,74,74,68,69,78|73|0|-0.4|0
Imad Rondić|1999-02-16|27|BIH|ST|105|1350|2028|left|190|||67,70,62,66,24,72,71,63|68|1|-0.1|0
Alessio Castro-Montes|1997-05-17|29|BEL|RW|105|2500|2027|right|175||20,1,3|76,67,73,72,34,47,60,70|71|0|0.8|1
Malek El Mala|2005-04-02|21|GER|ST|105|250|2029|right|194|||57,60,54,55,21,70,70,56|66|0|-5.7|3
Ron-Robert Zieler|1989-02-12|37|GER|GK|105|500|2026|right|188||2,0,0|74,74,79,67,64,72,70,54|73|0|-1.3|-1
Martin James|2008-02-14|18|FRA|GK|105|750|2027||186|||66,67,63,58,62,62,59,46|73|1|-9.7|1
Jahmai Simpson-Pusey|2005-11-04|21|ENG|CB|105|9000|2029|right|187||12,0,0|71,38,67,59,82,77,79,71|85|0|-8.3|-6
Paul Okon-Engstler|2005-01-24|21|AUS|DM|105|1200|2027|left|185||3,0,1|56,56,66,66,67,70,79,70|73|0|-8.1|-2
Luka Lochoshvili|1998-05-29|28|GEO|CB|105|2500|2028|left|192||1,0,0|67,36,62,54,74,77,73,70|72|0|-1.2|-1
Thijs Dallinga|2000-08-03|26|NED|ST|105|9000|2027|right|190|65|37,5,5|80,76,71,72,38,85,82,76|77|0|-1.4|-1
Sebastian Sebulonsen|2000-01-27|26|NOR|RB|105|5500|2027|right|187||33,0,0|76,56,71,71,76,77,78,81|75|0|-0.9|-1
Jan Thielmann|2002-05-26|24|GER|RW|105|5000|2027|right|178||27,3,1|80,68,63,83,39,50,58,74|76|0|-2.7|-1
Marius Bülter|1993-03-29|33|GER|LW|105|1800|2026|right|188||34,5,4|72,71,74,82,36,61,70,69|75|0|0.3|0
Gil Neves|2008-02-09|18|POR|CM|105|750|2027||0|||60,58,64,65,58,51,56,67|71|1|-8.6|2
Rav van den Berg|2004-07-07|22|NED|CB|105|7000|2029|right|191||14,0,1|68,43,64,60,80,80,79,68|80|0|-6.8|-3
Fayssal Harchaoui|2006-01-15|20|GER|DM|105|200|2027|right|175|||55,45,62,57,60,50,53,63|65|0|-5.8|3
Linton Maina|1999-06-23|27|GER|LW|105|3000|2028|right|180||26,2,1|79,64,65,77,40,55,65,69|72|0|-0.2|0
Matthias Köbbing|1997-05-28|29|GER|GK|105|100|2026|both|196|||59,58,60,50,63,55,56,40|59|0|4.1|4
David Fürst|2007-04-03|19|GER|RB|105|750|2027|right|185|||65,46,63,63,61,64,61,71|71|1|-8.8|2
Ørjan Nyland|1990-09-10|36|NOR|GK|106|800|2029|right|192||9,0,0|76,78,79,65,71,73,75,51|75|0|-1.4|-1
Abdoul Koné|2005-04-22|21|FRA|CB|106|5000|2028|right|192|||68,39,64,58,77,75,80,67|79|0|-8.2|-1
Maxime Estève|2002-05-26|24|FRA|CB|106|28000|2029|left|193||36,0,0|74,48,69,68,83,93,89,78|86|0|-3.7|-6
Willi Orbán|1992-11-03|34|HUN|CB|106|5000|2026|right|186||37,3,2|65,53,75,72,86,83,84,66|81|0|-0.5|0
Ezechiel Banzuzi|2005-02-16|21|COD|CM|106|16000|2029|right|191||28,2,1|71,70,86,79,70,81,85,82|83|0|-7.2|-1
Antonio Nusa|2005-04-17|21|NOR|LW|106|32000|2028|right|183||38,5,4|82,79,82,86,44,67,70,79|89|0|-5.5|-5
Assan Ouédraogo|2006-05-09|20|GER|CM|106|28000|2028|right|191||20,4,4|69,81,89,76,69,78,86,86|87|0|-7.1|-3
Marc Guiu|2006-01-04|20|ESP|ST|106|12000|2028|right|187||16,3,2|77,79,66,79,32,79,73,72|83|0|-8.1|-3
Brajan Gruda|2004-05-31|22|GER|AM|106|28000|2027|left|178|4|34,6,6|84,78,83,86,52,67,69,81|85|0|-5.4|-4
Johan Bakayoko|2003-04-20|23|BEL|RW|106|20000|2029|left|179||22,3,0|82,81,78,83,47,60,71,81|82|0|-5.3|-1
Nicolas Seiwald|2001-05-04|25|AUT|DM|106|25000|2027|right|179||40,0,2|74,64,81,82,85,74,86,86|82|0|-2.7|-2
Christoph Baumgartner|1999-08-01|27|AUT|AM|106|40000|2027|right|180||37,17,9|87,81,88,85,45,69,75,79|84|0|-3.3|-3
Lukas Klostermann|1996-06-03|30|GER|CB|106|3500|2027|right|189||7,0,1|58,45,67,64,76,80,80,74|74|0|0.3|1
Ridle Baku|1998-04-08|28|GER|RB|106|12000|2026|right|176||35,2,4|82,59,80,79,76,72,71,83|78|0|-1.6|-1
Rocco Reitz|2002-05-29|24|GER|CM|106|20000|2030|right|176||34,0,4|79,71,84,84,77,62,76,90|82|0|-4.2|-1
Neil El Aynaoui|2001-07-02|25|MAR|CM|106|23000|2029|right|185|79|44,2,2|77,75,84,82,75,71,85,87|81|0|-2|-2
David Raum|1998-04-22|28|GER|LB|106|25000|2026|left|181||36,3,9|88,64,79,85,81,74,78,84|82|0|-0.3|0
Castello Lukeba|2002-12-17|24|FRA|CB|106|50000|2028|left|184||29,1,1|82,51,76,71,90,85,82,82|88|0|-4.1|-3
Leopold Zingerle|1994-04-10|32|GER|GK|106|300|2027|right|182|||68,68,69,61,62,65,61,42|67|0|2.7|2
Maarten Vandevoordt|2002-02-26|24|BEL|GK|106|15000|2029|right|192||16,0,0|81,84,81,74,83,81,82,60|85|0|-4|-7
Tidiam Gomis|2006-08-08|20|FRA|LW|106|5000|2028|right|183||21,1,0|79,65,73,75,38,56,64,77|82|0|-8.3|-5
Christopher Nkunku|1997-11-14|29|FRA|ST|106|25000|2029|right|177|75|38,8,3|88,85,76,81,39,71,75,73|82|0|-0.7|-1
Andrija Maksimović|2007-06-05|19|SRB|AM|106|9000|2029|left|182||10,0,0|77,75,75,77,39,59,62,72|82|0|-9|0
Max Finkgräfe|2004-03-27|22|GER|LB|106|5000|2029|left|183||14,1,1|76,56,71,75,74,68,75,80|79|0|-6.3|-4
Benno Kaltefleiter|2008-02-14|18|GER|DM|106|3750|2028|right|189|||54,56,70,64,71,74,73,74|80|1|-10.5|-2
Benjamin Henrichs|1997-02-23|29|GER|RB|106|7000|2027|right|185||17,1,0|79,57,68,71,78,72,79,82|76|0|1.3|1
Rômulo|2002-02-08|24|BRA|ST|106|30000|2029|right|193||32,9,4|82,82,79,80,42,86,88,78|83|0|-3.1|-2
Samba Konaté|2009-02-27|17|FRA|ST|106|1000|2027|right|190||1,0,0|64,62,48,63,25,70,56,57|72|0|-8.4|3
Viggo Gebel|2007-11-22|19|GER|AM|106|350|2027|right|175|||65,59,59,66,29,33,43,55|68|0|-7.3|1
Mark Flekken|1993-06-13|33|NED|GK|107|6000|2027|both|195||34,0,0|84,82,85,72,85,83,75,58|83|0|-3.9|-4
Facundo Medina|1999-05-28|27|ARG|CB|107|18000|2029|left|184||24,0,2|73,48,74,64,84,84,78,78|80|0|-1.4|-1
Miguel Gutiérrez|2001-07-27|25|ESP|LB|107|22000|2029|left|180||36,1,1|83,61,80,79,84,70,75,83|81|0|-1.1|-1
Jarell Quansah|2003-01-29|23|ENG|CB|107|45000|2029|right|190||45,5,0|74,55,80,75,87,86,92,79|92|0|-5.2|-7
Loïc Badé|2000-04-11|26|FRA|CB|107|20000|2029|right|191||34,0,0|71,48,70,67,83,84,88,74|81|0|-2.4|-3
Equi Fernández|2002-07-25|24|ARG|DM|107|20000|2029|left|178||30,0,1|80,63,77,78,86,72,82,84|82|0|-3.9|-2
Jonas Hofmann|1992-07-14|34|GER|AM|107|1500|2026|right|176||28,3,3|66,71,79,81,45,55,63,67|75|0|-0.5|-1
Robert Andrich|1994-09-22|32|GER|DM|107|6000|2027|right|187||46,3,2|60,66,77,74,83,80,87,82|79|0|-1.3|-1
Afonso Moreira|2005-03-19|21|POR|LW|107|20000|2030|right|176||34,6,10|85,76,85,80,41,51,69,77|88|0|-7|-6
Malik Tillman|2002-05-28|24|USA|AM|107|30000|2029|right|187||45,8,2|83,81,86,82,50,68,74,81|84|0|-3.1|-4
Martin Terrier|1997-03-04|29|FRA|LW|107|8000|2028|right|184||24,5,1|80,74,71,79,41,59,66,80|76|0|-0.2|0
Edmond Tapsoba|1999-02-02|27|BFA|CB|107|35000|2030|right|194||48,6,3|71,48,75,71,85,91,92,78|84|0|-1.2|-1
Patrik Schick|1996-01-24|30|CZE|ST|107|18000|2029|left|191||45,22,4|71,87,73,76,36,92,89,78|82|0|0.8|1
Tim Oermann|2003-10-06|23|GER|CB|114|4000|2028|right|189|107|9,1,0|65,41,64,60,76,74,81,69|79|0|-4.8|-5
Lucas Vázquez|1991-07-01|35|ESP|RB|107|1500|2026|right|173||20,1,3|74,54,87,77,76,65,68,72|76|0|-1.3|-2
Kennet Eichhorn|2009-07-27|17|GER|CM|107|4500|2027||0|||66,64,71,74,65,57,59,72|82|1|-10.5|-3
Moussa Diaby|1999-07-07|27|FRA|RW|107|25000|2028|left|170|||88,83,79,80,46,52,58,83|81|0|-2.5|-2
Guéla Doué|2002-10-17|24|CIV|RB|107|20000|2028|right|187||32,3,6|79,67,82,78,81,80,84,85|82|0|-3.7|-4
Victor Boniface|2000-12-23|26|NGA|ST|107|5000|2027|right|190||11,0,2|73,76,65,71,30,79,81,67|75|0|-1.4|-2
Nathan Tella|1999-07-05|27|NGA|RW|107|15000|2030|right|173||22,1,6|84,75,81,80,42,52,64,80|79|0|-2.2|-2
Aleix García|1997-06-28|29|ESP|CM|107|20000|2028|right|173||50,6,11|76,75,85,86,76,65,75,84|81|0|-1.7|-1
Janis Blaswich|1991-05-02|35|GER|GK|107|700|2026|right|193||18,0,0|74,79,72,70,78,69,74,51|74|0|-0.7|0
Eliesse Ben Seghir|2005-02-16|21|MAR|LW|107|20000|2029|right|178||21,0,0|86,73,77,84,45,57,67,82|84|0|-7.3|-1
Ibrahim Maza|2005-11-24|21|ALG|AM|107|45000|2029|right|180||47,5,7|86,80,88,85,55,71,69,83|90|0|-6.1|-5
Christian Kofane|2006-07-26|20|CMR|ST|107|40000|2028|right|189||44,7,9|81,84,79,81,37,86,81,79|90|0|-5.7|-3
Niklas Lomb|1993-07-28|33|GER|GK|107|250|2026|right|186|||70,66,68,66,64,69,62,50|68|0|2.3|2
Montrell Culbreath|2007-08-29|19|GER|RW|107|15000|2030|right|172||16,1,0|81,72,68,85,42,49,56,78|86|0|-8.4|-3
Alexander Schwolow|1992-06-02|34|GER|GK|108|450|2026|right|190||28,0,0|73,70,73,68,70,66,71,44|71|0|0.5|1
Phillipp Mwene|1994-01-29|32|AUT|LB|108|1500|2028|right|170||34,1,5|74,56,75,74,74,51,61,73|72|0|1.1|1
Fabio Gruber|2002-09-03|24|PER|CB|108|3000|2026|right|188||1,0,0|69,39,68,56,75,74,73,71|74|0|-3.3|0
Stefan Posch|1997-05-14|29|AUT|CB|108|6000|2028|right|188||34,1,0|66,42,67,59,77,81,82,67|76|0|-0.2|-1
Eric Martel|2002-04-29|24|GER|DM|108|8000|2028|right|188||33,3,2|64,66,77,74,75,80,85,82|79|0|-3|-2
Kaishū Sano|2000-12-30|25|JPN|DM|108|40000|2027|both|176||40,1,4|77,68,83,85,87,79,85,90|85|0|-5.6|-6
Lee Jae-sung|1992-08-10|34|KOR|AM|108|2000|2028|left|180||34,5,2|69,74,84,77,42,63,62,67|76|0|-1.3|-1
Paul Nebel|2002-10-10|24|GER|AM|108|18000|2026|both|169||34,5,3|83,80,79,85,46,51,55,78|82|0|-3.3|-3
Phillip Tietz|1997-07-09|29|GER|ST|108|4000|2027|right|190||31,6,4|72,75,63,70,29,77,79,72|73|0|0.6|1
Nadiem Amiri|1996-10-27|30|GER|CM|108|17000|2027|right|180||31,15,5|72,79,91,79,72,71,76,82|81|0|-1.4|-1
Ransford-Yeboah Königsdörffer|2001-09-13|25|GHA|ST|108|5000|2028|right|182||36,6,0|78,75,68,76,35,68,75,75|74|0|-0.6|0
Lennard Maloney|1999-10-08|27|USA|DM|108|2500|2027|right|188||24,0,0|59,57,73,66,70,74,80,74|71|0|0|0
Stefan Bell|1991-08-24|35|GER|CB|108|600|2028|right|192||21,3,2|54,43,70,57,73,79,79,55|72|0|-1.1|-1
Benedict Hollerbach|2001-05-17|25|GER|ST|108|8000|2028|both|181||17,1,3|81,75,75,80,31,73,78,69|77|0|-1.9|-2
Anthony Caci|1997-07-01|29|FRA|RB|108|7000|2027|both|184||12,0,1|76,53,79,75,78,73,74,74|76|0|-0.7|-1
Otto Ruoppi|2006-01-31|20|FIN|CM|108|1125|2026||0|||69,57,69,73,62,52,61,66|74|1|-9.6|-1
Danny da Costa|1993-07-13|33|GER|CB|108|1200|2026|right|187||37,2,3|53,44,72,59,79,72,77,63|74|0|0.3|0
Sheraldo Becker|1995-02-09|31|SUR|LW|108|1500|2028|right|180||25,4,5|76,68,73,71,34,49,58,71|71|0|1.7|2
Sōta Kawasaki|2001-07-30|25|JPN|DM|108|2000|2027|both|172||11,0,0|63,58,74,70,70,60,71,71|70|0|0.1|0
Silas|1998-10-06|28|COD|RW|108|2000|2027|right|189||8,1,0|70,72,68,71,37,56,62,71|70|0|-0|0
Robin Zentner|1994-10-28|32|GER|GK|108|2500|2027|right|194||14,0,0|75,77,77,74,85,72,74,56|77|0|-0.4|-1
Silvan Widmer|1993-03-05|33|SUI|RB|108|800|2028|right|183||32,2,1|68,46,70,71,74,66,67,77|71|0|1.4|1
Dominik Kohr|1994-01-31|32|GER|CB|108|2000|2027|right|183||33,2,0|64,40,64,70,80,72,73,65|74|0|0.3|0
Alynho Haïdara|2008-07-26|18|CIV|ST|108|625|2029||0|||65,63,52,61,20,60,58,60|70|1|-8.3|2
Kacper Potulski|2007-10-19|19|POL|CB|108|18000|2027|right|195||15,1,1|69,43,69,63,82,77,85,69|87|0|-8.6|-5
Moritz Nicolas|1997-10-21|29|GER|GK|109|8000|2028|right|193||37,0,0|83,78,75,73,86,76,72,54|79|0|-0.8|-1
Fabio Chiarodia|2005-06-05|21|ITA|CB|109|3000|2027|left|186||16,0,1|69,38,66,62,75,68,76,69|80|0|-8|-4
Isac Lidberg|1998-09-08|28|SWE|ST|109|5000|2026|right|187||3,0,0|78,75,66,71,33,77,74,72|74|0|-1.5|-1
Kevin Diks|1996-10-06|30|IDN|CB|109|5000|2029|right|186||33,5,0|68,50,67,69,78,77,82,74|76|0|0.1|0
Jan Leszczyński|2007-04-12|19|POL|CB|109|600|2029|both|191|||55,35,56,50,65,68,66,55|70|0|-9.1|3
Kō Itakura|1997-01-27|29|JPN|CB|109|8000|2028|right|188||27,1,1|68,45,74,63,79,79,78,73|77|0|-0.5|-1
Kevin Stöger|1993-08-27|33|AUT|AM|109|1800|2026|left|175||32,1,4|74,67,80,79,44,52,61,69|75|0|0.5|0
Enzo Leopold|2000-07-23|26|GER|CM|109|2250|2029||0|||68,65,74,73,64,56,67,77|71|1|-0.7|-1
Franck Honorat|1996-08-11|30|FRA|RW|109|7000|2028|right|180||31,2,9|81,70,77,82,44,58,61,74|77|0|-0.2|0
Florian Neuhaus|1997-03-16|29|GER|CM|109|2500|2026|right|185||18,0,1|61,66,76,72,62,65,75,76|71|0|1|1
Tim Kleindienst|1995-08-31|31|GER|ST|109|8000|2028|both|194||4,0,0|77,79,72,76,33,85,88,74|79|0|-1|-1
Daiki Hashioka|1999-05-17|27|JPN|RB|109|1500|2028|right|184|216|20,0,0|68,49,69,66,71,64,70,73|69|0|0.3|0
Philipp Sander|1998-02-21|28|GER|DM|109|4000|2027|both|186||32,2,0|66,57,70,65,74,73,85,82|73|0|-0.5|0
Jens Castrop|2003-07-29|23|KOR|CM|109|10000|2028|right|178||29,3,1|74,73,79,84,72,61,74,79|79|0|-4.4|-1
Shūto Machino|1999-09-30|27|JPN|ST|109|4000|2028|right|185||34,4,1|77,73,69,73,30,70,76,68|73|0|-0.2|0
Nicolas Kühn|2000-01-01|26|GER|RW|109|10000|2028|left|174|67|25,1,2|89,70,75,78,39,51,59,75|78|0|-1.7|-2
David Herold|2003-02-20|23|GER|CB|109|2250|2027||0|||61,37,63,65,74,73,72,61|73|1|-4.6|0
Tobias Sippel|1988-03-22|38|GER|GK|109|300|2026|right|183|||72,73,71,70,64,72,65,50|71|0|-0.2|0
Yukhym Konoplya|1999-08-26|27|UKR|RB|109|5000|2028|right|180||22,2,3|78,52,72,72,74,66,75,79|74|0|-0.8|-1
Jan Olschowsky|2001-11-18|25|GER|GK|109|450|2026|right|184|||70,65,66,62,60,60,60,51|65|0|1.1|2
Robin Hack|1998-08-27|28|GER|LW|109|7000|2028|right|178||9,3,0|77,75,73,79,42,48,64,75|76|0|-1.5|-2
Lukas Ullrich|2004-03-16|22|GER|LB|109|6000|2028|left|180||25,0,0|82,55,70,74,74,67,70,82|78|0|-6.1|-1
Fritz Fleck|2007-05-30|19|GER|AM|109|1250|2027|left|172|||71,67,64,69,30,46,49,62|73|1|-10.1|0
Joe Scally|2002-12-31|23|USA|RB|109|7000|2026|right|184||37,2,3|80,59,72,74,77,72,83,79|81|0|-4.8|-5
Daniel Batz|1991-01-12|35|GER|GK|109|350|2029|both|191||21,0,0|71,71,72,66,75,71,66,54|71|0|-0.4|0
Mathieu Nguefack|2008-05-14|18|GER|CM|109|1250|2027||0|||63,55,71,65,58,48,54,70|73|1|-9.8|2
Wael Mohya|2008-12-31|17|GER|AM|109|17000|2027|both|179||17,2,1|83,68,76,79,40,60,58,74|86|0|-8.2|0
Hugo Bolin|2003-07-24|23|SWE|LW|109|6000|2029|right|179||26,2,3|80,67,72,81,40,56,61,74|80|0|-4.6|-5
Iaia Manco Danfa|2007-04-06|19|GNB|ST|109|1250|2027||0|||71,67,61,61,28,64,65,64|74|1|-10.2|1
Zento Uno|2003-11-20|23|JPN|DM|109|1000|2027|right|176|||61,57,66,65,70,62,70,67|72|0|-4.1|0
Lion Schweers|1996-04-01|30|GER|CB|109|2250|2029||0|||66,38,65,59,75,76,76,71|73|1|-0.3|0
Manuel Neuer|1986-03-27|40|GER|GK|110|4000|2026|right|193||41,0,0|84,82,86,80,81,83,80,58|83|0|-1.4|-1
Dayot Upamecano|1998-10-27|28|FRA|CB|110|70000|2029|right|186||45,2,3|85,52,74,77,88,90,94,77|87|0|-0.9|-1
Kim Min-jae|1996-11-15|30|KOR|CB|110|20000|2027|right|190||40,1,1|70,46,72,65,85,89,89,74|83|0|-0.7|-1
Jonathan Tah|1996-02-11|30|GER|CB|110|28000|2028|right|195||52,3,2|64,49,73,67,84,94,94,77|84|0|2.4|2
Joshua Kimmich|1995-02-08|31|GER|DM|110|35000|2028|right|177||52,2,15|75,68,97,83,80,79,89,92|86|0|2|2
Serge Gnabry|1995-07-14|31|GER|AM|110|18000|2027|right|176||38,10,11|80,78,90,84,57,64,68,74|83|0|-0.6|-1
Tom Bischof|2005-06-28|21|GER|CM|110|40000|2028|left|176||37,3,3|82,77,86,88,76,71,79,88|89|0|-5.4|-3
Harry Kane|1993-07-28|33|ENG|ST|110|60000|2026|right|188||54,61,7|76,97,92,88,48,91,94,88|91|0|-0.7|-1
Jamal Musiala|2003-02-26|23|GER|AM|110|100000|2029|right|184||27,6,6|85,88,94,87,59,76,70,84|93|0|-1.2|-5
Nathaniel Brown|2003-06-16|23|GER|LB|110|40000|2030|left|176||44,5,7|87,63,85,84,84,75,76,89|88|0|-5.3|-4
Luis Díaz|1997-01-13|29|COL|LW|110|70000|2028|right|179||53,27,23|97,82,84,88,51,63,71,81|87|0|-0.2|0
Michael Olise|2001-12-12|25|FRA|RW|110|150000|2028|left|180||55,22,34|89,88,92,94,47,70,77,91|90|0|-0.3|0
Alphonso Davies|2000-11-02|26|CAN|LB|110|40000|2029|left|183||23,1,5|91,64,83,81,82,74,81,87|84|0|-0.8|-1
Hiroki Itō|1999-05-12|27|JPN|CB|110|18000|2027|left|188||25,1,2|70,49,79,66,84,82,80,73|81|0|-2.8|-3
Sacha Boey|2000-09-13|26|FRA|RB|110|10000|2027|right|178||31,2,1|80,63,77,81,78,68,71,76|77|0|-1.5|-1
Sven Ulreich|1988-08-03|38|GER|GK|110|500|2026|right|192||1,0,0|74,70,77,68,72,73,67,51|73|0|-0.1|0
Konrad Laimer|1997-05-27|29|AUT|RB|110|32000|2026|right|180||50,3,14|91,61,82,84,83,74,77,83|84|0|-0.6|-1
Ismael Saibari|2001-01-28|25|MAR|AM|110|40000|2030|right|185||47,23,9|83,83,83,89,56,71,71,86|84|0|-3.3|-3
Bara Sapoko Ndiaye|2007-12-31|18|SEN|CM|110|4000|2026|right|180||4,0,0|70,63,77,69,64,56,61,70|79|0|-10.2|0
Jonas Urbig|2003-08-08|23|GER|GK|110|18000|2028|both|189||19,0,0|87,81,82,75,78,82,81,59|85|0|-5.4|-6
Lennart Karl|2008-02-22|18|GER|AM|110|60000|2028|left|168||38,9,8|86,79,85,86,53,49,57,77|92|0|-5.1|-2
Josip Stanišić|2000-04-02|26|CRO|RB|110|40000|2028|both|187||46,3,8|85,67,84,81,84,86,86,90|84|0|-3.3|-3
Aleksandar Pavlović|2004-05-03|22|GER|DM|110|90000|2028|both|188||47,4,2|76,74,87,86,88,91,92,92|93|0|-4.6|-4
David Santos Daiber|2007-01-10|19|POR|DM|110|3000|2029|right|185||2,0,0|60,54,72,65,74,72,66,68|79|0|-10|-3
Markus Schubert|1998-06-12|28|GER|GK|111|300|2026|right|184|||66,64,67,60,57,57,54,40|64|0|1.5|1
Ruben Müller|2005-08-24|21|GER|CB|111|360|2027||0|||57,29,51,51,66,61,66,54|69|1|-7|0
Jonah Sticker|2004-05-08|22|GER|CB|111|360|2026||0|||53,33,57,52,66,67,62,54|69|1|-6.6|-1
Nyamekye Awortwie-Grant|2000-08-07|26|GER|CB|111|360|2027||0|||53,35,54,48,67,64,66,54|63|1|1.1|1
Santiago Castañeda|2004-11-13|22|USA|CM|111|360|2029||0|||58,57,67,64,56,51,59,66|68|1|-6.2|1
Tom Baack|1999-03-13|27|GER|CM|111|360|2028||0|||60,54,67,68,56,52,57,60|62|1|1.9|2
Oliver Batista Meier|2001-02-16|25|GER|RW|111|450|2027|right|178|||67,60,63,66,29,41,51,62|64|0|1.2|1
Luka Đurić|2003-06-18|23|BIH|CM|111|800|2026||181||1,0,0|58,63,67,70,63,58,63,70|70|0|-3.9|-1
Rayan Philippe|2000-10-23|26|FRA|RW|111|4000|2028|left|182|103|31,5,0|78,72,65,77,39,53,64,73|73|0|-0.5|0
Sven Michel|1990-07-15|36|GER|LW|111|700|2027|left|177|||68,69,76,82,41,48,59,58|73|0|-2.6|-3
Nahuel Noll|2003-03-17|23|GER|GK|111|500|2028|both|190|104||66,66,68,56,69,62,63,46|70|0|-3.9|-3
Laurin Curda|2001-10-30|25|GER|CB|111|360|2027||0|||53,36,57,51,65,64,67,53|63|1|1.5|1
Marvin Pieringer|1999-10-04|27|GER|ST|111|3000|2026|right|191||28,4,1|78,69,62,69,34,78,82,66|72|0|-0.2|0
Albert Millgramm|2004-11-12|22|GER|ST|111|360|2028||0|||63,65,51,62,20,62,62,56|67|1|-6.2|1
Felix Götze|1998-02-11|28|GER|CM|111|400|2028|right|185|||53,56,67,66,56,55,67,65|63|0|1.7|1
Jano ter Horst|2002-06-19|24|GER|CB|111|360|2028||0|||52,30,58,50,68,61,64,58|65|1|-1.6|0
Mattes Hansen|2004-05-15|22|GER|CM|111|360|2029||0|||60,56,67,63,58,55,62,62|66|1|-6.1|2
Raphael Obermair|1996-04-01|30|PHI|LW|111|800|2026|right|182|||70,63,64,72,35,50,61,65|68|0|0.9|0
Niklas Mohr|2004-07-23|22|GER|CB|111|360|2028||0|||56,26,55,45,66,64,68,54|69|1|-6.7|-1
Tjark Scheller|2002-01-12|24|GER|CB|111|360|2027||0|||56,35,56,51,66,63,66,54|66|1|-1.4|0
Sebastian Klaas|1998-06-30|28|GER|CM|111|360|2027||0|||58,59,66,62,56,58,58,68|62|1|1.7|2
Steffen Tigges|1998-07-31|28|GER|ST|111|1500|2026|left|194|||68,68,60,68,29,76,75,72|69|0|-0.2|0
Laurin Ulrich|2005-01-31|21|GER|AM|111|500|2026|right|180|113||53,57,69,68,36,48,58,62|70|0|-7.8|0
Stefano Marino|2004-03-12|22|GER|ST|111|360|2027||0|||66,63,52,61,24,61,63,61|68|1|-5.9|-1
Marcel Hoffmeier|1999-07-15|27|GER|CB|111|360|2028||0|||53,32,54,51,67,65,63,55|63|1|1.2|1
Deniz Zeitler|2006-12-13|20|GER|LW|111|4000|2026|both|181|104||78,67,71,74,36,55,56,72|78|0|-9.2|-1
Gabriel Vidović|2003-12-01|23|CRO|LW|111|3000|2028|right|180||7,0,1|78,65,68,75,34,55,63,71|75|0|-4.3|0
Loris Karius|1993-06-22|33|GER|GK|112|1000|2028|right|191|||75,78,73,62,74,75,71,46|74|0|-0.3|0
Hasan Kuruçay|1997-08-31|29|TUR|CB|112|800|2026|right|188|||54,35,59,53,72,69,63,63|67|0|1.2|1
Timo Becker|1997-03-25|29|GER|CB|112|1500|2028|right|190|||64,38,60,57,73,71,68,66|69|0|0.7|1
Ron Schallenberg|1998-10-06|28|GER|CM|112|675|2026||0|||63,59,67,69,63,54,58,69|65|1|0.9|1
Hwang Hee-chan|1996-01-26|30|KOR|ST|112|6000|2027|right|177|21|34,3,4|82,78,69,79,35,67,76,76|77|0|-0.4|-1
Robin Gosens|1994-07-05|32|GER|LB|112|4000|2027|left|183|68|29,4,3|77,59,78,79,77,70,75,78|77|0|-0.6|-1
Moussa Sylla|1999-11-25|27|MLI|RW|112|1200|2029|right|181|||71,67,61,71,37,52,59,69|68|0|0.1|0
Edin Džeko|1986-03-17|40|BIH|ST|112|1000|2028|right|192||15,1,1|52,82,73,75,33,82,78,60|74|0|-0.5|0
Bryan Lasme|1998-11-14|28|FRA|ST|112|800|2026|right|194|||62,67,58,60,29,76,72,61|66|0|0.9|1
Satoshi Tanaka|2002-08-13|24|JPN|DM|112|2000|2029|left|175|||64,60,71,69,72,64,67,74|73|0|-2.4|-1
Janik Bachmann|1996-05-06|30|GER|CM|112|675|2027||0|||62,58,70,74,59,55,68,69|67|1|1.3|1
Emil Højlund|2005-01-04|21|DEN|ST|112|300|2027|right|191|||61,62,56,59,19,62,62,58|66|0|-6.1|3
Adrian Gantenbein|2001-04-18|25|SUI|CB|112|675|2027||0|||56,31,61,52,68,70,66,66|66|1|0.4|0
Kenan Karaman|1994-03-05|32|TUR|RW|112|1400|2028|right|189|||70,70,70,77,35,64,70,70|72|0|-0.2|0
Junior Adamu|2001-06-06|25|AUT|ST|112|3000|2028|right|183||24,3,2|74,72,61,75,26,71,73,69|72|0|-0.2|0
Dejan Ljubičić|1997-10-08|29|AUT|DM|112|5000|2027|right|187||7,2,0|62,62,75,67,74,77,81,79|74|0|-0.1|0
Kevin Müller|1991-03-15|35|GER|GK|112|300|2027|right|190|||75,72,69,66,67,67,65,49|71|0|-1.2|-2
Soufiane El-Faouzi|2002-07-13|24|MAR|CM|112|675|2029||0|||58,62,67,70,58,57,63,70|69|1|-1.4|0
Adil Aouchiche|2002-07-15|24|ALG|AM|112|2200|2026|right|181||23,3,1|68,68,70,76,37,55,66,71|72|0|-2|-1
Nikola Katić|1996-10-10|30|BIH|CB|112|1800|2027|right|194||5,0,1|60,37,64,56,74,76,77,63|72|0|-0.2|0
Junior Dina Ebimbe|2000-11-21|26|CMR|RW|112|6000|2026|right|184||30,5,0|81,72,68,78,43,58,67,77|75|0|-1.1|-1
Vitalie Becker|2005-03-03|21|GER|CB|112|675|2029||0|||59,36,56,49,69,68,65,57|71|1|-8.5|0
Maximilian Wöber|1998-02-04|28|AUT|CB|112|3000|2026|left|188||3,0,0|63,40,61,60,78,72,74,66|73|0|-1.6|-2
Mertcan Ayhan|2006-09-08|20|TUR|CB|112|675|2027||0|||57,30,58,50,67,66,67,56|70|1|-8.9|0
Fabian Bredlow|1995-03-02|31|GER|GK|113|700|2026|both|190||4,0,0|75,66,71,64,70,66,67,50|70|0|1.9|2
Ameen Al-Dakhil|2002-03-06|24|BEL|CB|113|3000|2027|right|187||8,0,0|63,38,64,56,78,68,78,64|76|0|-3.1|-2
Ramon Hendriks|2001-07-18|25|NED|CB|113|25000|2027|left|189||49,0,4|68,48,71,72,86,87,87,77|83|0|-3|-3
Josha Vagnoman|2000-12-11|26|GER|RB|113|10000|2027|right|190||40,2,4|73,59,76,76,80,77,80,85|78|0|-1.4|-2
Angelo Stiller|2001-04-04|25|GER|DM|113|45000|2027|left|183||52,2,10|75,69,86,81,85,83,91,90|85|0|-3|-3
Maximilian Mittelstädt|1997-03-18|29|GER|LB|113|18000|2027|left|180||49,7,6|83,64,78,81,82,72,77,82|81|0|-1.4|-2
Tiago Tomás|2002-06-16|24|POR|RW|113|15000|2028|right|180||38,8,4|85,79,75,81,44,56,61,75|83|0|-3.3|-6
Ermedin Demirović|1998-03-25|28|BIH|ST|113|22000|2027|right|185||40,15,5|84,84,74,79,38,74,81,78|81|0|-1.1|-1
Chris Führich|1998-01-09|28|GER|LW|113|12000|2027|right|181||51,8,9|84,70,78,82,46,63,64,77|78|0|-1.7|-1
Bilal El Khannouss|2004-05-10|22|MAR|AM|113|35000|2029|right|180||50,9,7|80,79,86,91,47,66,72,79|90|0|-5.1|-6
Luca Jaquez|2003-06-02|23|SUI|CB|113|10000|2028|right|187||27,1,1|70,44,71,63,81,75,86,75|82|0|-5.1|-3
Atakan Karazor|1996-10-13|30|TUR|DM|113|8000|2027|right|191||44,2,1|67,65,74,74,81,84,87,83|79|0|-0.4|-1
Dženan Pejčinović|2005-02-15|21|GER|ST|113|15000|2028|left|190||32,11,1|74,85,67,73,32,78,81,76|85|0|-6.9|-5
Jamie Leweling|2001-02-26|25|GER|RW|113|40000|2028|both|185||50,11,12|88,78,87,87,47,67,74,81|85|0|-4.5|-5
Leonidas Stergiou|2002-03-03|24|SUI|RB|113|2500|2027|right|181||7,0,0|74,55,70,70,73,61,68,71|74|0|-2.4|0
Grischa Prömel|1995-01-09|31|GER|CM|113|3500|2028|right|184||34,8,2|67,73,77,78,69,67,78,79|75|0|1.3|1
Lorenz Assignon|2000-06-22|26|FRA|RB|113|9000|2028|right|181||37,1,3|81,60,76,75,78,71,72,79|77|0|-1.4|-1
Dan-Axel Zagadou|1999-06-03|27|FRA|CB|113|2000|2026|left|196||5,0,1|60,36,62,58,71,77,77,62|70|0|-0.5|0
Jeff Chabot|1998-02-12|28|GER|CB|113|15000|2027|left|195||40,0,0|70,49,73,63,83,85,85,71|81|0|-3|-4
Deniz Undav|1996-07-19|30|GER|ST|113|22000|2028|both|179||48,28,16|85,87,82,82,38,75,76,76|83|0|-0.1|0
Nikolas Nartey|2000-02-22|26|DEN|CM|113|10000|2027|left|186||37,4,4|69,72,82,77,73,65,75,83|77|0|-1.3|-1
Finn Jeltsch|2006-07-17|20|GER|CB|113|35000|2029|right|188||36,0,1|76,51,72,64,86,84,84,81|90|0|-6.3|-5
Justin Diehl|2004-11-27|22|GER|LW|113|1200|2028|right|174|||73,64,65,70,37,40,52,65|74|0|-6.1|-1
Marius Funk|1996-01-01|30|GER|GK|113|250|2027|right|187|||62,65,68,66,58,64,61,44|64|0|3.3|3
Dennis Seimen|2005-12-01|21|GER|GK|113|7000|2028|left|192|||76,79,79,73,79,76,69,60|83|0|-8.2|-5
Jarzinho Malanga|2006-07-10|20|GER|LW|113|1700|2027|right|179|||73,67,60,72,28,48,54,65|74|0|-9.4|-1
Leo Sauer|2005-12-16|21|SVK|LW|113|7000|2027|right|184||29,4,2|81,68,69,81,42,60,68,73|83|0|-7.2|-6
Stefan Drljača|1999-04-20|27|GER|GK|113|300|2026|right|192|||65,60,66,56,67,59,54,51|63|0|1.9|2
Yanik Spalt|2007-09-03|19|AUT|CM|113|2500|2027|left|184||1,0,0|63,61,72,71,71,61,63,70|79|1|-10.2|-3
Timon Wellenreuther|1995-12-03|31|GER|GK|114|5000|2026|right|188||43,0,0|77,80,83,75,78,83,73,57|79|0|-0.4|0
Kilian Fischer|2000-10-12|26|GER|RB|114|4000|2026|both|182||12,0,1|74,54,75,74,71,72,73,78|73|0|-0.9|-1
Vini Souza|1999-06-17|27|BRA|DM|114|7000|2029|right|187||26,0,0|64,62,77,70,75,79,80,84|76|0|-1.3|-1
Hauke Wahl|1994-04-15|32|GER|CB|114|1500|2028|right|189||33,3,1|55,43,65,58,77,75,82,66|73|0|-0|0
Kento Shiogai|2005-03-26|21|JPN|ST|114|8000|2029|right|180||27,10,0|75,82,64,76,32,65,73,74|83|0|-7.1|-3
Bence Dárdai|2006-01-24|20|HUN|AM|114|5000|2028|right|189||3,0,0|76,70,77,73,42,62,65,73|80|0|-9.2|-2
Fraser Hornby|1999-09-13|27|SCO|ST|114|1200|2026|right|195|||63,69,62,67,24,72,75,65|68|0|0.1|0
Fabian Reese|1997-11-29|29|GER|LW|114|2800|2027|right|187|||77,69,68,73,37,62,64,70|72|0|0.1|0
Pavao Pervan|1987-11-13|39|AUT|GK|114|300|2026|both|194|||73,71,69,66,73,72,67,53|71|0|-0.2|0
Rogério|1998-01-13|28|BRA|LB|114|1000|2026|left|178|||68,50,64,69,69,56,63,69|67|0|0.4|0
Pharell Hensel|2007-06-08|19|GER|CM|114|3000|2028||188||5,0,0|67,60,75,73,66,67,67,68|78|0|-10|0
Alexander Bernhardsson|1998-09-08|28|SWE|RW|114|3000|2026|left|184||5,2,0|73,70,68,76,39,53,67,74|72|0|-0.9|-1
Jonas Adjetey|2003-12-13|23|GHA|CB|114|6000|2029|right|188||14,0,0|66,45,65,67,80,76,79,69|80|0|-5.4|-5
Robert Glatzel|1994-01-08|32|GER|ST|114|1500|2027|both|193||21,4,2|68,75,65,69,28,77,75,64|72|0|0.9|1
Muhammed Damar|2004-04-09|22|GER|AM|114|5000|2028|both|185||16,0,1|73,71,76,76,43,61,66,76|78|0|-6|-2
Joakim Mæhle|1997-05-20|29|DEN|LB|114|7000|2026|right|185||18,1,2|80,55,75,77,74,69,76,80|76|0|-0.6|-1
Mathys Angély|2007-04-21|19|FRA|CB|114|1000|2028|left|190||4,0,0|56,33,54,55,69,73,60,64|73|0|-10|-1
Alessio Besio|2004-03-18|22|SUI|ST|114|1575|2028||0|||71,70,64,69,27,69,69,64|72|1|-6.7|0
Aaron Zehnter|2004-10-31|22|GER|LB|114|5000|2029|left|180||21,2,0|79,58,69,75,76,65,70,76|78|0|-6.2|-1
Saël Kumbedi|2005-03-26|21|FRA|RB|114|12000|2028|right|175||26,0,5|81,60,78,81,79,66,70,76|85|0|-7.3|-6
Maximilian Arnold|1994-05-27|32|GER|CM|114|3000|2027|left|184||27,1,4|61,70,83,77,70,69,71,75|75|0|0.1|1
Jakub Zieliński|2008-02-21|18|POL|GK|114|500|2027|right|194|||59,62,67,58,66,59,57,45|74|0|-8.9|-3
Yannick Gerhardt|1994-03-13|32|GER|CM|114|1800|2027|left|184||20,1,1|62,62,79,74,70,69,76,75|73|0|0.5|1
Mattias Svanberg|1999-01-05|27|SWE|CM|114|8000|2026|right|186||26,6,2|66,70,84,75,70,71,81,78|77|0|-1.6|-2
Cleiton|2003-04-25|23|BRA|CB|114|800|2029|left|194|||51,31,56,56,69,70,73,62|68|0|-4.3|0
Aster Vranckx|2002-10-04|24|BEL|CM|114|5000|2028|right|183||16,0,0|72,67,78,74,69,67,76,79|76|0|-2.9|-2
Elvis Rexhbeçaj|1997-11-01|29|KOS|CM|114|3500|2029|left|182||27,2,0|68,71,73,73,71,61,70,80|73|0|0.7|0
Bruno Katz|2008-05-14|18|FIN|LW|114|875|2026||0|||73,58,59,63,30,43,45,64|72|1|-9.1|4
Trevor Benedict|2007-04-04|19|GER|LW|114|875|2029||182|||73,64,59,63,31,48,48,62|73|1|-9.4|-1
Ben Voll|2000-12-09|26|GER|GK|115|500|2026|both|195||2,0,0|68,64,66,61,68,66,62,50|66|0|0.9|1
Rony Jansson|2004-01-10|22|FIN|RB|115|350|2026|right|183|||64,47,61,64,60,58,66,66|67|0|-6|1
David Nemeth|2001-03-18|25|AUT|CB|115|2500|2027|both|191||1,0,0|62,37,65,54,75,73,77,68|72|0|-1.4|-2
Gísli Þórðarson|2004-09-12|22|ISL|DM|115|700|2028|right|191|197|6,0,0|53,52,66,59,64,69,77,69|71|0|-6|0
Marcus Mathisen|1996-02-27|30|DEN|CB|115|1200|2028|right|185|||65,36,65,59,75,65,68,62|70|0|0.5|0
Youssoupha Niang|2006-03-25|20|GER|RW|115|2000|2026|right|185|105|10,0,0|76,67,66,68,38,57,54,67|77|0|-9|-1
Eric Smith|1997-01-08|29|SWE|CB|115|5000|2026|right|192||30,2,2|65,42,65,61,77,81,79,67|75|0|-0.3|0
Abdoulie Ceesay|2004-01-05|22|GAM|ST|115|1000|2029||185||24,3,1|72,64,62,68,26,67,74,62|71|0|-5.6|1
Branimir Hrgota|1993-01-12|33|SWE|ST|115|1300|2027|left|185|||75,74,68,71,33,74,76,67|73|0|-0.5|0
Arkadiusz Pyrka|2002-09-20|24|POL|RB|115|3500|2027|right|177||35,0,1|76,56,69,77,75,66,66,73|76|0|-2.5|-3
Erik Ahlstrand|2001-10-14|25|SWE|CM|115|400|2029|left|184||15,0,1|60,56,68,60,57,56,63,67|63|0|2.1|2
Tomoya Ando|1999-01-10|27|JPN|CB|115|3000|2027|right|190||16,0,1|61,43,63,55,74,79,80,69|73|0|-1.2|-1
Joel Chima Fujita|2002-02-16|24|JPN|CM|115|10000|2027|right|175||36,1,4|71,69,84,81,74,64,72,80|81|0|-3.6|-3
Scott Banks|2001-09-26|25|SCO|RW|115|300|2028|left|183||3,1,2|68,58,57,64,28,38,52,58|62|0|1.9|2
Taichi Hara|1999-05-05|27|JPN|ST|115|1000|2026|right|191||5,0,0|69,68,56,64,24,70,72,61|67|0|0.4|1
Martijn Kaars|1999-03-05|27|NED|ST|115|3000|2029|right|183||33,5,2|78,70,65,77,33,69,71,70|72|0|-0|0
Mathias Rasmussen|1997-11-25|29|NOR|CM|115|2000|2028|left|180||35,2,1|69,61,76,71,61,61,70,74|70|0|1.6|2
Lars Ritzka|1998-05-07|28|GER|LB|115|1000|2027|left|185||24,0,0|69,46,61,69,67,61,72,72|67|0|1.1|1
Sam Klein|2004-03-15|22|AUS|CM|115|550|2027|right|188|||54,61,72,55,58,65,69,68|68|0|-5.9|2
Louis Oppie|2002-05-17|24|GER|LB|115|2500|2027|left|184||27,2,0|74,53,69,70,70,65,71,78|73|0|-1.9|-1
Connor Metcalfe|1999-11-05|27|AUS|CM|115|1500|2026|left|183||31,1,2|62,61,75,70,63,60,68,71|69|0|0.6|1
Adam Dźwigała|1995-09-25|31|POL|CB|115|800|2026|right|185||19,1,1|58,36,56,53,75,65,74,60|69|0|1.6|1
Ricky-Jade Jones|2002-11-08|24|JAM|ST|115|1200|2026|right|183||10,2,0|71,68,61,68,27,61,75,66|70|0|-1.7|0
Mathias Pereira Lage|1996-11-30|30|POR|LW|115|2500|2027|right|180||32,3,2|75,70,67,78,36,52,65,68|73|0|0.7|0
Simon Spari|2002-06-16|24|AUT|GK|115|350|2026||196|||62,64,66,59,70,64,60,42|67|0|-1.2|-2
Dimitar Mitov|1997-01-22|29|BUL|GK|115|800|2026|right|193||33,0,0|71,69,68,62,68,65,67,45|68|0|2.1|2
Marwin Schmitz|2007-01-07|19|GER|DM|115|200|2027|right|180|||55,43,59,52,60,53,55,60|67|0|-5.8|0
Nick Schmidt|2007-09-12|19|JPN|CM|115|125|2028|right|180|||55,43,59,58,50,45,55,59|66|0|-4.4|1
Frank Feller|2004-01-07|22|GER|GK|116|800|2028|right|183||3,0,0|70,71,69,64,60,67,66,44|71|0|-6.5|0
Marnon Busch|1994-12-08|32|GER|RB|116|1000|2026|right|182||31,1,5|65,51,78,69,72,68,70,72|70|0|1.2|2
Jan Schöppner|1999-06-12|27|GER|CM|116|3000|2027|right|190||33,3,3|62,67,74,76,64,70,77,79|72|0|-0.1|0
Tim Siersleben|2000-03-09|26|GER|CB|116|1800|2027|left|187||17,0,0|60,33,64,63,72,72,73,62|70|0|0|0
Patrick Mainka|1994-11-06|32|GER|CB|116|2500|2028|right|194||36,2,2|57,49,69,57,79,82,81,67|76|0|-1.1|-1
Paul Hennrich|2005-03-06|21|GER|LW|116|1200|2028|left|181|||72,68,62,68,36,46,55,66|75|0|-8|-3
Christian Conteh|1999-08-27|27|GER|RW|116|1500|2028|right|182||10,1,0|72,64,71,70,34,49,59,74|69|0|0.1|0
Budu Zivzivadze|1994-03-10|32|GEO|ST|116|1200|2028|both|189||22,6,0|65,77,58,68,32,76,71,59|71|0|0.7|1
Maximilian Breunig|2000-08-14|26|GER|ST|116|1000|2028|left|195|||65,68,60,60,29,75,76,62|67|0|0.4|0
Julian Niehues|2001-04-17|25|GER|DM|116|1500|2026|right|195||25,3,0|53,59,67,65,70,76,81,69|69|0|0.5|0
Mathias Honsak|1996-12-20|30|AUT|LW|116|1700|2026|left|188||29,3,1|71,64,69,78,36,59,66,69|71|0|0.9|1
Alessandro Vogt|2005-02-03|21|SUI|ST|116|8000|2030|right|188|104||71,79,69,72,33,79,81,68|82|0|-7.8|-2
Jonas Föhrenbach|1996-01-26|30|GER|LB|116|1000|2026|left|184||29,1,1|69,51,64,61,73,66,69,73|68|0|1.8|2
Luca Kerber|2002-03-10|24|GER|CM|116|2000|2026|right|184||20,2,0|60,69,74,71,67,64,69,72|74|0|-2.1|-2
Oualid Mhamdi|2003-05-20|23|MAR|CB|116|540|2027||0|||60,38,61,52,66,67,67,59|68|1|-4.2|-1
Leart Paçarada|1994-10-08|32|KOS|LB|116|800|2026|left|184||1,0,0|68,51,70,69,71,68,61,74|69|0|0.7|1
Marcel Costly|1995-11-20|31|GER|ST|116|540|2028||0|||66,71,58,63,25,64,66,56|67|1|1.9|1
Michael Heule|2001-04-27|25|SUI|LB|116|2500|2027|left|172|||77,49,63,75,72,56,62,75|71|0|-0.5|-1
Adam Kölle|2006-04-28|20|GER|CB|116|1000|2028|right|195||7,1,0|57,33,60,51,65,75,75,57|75|0|-9.9|-3
Mikkel Kaufmann|2001-01-03|25|DEN|ST|116|1500|2027|right|189||17,2,2|67,72,56,67,24,70,69,66|69|0|0.5|0
Sirlord Conteh|1996-07-09|30|GER|RW|116|1200|2026|right|178||16,3,1|72,65,65,74,36,52,54,67|69|0|1.3|1
Thomas Dähne|1994-01-04|32|GER|GK|116|350|2026|both|193|||64,70,68,64,74,68,61,48|68|0|1.4|1
Paul Tschernuth|2002-01-20|24|AUT|GK|116|100|2026|left|186|||61,58,60,54,55,55,54,41|62|0|0.1|0
Yannik Wagner|2007-05-09|19|GER|LW|116|800|2028|left|182||5,0,0|70,58,64,65,35,45,49,64|74|0|-9.1|-1
Timo Horn|1993-05-12|33|GER|GK|117|700|2027|left|192|||73,72,72,68,74,72,68,53|72|0|0.1|0
Sean Klaiber|1994-07-31|32|SUR|RB|117|900|2026|right|184||19,0,3|69,48,73,73,70,67,66,71|70|0|0.8|1
Philipp Strompf|1998-04-23|28|GER|CB|117|450|2027||0|||54,33,58,53,69,60,65,61|64|1|1|1
Karol Mets|1993-05-16|33|EST|CB|117|600|2027|left|191||26,1,0|51,44,70,58,72,73,75,65|70|0|0.8|1
Enis Çokaj|1999-02-23|27|ALB|DM|117|1000|2027|right|182||31,0,1|59,50,70,60,66,67,72,73|67|0|1.1|1
Christian Rasmussen|2003-01-19|23|DEN|RW|117|1500|2028|left|184|||71,64,65,74,34,50,60,69|74|0|-4.4|-2
Jean-Manuel Mbom|2000-02-24|26|GER|CM|117|1200|2028|right|185||25,0,4|64,62,72,63,64,59,71,76|68|0|0.7|1
Berkan Taz|1998-12-19|28|GER|ST|117|450|2026||0|||65,64,55,62,27,62,69,56|63|1|1.5|2
Oliver Olsen|2000-08-13|26|DEN|RB|117|1800|2029|both|190||19,2,0|69,49,66,66,70,75,76,77|70|0|0.3|0
Jarne Steuckers|2002-02-04|24|BEL|RW|117|5000|2027|left|180||39,0,11|76,68,80,77,36,49,60,73|75|0|-2.3|-1
Michael Steinwender|2000-05-04|26|AUT|CB|117|1200|2028|right|190||27,0,1|57,38,57,52,73,72,67,60|68|0|0.8|1
Tino Casali|1995-11-14|31|AUT|GK|117|450|2028||0|||69,69,69,62,65,67,65,46|68|1|1.7|1
Gerrit Holtmann|1995-03-25|31|PHI|LW|117|700|2026|left|185||2,1,0|69,73,67,66,31,49,62,65|68|0|1.4|1
Daniel Hanslik|1996-10-06|30|GER|ST|117|450|2026||0|||64,67,59,65,23,62,66,63|65|1|1.7|2
Kōji Miyoshi|1997-03-26|29|JPN|RW|117|1000|2027|left|167|||78,61,62,68,31,35,45,65|67|0|1.7|1
Mats Pannewig|2004-10-28|22|GER|CM|117|2500|2027||195|||56,62,80,68,63,74,75,75|75|0|-6.5|-1
Charlie Patino|2003-10-17|23|ENG|CM|117|12000|2028|left|182|37||74,72,81,79,72,69,79,86|82|0|-5.5|-5
Mansour Ouro-Tagba|2004-12-17|22|TOG|ST|117|450|2028||0|||68,62,57,66,22,60,67,64|69|1|-6.3|-1
Maximilian Wittek|1995-08-21|31|GER|LB|117|1000|2027|left|173|||73,47,68,72,69,54,66,73|69|0|0.9|1
Philipp Hofmann|1993-03-30|33|GER|ST|117|750|2027|left|195|||64,73,65,69,28,76,74,65|71|0|0.2|0
Julian Krahl|2000-01-22|26|GER|GK|118|600|2026|right|194|||70,64,65,58,72,67,62,45|67|0|0.9|0
Simon Asta|2001-01-25|25|GER|RB|118|1500|2027|right|178|||71,52,70,67,68,57,62,76|69|0|-0|0
Alex Murphy|2004-06-25|22|IRL|LB|118|1500|2027|left|188|16|6,0,0|68,46,68,67,71,66,74,71|72|0|-6.4|1
Maxwell Gyamfi|2000-01-18|26|GER|CB|118|675|2027||0|||54,33,57,57,68,69,69,58|65|1|0.7|1
Kelven Frees|2005-02-03|21|GER|CB|118|500|2026|right|202|104||50,34,52,41,61,79,77,53|71|0|-7.9|0
Fabian Kunze|1998-06-14|28|GER|DM|118|1200|2027|right|191|||57,56,66,66,68,73,74,71|68|0|0.4|0
Marlon Ritter|1994-10-15|32|GER|CM|118|700|2026|right|173|||57,61,75,73,63,54,64,72|69|0|0.6|1
Semih Şahin|1999-12-22|27|GER|CM|118|675|2028||0|||64,54,68,66,63,55,61,72|65|1|0.9|1
Ivan Prtajin|1996-05-14|30|CRO|ST|118|1500|2027|right|189|||73,71,61,65,28,74,76,64|70|0|0.3|1
Ibrahim Kanaté|2006-10-23|20|MLI|LW|118|1000|2026|right|172|169|22,2,0|72,59,62,70,34,41,42,68|72|0|-9|1
Jacob Rasmussen|1997-05-28|29|DEN|CB|118|1800|2027|left|190||10,1,0|59,37,59,54,74,76,71,61|70|0|0.6|1
Naatan Skyttä|2002-05-07|24|FIN|AM|118|5000|2027|left|174||2,1,0|74,74,74,80,43,48,58,71|77|0|-3.4|-1
Erencan Yardımcı|2002-02-04|24|TUR|ST|118|2000|2027|right|188|104||75,70,65,70,27,69,69,64|73|0|-2.5|-2
Mërgim Berisha|1998-05-11|28|GER|ST|118|2500|2026|right|188|||76,68,64,70,28,78,78,64|71|0|-0.7|-1
Mário Sauer|2004-05-15|22|SVK|CM|118|1500|2027|right|180|144|25,1,0|57,62,74,76,61,61,64,70|74|0|-5.7|-1
Mika Haas|2005-08-11|21|GER|CB|118|675|2026||0|||56,31,60,54,68,68,65,60|72|1|-8.5|-2
Paul Joly|2000-06-07|26|FRA|RB|118|1200|2027|right|182|||73,50,65,69,65,64,69,72|68|0|0.2|0
Jan Elvedi|1996-09-30|30|SUI|CB|118|675|2026||0|||58,35,61,57,71,67,68,67|67|1|0.8|1
Leon Robinson|2001-07-11|25|GER|CM|118|675|2027||0|||59,58,71,70,57,55,61,65|65|1|1|1
Dion Hofmeister|2009-07-11|17|GER|CM|118|375|2029||0|||54,51,62,56,57,45,45,63|68|1|-6.5|5
Miloš Luković|2005-11-18|21|SER|ST|118|5000|2029|right|184|143||78,75,67,72,32,73,71,70|80|0|-8|-4
Marcel Schuhen|1993-01-13|33|GER|GK|119|800|2028|right|188|||76,74,70,69,75,69,70,53|73|0|-0.2|0
Florian Kleinhansl|2000-08-11|26|GER|CB|119|405|2027||0|||53,32,57,53,65,65,69,59|63|1|1.2|1
Grayson Dettoni|2005-06-29|21|USA|CB|119|405|2028|right|195|||53,29,57,46,63,66,74,55|67|1|-7.5|0
Marco Richter|1997-11-24|29|GER|AM|119|1500|2027|right|176|||71,66,72,70,36,46,58,66|69|0|1.1|1
Patric Pfeiffer|1999-08-20|27|GHA|CB|119|2000|2027|right|196|||59,38,57,55,72,79,77,66|71|0|-0.8|-1
Noah Weißhaupt|2001-09-20|25|GER|LW|119|5000|2029|right|182|||75,72,71,79,38,58,63,74|74|0|-1.7|-1
Luca Marseiler|1997-02-18|29|GER|ST|119|405|2027||0|||66,66,54,63,27,53,63,60|63|1|2.6|2
Lee Ho-jae|2000-10-14|26|KOR|ST|119|900|2026|right|192|||65,68,57,65,21,73,67,63|67|0|0.4|0
Nicolas Verkooijen|2006-12-05|20|BEL|AM|119|405|2026|right|184||5,0,0|63,60,66,61,37,46,57,57|67|1|-7.5|2
Ibrahim El Kadiri|2002-01-23|24|MAR|LW|119|150|2027|right|168|||69,52,51,61,25,25,39,55|60|0|0.1|1
Meldin Drešković|1998-03-26|28|MNE|CB|119|405|2029||0|||56,29,56,50,66,65,67,61|63|1|1|1
Fabian Nürnberger|1999-07-28|27|BUL|LW|119|2500|2026|left|181||1,0,0|74,70,66,75,38,50,64,71|71|0|-1|-1
Hiroki Akiyama|2000-12-09|26|JPN|DM|119|405|2027|right|176|||58,48,63,62,66,57,62,66|63|1|1.2|1
Kai Klefisch|1999-12-03|27|GER|CM|119|405|2029||0|||59,53,64,66,57,48,66,71|63|1|1.8|1
Raoul Petretta|1997-03-24|29|ITA|LB|119|400|2028|left|176|||67,43,62,65,62,50,57,65|63|0|2.7|2
Fynn Lakenmacher|2000-05-10|26|GER|ST|119|405|2027||0|||64,65,55,62,26,61,60,54|63|1|1.8|1
Aleksandar Vukotić|1995-07-22|31|SRB|CB|119|400|2027|left|201|||44,33,61,48,64,79,77,57|66|0|1.6|1
Merveille Papela|2001-01-18|25|GER|CM|119|1000|2028|right|174|||70,59,69,74,56,48,61,73|67|0|0.6|0
Lars Kehl|2002-04-08|24|GER|ST|119|405|2029||0|||66,64,54,63,22,57,65,59|64|1|-0.8|1
Carlo Sickinger|1997-07-29|29|GER|CM|119|405|2027||0|||61,56,66,66,53,50,61,70|63|1|2.7|2
William Mikelbrencis|2004-02-25|22|FRA|RB|119|3000|2028|right|179||26,0,4|74,55,74,77,71,61,67,73|75|0|-6.1|1
Matthias Bader|1997-06-17|29|GER|RB|119|1800|2027|right|176|||77,50,63,67,72,55,61,75|70|0|0.6|0
Christopher Lannert|1998-06-08|28|GER|CB|119|405|2026||0|||57,32,52,56,66,64,67,55|63|1|1.4|1
Alexander Brunst|1995-07-07|31|GER|GK|119|400|2026|right|195|||73,62,67,60,70,65,67,47|67|0|1.7|2
Milan Smit|2003-02-13|23|NED|ST|119|2000|2029|right|190|25|29,10,2|73,70,61,69,30,71,74,68|73|0|-3.6|1
Lance Duijvestijn|1999-01-15|27|NED|AM|119|800|2029|right|190||30,4,3|65,67,67,67,36,57,58,65|66|0|1.3|2
Yosuke Furukawa|2003-07-16|23|JAP|LW|119|405|2027|right|174|||66,59,59,68,29,36,46,62|65|1|-3.6|2
Yannik Lührs|2003-09-09|23|GER|CB|119|700|2027|right|190|||58,41,58,51,69,66,70,62|70|0|-4.3|-2
Julian Eitschberger|2004-03-05|22|GER|RB|120|350|2026|right|179|||69,44,62,61,60,53,56,67|67|0|-6.2|0
Josip Brekalo|1998-06-23|28|CRO|LW|120|2500|2026|right|175||16,1,0|79,65,70,72,40,49,58,71|71|0|-0.3|0
Kevin Sessa|2000-07-06|26|GER|CM|120|2500|2026|right|175|||72,64,76,72,69,60,66,70|71|0|-0.8|-1
Gustaf Nilsson|1997-05-23|29|SWE|ST|120|1800|2027|right|197|180|9,0,0|68,68,60,66,32,82,79,67|70|0|1.2|1
Konstantin Heide|2006-01-27|20|GER|GK|120|360|2028||0|||64,66,63,57,62,62,61,45|70|1|-8.5|1
Sebastian Grønning|1997-02-03|29|DEN|ST|120|500|2028|right|188|||64,68,52,64,20,60,61,62|64|0|2.2|2
Luca Schuler|1999-03-22|27|GER|ST|120|700|2028|right|190|||64,66,56,65,29,69,69,59|65|0|1|1
Farid Alfa-Ruprecht|2006-03-28|20|GER|RW|120|3000|2029|right|181|107|2,0,1|77,73,65,70,34,51,55,72|78|0|-9.2|-2
Mads Pedersen|1996-09-01|30|DEN|LB|120|800|2026|left|178||7,0,0|73,47,67,69,65,62,63,72|68|0|1|1
Jón Dagur Þorsteinsson|1998-11-26|28|ISL|LW|120|800|2026|right|177||5,1,0|70,63,67,67,33,43,54,62|66|0|0.8|1
Paul Seguin|1995-03-29|31|GER|CM|120|1800|2026|right|185|||64,69,77,72,65,64,72,77|72|0|0|0
Márton Dárdai|2002-02-12|24|HUN|CB|120|2500|2027|left|188||4,0,2|59,42,62,60,76,71,78,67|73|0|-3.2|0
Soufian Gouram|2006-05-01|20|GER|CM|120|360|2028||0|||58,58,64,64,56,53,57,61|67|1|-6.9|2
Marius Gersbeck|1995-06-20|31|GER|GK|120|500|2026|left|187|||68,69,70,63,66,68,65,46|68|0|1.7|2
Pascal Klemens|2005-02-23|21|GER|CB|120|300|2028||186|||51,33,56,50,64,60,68,64|68|0|-6.7|1
Deyovaisio Zeefuik|1998-03-11|28|SUR|RB|120|1200|2028|right|177|||72,51,65,68,67,57,60,73|68|0|0.4|0
Linus Gechter|2004-02-27|22|GER|CB|120|1800|2028|right|190|||62,37,63,55,75,71,70,63|73|0|-7.1|-1
Selim Telib|2006-03-14|20|EGY|CM|120|360|2026||0|||60,57,66,61,53,46,55,68|70|1|-7.3|-1
Timon Weiner|1999-01-18|27|GER|GK|121|500|2026|both|191|||68,61,70,61,66,64,66,46|66|0|0.9|1
Frederik Roslyng|2005-01-10|21|DEN|CB|121|450|2029||0|||55,38,54,48,65,69,65,59|68|1|-7.5|0
Niko Takahashi|2005-08-17|21|JPN|LB|121|450|2026|left|173|||69,46,60,61,64,54,55,65|70|1|-7.5|-1
Sebastian Schonlau|1994-08-05|32|GER|CB|121|500|2028|both|188|||52,38,63,54,72,71,69,63|68|0|0.3|0
Noah Madsen|2001-09-17|25|DEN|CB|121|450|2027||0|||61,38,55,52,65,66,70,61|64|1|0.8|1
Steven Skrzybski|1992-11-18|34|GER|ST|121|1300|2026|right|174|||75,80,68,76,33,61,69,59|74|0|-2.3|-2
Guillermo Balzi|2001-07-23|25|ARG|AM|121|1000|2026|left|175||28,6,6|70,67,72,65,37,42,55,63|67|0|1.1|1
Giorgi Kvilitaia|1993-10-01|33|GEO|ST|121|900|2026|right|193||14,5,0|60,77,64,69,31,76,75,58|71|0|0.4|1
Jonas Therkelsen|2003-05-05|23|NOR|CM|121|450|2027||0|||55,51,69,65,53,51,65,73|66|1|-3.5|1
Gyan de Regt|2003-08-18|23|NED|LW|121|900|2026||176||35,3,8|73,60,71,66,32,44,52,68|70|0|-3.2|0
Ivan Nekić|2000-12-24|26|CRO|CB|121|700|2028|right|185|||57,32,54,53,72,65,65,61|66|0|0.4|0
Kasper Davidsen|2005-01-25|21|DEN|DM|121|2500|2028|right|193|||61,57,75,67,66,79,78,75|78|0|-8|-2
Andu Kelati|2002-08-13|24|GER|LW|121|450|2027|right|181|||70,58,57,67,29,49,49,63|65|1|-1.2|2
Faride Alidou|2001-07-18|25|GER|LW|121|1000|2028|right|186|||72,64,66,68,32,49,57,62|67|0|0.4|0
Phil Harres|2002-03-25|24|GER|ST|121|450|2027|right|193|||61,65,53,59,22,71,70,58|67|1|-1.3|-2
Adrián Kaprálik|2002-06-10|24|SVK|ST|121|450|2028||0|||68,64,53,57,18,65,70,62|64|1|-1.2|4
Lasse Rosenboom|2002-01-19|24|GER|RB|121|1200|2028|right|190|||67,47,68,70,67,68,71,71|69|0|-2|1
Taisei Abe|2004-06-07|22|JPN|DM|121|2500|2026|left|175|||62,59,72,67,76,61,70,72|78|0|-6.7|-4
David Zec|2000-01-05|26|SVN|CB|121|2500|2028|right|190||4,0,0|60,37,60,61,75,76,73,65|71|0|-0.9|0
Jonas Meffert|1994-09-04|32|GER|DM|121|1500|2027|right|186||8,0,0|56,56,74,64,75,72,81,72|72|0|-0.3|0
Marcel Engelhardt|1993-04-05|33|GER|GK|121|175|2027|right|191|||67,65,68,59,67,64,65,45|66|0|1.7|2
Hiroki Sekine|2002-08-11|24|JPN|RB|121|1200|2028|right|187|149||67,49,66,69,69,69,67,72|69|0|-2.2|2
Leon Parduzi|2006-12-10|20|KOS|CB|121|450|2028||0|||57,33,58,51,66,63,62,58|68|1|-8.2|2
John Tolkin|2002-07-31|24|USA|LB|121|2500|2027|left|170||4,1,0|76,49,69,67,74,48,65,77|73|0|-2.8|-2
Florian Hellstern|2007-10-18|19|GER|GK|122|4000|2026|right|188|113||73,75,72,70,73,72,68,52|81|0|-9.8|-2
Lukas Reich|2006-10-24|20|GER|CB|122|360|2027||0|||53,27,54,51,65,65,61,58|70|1|-7.6|-1
Elias Benkara|2007-04-29|19|ALG|CB|122|50|2028|right|193|99||44,28,42,45,54,54,54,47|58|0|-2.7|6
Maxim Dal|2006-01-26|20|GER|CB|122|150|2026|left|188|||55,27,52,47,61,55,61,50|66|0|-5.5|0
Sacha Bansé|2001-03-16|25|BFA|DM|122|400|2026|right|180|||52,50,66,64,63,61,59,68|63|0|1.4|1
Dennis Srbeny|1994-05-05|32|GER|ST|122|800|2027|right|190|||66,71,65,67,27,76,70,61|69|0|0.3|1
Shinta Appelkamp|2000-11-01|26|GER|AM|122|3000|2028|right|175|||71,67,76,74,41,51,64,70|72|0|-0.8|-1
Jordan Pefok|1996-04-26|30|USA|ST|122|1500|2026|right|191||23,1,0|72,70,59,71,26,73,74,66|70|0|0.8|1
Ole Pohlmann|2001-04-05|25|GER|AM|122|1500|2028|right|183||31,1,1|70,64,71,73,36,55,61,65|69|0|0.6|1
Aaron Keller|2004-05-15|22|SUI|CM|122|360|2028||0|||56,55,65,67,57,45,60,68|65|1|-6.1|3
Paul Will|1999-03-01|27|GER|DM|122|500|2027|left|185|||54,52,66,63,64,68,67,62|64|0|1.3|1
Omar Megeed|2005-08-19|21|EGY|AM|122|150|2029|right|193|||54,53,59,62,33,51,57,55|64|0|-4.2|1
Loris Giandomenico|2005-09-28|21|SUI|LB|122|360|2027||178|||63,42,56,60,64,53,56,71|68|1|-6.7|0
Mika Wallentowitz|2007-12-28|18|GER|CM|122|200|2029||0|112||55,49,59,57,54,42,45,64|68|1|-5.6|0
Jannis Heuer|1999-07-29|27|GER|CB|122|360|2027||0|||60,33,53,49,64,67,66,57|63|1|1.4|1
Jannik Dehm|1996-05-02|30|GER|CB|122|360|2028||0|||58,31,54,54,66,68,69,62|64|1|1.3|2
Doni Arifi|2002-04-11|24|FIN|CM|122|360|2028||0|||60,54,67,63,52,52,62,70|64|1|-0.8|2
Krisztián Keresztes|2000-01-04|26|HUN|CB|122|350|2026|left|195||37,3,1|56,31,55,51,62,72,71,54|63|0|1.8|2
Felix Klaus|1992-09-13|34|GER|RW|122|800|2026|right|179|||72,74,71,74,42,57,63,65|72|0|-1.8|-2
Hendry Blank|2004-08-21|22|GER|CB|122|2500|2027|left|189|209||61,41,66,57,74,70,81,65|75|0|-7|0
Faton Ademi|2006-05-19|20|KOS|CM|122|360|2028||0|||64,57,62,63,56,48,59,69|69|1|-7.4|0
Jan Reichert|2001-06-28|25|GER|GK|123|270|2027||0|||64,62,64,54,66,62,61,41|63|1|1.9|2
Alexis Kalogeropoulos|2004-07-26|22|GRE|CB|123|1500|2029|both|187||12,1,0|59,40,59,54,74,73,69,66|74|0|-6.7|-3
Styopa Mkrtchyan|2003-02-17|23|ARM|CB|123|600|2027|left|192|||59,33,52,54,65,70,77,58|67|0|-4.3|0
Adam Markhiev|2002-03-17|24|FIN|DM|123|270|2029|right|183||3,0,0|54,50,61,55,63,64,66,60|62|1|-0.6|2
Rayan Ghrieb|1999-04-21|27|FRA|ST|123|270|2026||0|||60,63,54,61,22,60,58,59|61|1|2.3|2
Javi Fernández|2006-11-28|20|ESP|CM|123|270|2026|both|186|110||59,55,62,61,52,56,62,65|68|1|-6.3|1
Sigurd Haugen|1997-07-17|29|NOR|ST|123|500|2026|right|187|||67,65,60,60,24,60,66,63|64|0|2.5|2
Julian Justvan|1998-04-02|28|GER|AM|123|2200|2026|left|177|||66,70,73,72,44,52,58,71|70|0|-0.4|0
William Bøving|2003-03-01|23|DEN|ST|123|3500|2028|both|176|108|12,0,1|76,76,64,73,34,65,67,70|74|0|-4.4|1
Robin Lisewski|2006-02-13|20|POL|GK|123|150|2026|right|195|||62,58,59,51,60,60,56,41|68|0|-6.2|-2
Mikayil Faye|2004-07-14|22|SEN|CB|123|4500|2027|left|183|142|9,0,0|68,42,63,61,79,71,78,72|80|0|-6.8|-3
Marko Soldić|2010-01-06|16|GER|CM|123|150|2026||0|||52,43,54,58,47,42,40,57|66|1|-4.2|5
Piet Scobel|2005-04-22|21|GER|ST|123|270|2028||0|||59,64,56,57,24,61,58,59|68|1|-6.1|-1
Fynn Otto|2002-03-08|24|GER|CB|123|100|2028|both|192|||44,25,43,47,59,62,63,55|60|0|0|2
Giannis Masouras|1996-08-24|30|GRE|RB|123|350|2027|right|181|||64,48,60,65,65,60,61,67|64|0|2|2
Finn Ole Becker|2000-06-08|26|GER|CM|123|1500|2028|left|177|||66,61,70,71,67,51,64,77|69|0|-0.1|0
Mohamed Alì Zoma|2003-12-16|23|ITA|ST|123|270|2026||0|||62,62,56,60,21,60,63,54|64|1|-3.3|0
Christian Mathenia|1992-03-31|34|GER|GK|123|600|2028|right|189|||75,69,75,76,69,69,72,47|73|0|-1.7|-2
Kristian Mandić|2007-10-02|19|CRO|CB|123|150|2028||0|||52,26,45,48,58,61,59,51|66|1|-5.2|2
Adriano Grimaldi|1991-04-05|35|GER|ST|123|150|2028||0|||55,71,64,62,31,65,70,55|65|1|-0.4|0
Eric Porstner|2007-05-09|19|GER|CB|123|150|2027||0|||52,23,53,42,61,57,53,52|64|1|-5.6|3
Khalid Abu El Haija|2005-11-13|21|PLE|CB|123|270|2029||0|||54,28,52,46,63,66,63,54|65|1|-6.3|4
Winners Osawe|2006-11-29|20|GER|CM|123|270|2028||0|||60,51,63,64,54,50,55,63|68|1|-6.4|2
Ron-Thorben Hoffmann|1999-04-04|27|GER|GK|124|700|2029|right|192|||66,64,69,66,75,64,63,50|67|0|0.7|1
Noah Katterbach|2001-04-13|25|GER|LB|124|600|2026|left|180|103||71,45,63,63,63,59,59,71|65|0|0.8|1
Andi Hoti|2003-03-02|23|KVX|CB|124|750|2027|right|191||1,0,0|58,35,54,54,69,70,70,60|69|0|-4.4|-1
Frederik Jäkel|2001-03-07|25|GER|CB|124|900|2028|right|194|||54,36,54,52,68,75,75,62|67|0|0.2|0
Florian Flick|2000-05-01|26|GER|DM|124|1500|2029|both|190|||58,60,71,61,66,77,78,72|69|0|0.1|0
Yann Sturm|2005-03-21|21|GER|LW|124|450|2029|right|182|||67,61,63,62,29,46,51,65|68|0|-7.3|0
Mehmet Aydın|2002-02-09|24|TUR|RB|124|1500|2029|right|180|||70,55,67,68,68,61,65,79|71|0|-2.3|-2
Maximilian Entrup|1997-07-25|29|AUT|ST|124|500|2027||186|||66,65,52,62,28,65,67,59|64|0|2.3|2
Samuele Di Benedetto|2005-07-16|21|GER|DM|124|450|2028|left|175|||57,56,62,60,65,56,60,70|69|0|-7.4|2
Jovan Mijatović|2005-07-11|21|SRB|ST|124|2200|2029|left|179|200|14,0,1|73,71,62,75,34,64,65,67|77|0|-7.5|-4
Aaron Opoku|1999-03-28|27|GER|LW|124|225|2027|right|186||19,0,2|60,53,59,67,28,49,49,63|60|1|2.6|3
Arlet Junior Zé|2006-03-22|20|SUI|LW|124|1500|2028|right|178||3,0,0|74,67,63,68,36,48,54,69|74|0|-9.5|1
Lino Tempelmann|1999-02-02|27|GER|CM|124|2000|2028|right|174|||70,64,72,76,64,56,62,75|70|0|-0.5|0
Kevin Ehlers|2001-01-23|25|GER|CB|124|225|2028||0|||55,29,56,50,61,63,65,59|60|1|2|2
Isidoros Koutsidis|2004-12-23|22|GRE|CB|124|300|2028|both|195|||52,29,51,48,63,67,70,55|64|0|-6|1
Sidi Sané|2003-04-21|23|GER|RW|124|200|2029|right|187|||62,58,57,62,28,45,55,56|64|0|-3.2|1
Sanoussy Ba|2004-01-05|22|GER|LB|124|500|2029|both|184|||69,45,64,62,61,60,64,69|69|0|-6.3|1
Jan Urbich|2004-06-23|22|GER|ST|124|225|2026|right|188|109|3,0,0|56,63,54,58,22,63,64,54|64|1|-5|3
Lukas Frenkert|2000-07-19|26|GER|CB|124|225|2027||0|||51,29,49,48,65,59,66,53|60|1|2|2
Robin Heußer|1998-05-23|28|GER|CM|124|225|2026||0|||56,49,64,65,53,52,57,64|60|1|2.5|2
Benjamin Uphoff|1993-08-08|33|GER|GK|124|300|2026|right|192|||69,71,68,64,68,66,61,44|68|0|0.9|1
Sidney Raebiger|2005-04-17|21|GER|CM|124|300|2026|right|176|||58,54,64,61,58,45,51,71|66|0|-6.4|1
Damjan Kovacevic|2004-08-28|22|AUT|RB|124|400|2028|right|178|||66,42,60,68,62,52,55,66|67|0|-6|2
Pascal Loretz|2003-06-01|23|SUI|GK|125|2000|2029|right|191|||74,74,71,62,74,72,65,51|77|0|-4.7|-4
Boris Tomiak|1998-09-11|28|GER|CB|125|540|2026||0|||58,33,56,54,66,66,72,59|65|1|0.8|0
Jean Hugonet|1999-11-24|27|FRA|CB|125|540|2028||0|||55,33,57,48,69,66,65,58|65|1|0.8|0
Virgil Ghiță|1998-06-04|28|ROU|CB|125|2000|2027|right|186||1,0,0|62,36,61,58,73,72,76,66|70|0|-0.7|0
Mustapha Bundu|1997-02-28|29|SLE|RW|125|1000|2028|right|189|||69,63,65,70,35,57,62,65|67|0|1.6|1
Waniss Taïbi|2002-03-07|24|FRA|AM|125|500|2028|both|184|||58,62,68,65,34,57,56,62|66|0|-1.3|2
Benjamin Källman|1998-06-17|28|FIN|ST|125|900|2027|right|182||1,0,0|72,67,59,68,26,61,64,62|66|0|0.6|1
Marcel Hartel|1996-01-19|30|GER|CM|125|4000|2027|both|177|||71,65,78,80,72,62,68,76|75|0|-0.8|-1
Benedikt Pichler|1997-07-20|29|AUT|ST|125|1500|2026|right|189|||69,68,61,65,29,74,79,67|69|0|1.1|1
Franz Roggow|2002-07-14|24|GER|CM|125|540|2027||0|||63,55,65,67,61,51,58,73|66|1|-1.1|1
Husseyn Chakroun|2004-11-10|22|LBN|LW|125|540|2026|right|174||1,0,0|70,66,61,63,31,39,49,62|69|1|-6.1|-1
Karl Steinmann|2005-12-13|21|GER|RB|125|540|2029|right|186|102||62,49,57,63,67,65,62,69|69|1|-7.7|1
Bastian Allgeier|2002-02-18|24|GER|CB|125|540|2028||0|||55,38,58,53,65,67,73,57|68|1|-1.4|-1
Ime Okon|2004-02-20|22|RSA|CB|125|540|2028|right|187||4,0,0|59,34,59,52,68,63,68,61|68|1|-6.6|0
Mwisho Mhango|2007-09-15|19|MWI|CM|125|300|2026||0|||58,52,63,62,53,46,53,63|67|1|-6.5|2
Stefán Teitur Þórðarson|1998-10-16|28|ISL|CM|125|1200|2028|right|189||2,0,0|60,60,74,62,62,68,70,75|68|0|0.4|0
Lars Gindorf|2001-08-13|25|GER|CM|125|540|2027||0|||62,55,69,62,61,53,62,70|64|1|1.1|1
Hayate Matsuda|2003-10-02|23|JPN|CB|125|540|2026||0|||57,32,57,51,68,66,65,57|68|1|-3.9|1
Kolja Oudenne|2001-11-11|25|SWE|CM|125|540|2027||0|||56,60,67,70,57,55,57,70|64|1|1.1|1
Leo Weinkauf|1996-07-07|30|GER|GK|125|250|2027|right|196|||68,62,61,61,71,63,62,41|64|0|1.8|2
Maurice Neubauer|1996-04-29|30|GER|CB|125|540|2029||0|||54,32,60,51,70,65,70,62|66|1|1.2|1
Emir Sahiti|1998-11-29|28|KOS|RW|125|1700|2026|right|184||4,0,0|75,64,64,73,37,52,60,71|69|0|-0.2|0
Tim Schreiber|2002-04-24|24|GER|GK|126|450|2029|right|191|||69,65,67,55,59,65,61,45|69|0|-1.1|-4
Kenneth Schmidt|2002-06-03|24|GER|LB|126|800|2027|left|189|||68,51,68,63,64,66,73,68|67|0|-1.7|3
Nicolai Rapp|1996-12-13|30|GER|DM|126|700|2026|right|186|||55,54,67,64,65,70,77,72|67|0|1|1
Kennedy Okpala|2004-12-17|22|GER|ST|126|315|2029||0|111||65,64,52,56,21,65,60,58|68|1|-5.9|-2
Luca Herrmann|1999-02-20|27|GER|CM|126|315|2028||0|||56,54,64,66,57,55,62,66|62|1|1.8|2
Vincent Vermeij|1994-08-09|32|NED|ST|126|700|2026|right|196|||63,69,64,68,26,79,75,59|69|0|0.4|0
Jakob Lemmer|2000-04-26|26|GER|CM|126|315|2027||0|||57,55,64,64,57,47,55,70|62|1|2|2
Brooklyn Ezeh|2001-06-23|25|GER|LB|126|800|2027|left|188|||61,47,63,64,68,69,70,74|66|0|0.9|1
Nils Fröling|2000-04-20|26|SWE|ST|126|315|2028||0|||61,66,53,59,19,58,62,61|62|1|1.7|2
Ahmet Muhamedbegović|1998-10-30|28|AUT|CB|126|315|2027||0|||59,32,56,50,64,61,66,58|62|1|1.7|2
Robert Wagner|2003-07-14|23|GER|CM|126|1400|2027|right|181|||63,66,72,69,62,57,67,73|73|0|-4.2|-2
Alexander Rossipal|1996-06-06|30|GER|LB|126|450|2027|left|184|||68,51,62,65,63,60,61,73|65|0|1.6|1
Ben Bobzien|2003-04-29|23|GER|RW|126|400|2026|right|174|||68,57,59,67,31,41,45,61|68|0|-3.5|-1
Tobias Raschl|2000-02-21|26|GER|CM|126|1500|2027|right|177|||69,61,73,72,64,52,69,69|69|0|-0.2|0
Lennart Grill|1999-01-25|27|GER|GK|126|1000|2027|right|192|||70,70,71,64,68,64,68,48|69|0|0.1|0
Lars Bünning|1998-02-27|28|GER|CB|126|315|2026||0|||48,37,54,56,65,67,66,53|62|1|1.2|2
Patrice Čović|2007-06-25|19|CRO|AM|126|4000|2028|right|182|98|16,1,0|78,69,69,75,38,59,57,69|79|0|-9.3|-1
Niklas Hauptmann|1996-06-27|30|GER|CM|126|400|2028|left|176|||61,58,69,69,57,50,56,67|64|0|1.7|2
Lukas Boeder|1997-04-18|29|GER|RB|126|225|2028|right|185|||61,41,59,57,62,56,59,66|60|0|3.1|4
Jonas Sterner|2002-05-13|24|GER|CB|126|315|2027||0|||59,34,59,52,64,64,62,60|64|1|-1.3|1
Christoph Daferner|1998-01-12|28|GER|ST|126|800|2027|right|189|||71,67,57,63,25,65,66,63|66|0|0.7|1
Till Neininger|2007-04-03|19|GER|CB|126|175|2027|right|188|114||47,28,53,45,61,59,56,50|65|1|-5.7|4
Daniel Mesenhöler|1995-07-24|31|GER|GK|126|150|2027|right|188|||64,67,64,60,56,61,59,49|63|0|2.5|3
Thomas Keller|1999-08-05|27|GER|CB|126|600|2027|right|188||4,0,0|57,38,58,56,68,63,71,64|65|0|0.7|1
Simon Straudi|1999-01-27|27|ITA|RB|126|350|2028|right|176|||69,48,56,64,64,53,55,60|62|0|1.7|2
Dominik Reimann|1997-06-18|29|GER|GK|127|700|2028|right|186|||67,64,73,63,63,67,64,46|67|0|2|2
Anselmo García MacNulty|2003-02-19|23|IRL|CB|127|1500|2027|left|190||34,2,0|61,39,56,56,73,73,74,68|73|0|-4.2|-2
Eldin Džogović|2003-06-08|23|LUX|RB|127|300|2027|right|183|||65,45,61,59,61,60,61,64|66|0|-3.4|0
Tobias Müller|1994-07-08|32|GER|CB|127|315|2029||0|||49,31,60,54,69,65,72,62|66|1|1.1|1
Paul Jaeckel|1998-07-22|28|GER|CB|127|1000|2028|right|186|||63,37,59,58,69,69,72,65|67|0|-0|0
Herbert Bockhorn|1995-01-31|31|UGA|RB|127|700|2027|right|176|||69,52,64,69,71,53,61,70|68|0|1.2|1
Emmanuel Iyoha|1997-10-11|29|GER|ST|127|1000|2027|right|191|||67,68,58,64,25,71,72,60|67|0|1.5|1
Roko Šimić|2003-09-10|23|CRO|ST|127|315|2027|right|190|||65,61,56,57,21,66,68,61|66|1|-3.5|1
Moritz-Broni Kwarteng|1998-04-28|28|GER|AM|127|750|2026|both|175|||70,63,68,68,33,47,52,59|66|0|0.8|0
Felipe Chávez|2007-04-10|19|PER|CM|127|4000|2026|both|177|110|9,0,0|72,64,77,74,63,58,59,75|78|0|-9.8|2
Alexander Nollenberger|1997-06-04|29|GER|ST|127|315|2027||0|||63,64,53,62,24,57,62,59|62|1|2.9|3
Lubambo Musonda|1995-03-01|31|ZAM|LB|127|500|2027|both|171|||69,48,73,72,63,52,54,70|67|0|1.2|1
Falko Michel|2001-01-14|25|GER|LW|127|350|2027|right|186|||69,59,54,64,28,49,62,64|62|0|1.7|2
Mateusz Żukowski|2001-11-23|25|POL|ST|127|500|2028|right|185||1,0,0|63,67,50,63,25,66,60,64|64|0|1.3|1
Barış Atik|1995-01-09|31|TUR|LW|127|1000|2028|right|169|||73,67,70,72,33,38,48,68|70|0|0.5|0
Torben Müsel|1999-07-25|27|GER|AM|127|225|2027|right|185|||53,59,62,64,31,51,59,57|60|0|2.1|2
Yoon Do-young|2006-10-28|20|KOR|RW|127|315|2026|left|173|4|7,1,0|65,60,59,62,30,34,39,59|67|1|-6.9|2
Pierre Nadjombe|2003-05-10|23|TGO|CB|127|315|2028||0|||54,32,53,45,65,65,66,61|67|1|-3.9|0
Richmond Tachie|1999-04-21|27|GER|CM|127|315|2028||0|||57,54,66,67,54,52,58,64|62|1|1.8|2
Tarek Chahed|1996-06-23|30|GER|CB|127|315|2027||0|||52,34,59,51,67,65,66,58|64|1|1.5|1
Luka Hyryläinen|2004-08-25|22|FIN|CM|127|315|2026||0|||58,49,69,64,56,49,62,60|65|1|-5.8|2
Anthony Lopes|1990-10-01|36|POR|GK|128|900|2027|left|184||31,0,0|79,76,79,70,69,76,67,58|76|0|-2|-2
Carlens Arcus|1996-06-28|30|HAI|RB|128|1800|2026|right|180||29,0,3|72,55,70,74,72,64,63,73|71|0|1.3|1
Ousmane Camara|2003-03-06|23|MLI|CB|128|8000|2028|right|197||36,1,0|58,42,69,60,78,84,91,71|81|0|-5.3|-3
Louis Mouton|2002-06-03|24|FRA|AM|128|4000|2027|right|180||32,2,1|73,68,75,78,41,53,64,72|74|0|-2.1|1
Usman Simbakoli|2001-12-12|25|CTA|ST|128|250|2027||184|||63,59,49,64,26,64,62,56|60|0|2.4|3
Branco van den Boomen|1995-07-21|31|NED|CM|128|2500|2027|right|188||16,0,1|60,62,82,72,68,69,80,77|74|0|0.3|0
Prosper Peter|2007-08-09|19|FRA|ST|128|15000|2027|right|188||29,5,0|81,78,70,75,33,78,74,76|85|0|-8.1|-1
Amine Sbaï|2000-11-05|26|MAR|LW|128|4000|2026|right|175||25,3,1|77,68,69,78,38,48,59,74|73|0|-0.5|0
Harouna Djibirin|2006-11-05|20|CMR|RW|128|1500|2027|left|175||15,2,1|72,65,67,69,34,38,47,70|75|0|-9|-1
Yassin Belkhdim|2002-02-14|24|MAR|CM|128|7000|2027|right|175||27,2,2|70,70,78,81,73,61,72,78|79|0|-2.8|-4
Melvin Zinga|2002-03-16|24|CGO|GK|128|300|2028|left|187||3,0,0|65,63,63,59,66,62,60,40|66|0|-0.9|0
Joseph Kalulu|2004-11-29|22|FRA|CB|128|810|2026||0|||57,34,61,54,67,70,76,57|72|1|-6.9|-1
Jim Allevinah|1995-02-27|31|GAB|RW|128|1000|2026|right|172||15,2,0|70,67,69,74,33,44,50,66|69|0|1.6|2
Amine El Ouazzani|2001-07-15|25|MAR|ST|128|2500|2028|left|188|176|22,2,1|75,72,59,67,31,73,76,72|71|0|-0.2|0
Marius Louër|2007-03-11|19|FRA|RB|128|2000|2027|right|181||9,0,0|74,49,64,68,69,60,60,70|76|0|-10.3|1
Jordan Lefort|1993-08-09|33|MTN|CB|128|1000|2028|left|184||34,0,2|53,39,70,65,79,71,74,62|73|0|-0.1|0
Emmanuel Biumla|2005-05-08|21|FRA|CB|128|2500|2027|right|185||9,0,0|62,38,65,62,76,70,70,65|78|0|-8.2|-2
Anthony Bermont|2005-02-10|21|FRA|LW|128|1000|2026|right|187|133|10,0,0|67,68,63,68,30,53,63,61|73|0|-7.6|-2
Lilian Raolisoa|2000-06-16|26|FRA|RB|128|4000|2027|right|178||32,2,4|71,57,79,72,73,66,68,79|73|0|-0.4|0
Maël Gernigon|2009-10-01|17|FRA|CB|128|450|2027||0|||55,27,48,47,62,61,58,51|68|1|-7|5
Bané Diatta|2008-06-27|18|FRA|DM|128|450|2026||0||1,0,0|53,49,58,59,65,54,55,63|70|1|-7.5|1
Oumar Pona|2006-06-21|20|MLI|GK|128|200|2026|right|195||2,0,0|63,59,62,51,60,60,53,39|68|0|-6.8|0
Haris Belkebla|1994-01-28|32|ALG|CM|128|1800|2027|right|177||33,0,0|66,72,77,77,70,64,71,74|74|0|-0|0
Paul Nardi|1994-05-18|32|FRA|GK|129|2500|2027|right|188|||76,80,76,72,77,76,81,55|77|0|-0.7|-1
Rémy Labeau Lascary|2003-03-03|23|GLP|ST|129|4000|2027|right|184|133|27,5,1|80,73,63,72,29,72,74,74|78|0|-4.1|-4
Axel Tuanzebe|1997-11-14|29|COD|CB|129|5000|2028|right|188||22,1,0|62,38,69,62,79,78,74,67|75|0|-0.4|-1
Kévin Danois|2004-06-28|22|FRA|CM|129|20000|2028|right|183||33,3,1|78,76,81,85,77,70,82,86|85|0|-6.4|-4
Naouirou Ahamada|2002-03-29|24|FRA|CM|129|3000|2026|right|183||15,0,1|68,67,76,75,65,57,65,77|75|0|-2.4|-2
Cameron Archer|2001-12-09|25|ENG|ST|129|10000|2027|right|175|23||85,78,69,78,33,73,68,77|77|0|-2.1|-2
Telli Siwe|2004-12-14|22|FRA|CB|129|1000|2028|right|185||4,0,0|58,35,60,53,72,66,70,62|73|0|-6.6|-3
Christ Makosso|2004-05-09|22|CGO|CB|129|600|2027|right|192|||55,33,60,48,67,66,74,57|68|0|-6.7|2
Pierre Ekwah|2002-01-15|24|FRA|DM|129|500|2028|left|189|147||51,51,66,58,62,68,72,68|66|0|-1.1|0
Assane Dioussé|1997-09-20|29|SEN|DM|129|500|2026|left|175||15,0,0|57,48,62,64,67,54,61,72|64|0|2.8|3
Danny Namaso|2000-08-28|26|CMR|LW|129|6000|2028|right|182||35,3,3|86,72,71,75,39,56,67,75|76|0|-1.5|-2
Sinaly Diomandé|2001-04-09|25|CIV|CB|129|6000|2026|right|184||24,2,2|70,46,65,60,80,74,79,68|76|0|-1.5|-2
Fredrik Oppegård|2002-08-07|24|NOR|LB|129|1500|2027|left|175||23,0,0|72,45,64,71,71,54,60,74|70|0|-1.6|1
Mamadou Diop|2000-01-03|26|MTN|GK|129|1350|2027||0|||68,71,75,66,69,66,66,48|70|1|0|0
Bryan Okoh|2003-05-16|23|SUI|CB|129|4000|2028|left|191||19,4,2|65,38,69,58,74,79,80,69|75|0|-4.8|-1
Lamine Sy|2002-08-10|24|SEN|RB|129|2500|2028|right|171||24,0,1|80,48,68,76,69,56,59,73|74|0|-1.9|-3
Romain Faivre|1998-07-14|28|FRA|AM|129|4000|2026|left|180|2|10,0,2|73,68,76,77,44,55,63,74|73|0|-1.1|-1
Marvin Senaya|2001-01-28|25|GHA|RB|129|3000|2028|right|181||28,1,0|76,52,62,72,75,60,70,79|72|0|-0.3|0
Ryan Rodin|2006-03-02|20|FRA|ST|129|300|2027|right|194||3,0,0|59,62,51,53,20,70,63,57|66|0|-6.5|2
Lamfia Dioubaté|2007-07-20|19|FRA|DM|129|750|2028||0|||57,49,67,61,63,58,62,69|70|1|-8.9|2
Elikya Legros|2008-06-06|18|FRA|CB|129|750|2027|right|177|||61,31,57,51,69,55,58,60|72|1|-8.7|2
Tidiane Devernois|2007-10-18|19|FRA|CM|129|300|2029|right|187||2,0,0|52,49,64,59,54,60,61,66|68|0|-6.8|2
Louis Mezerette|2006-08-30|20|FRA|GK|129|1350|2027|right|184|||71,71,74,66,59,64,62,47|75|1|-10|0
Arthur Piedfort|2005-02-01|21|BEL|DM|129|4000|2029|right|186||36,3,3|63,56,70,71,77,70,78,76|79|0|-7.3|-3
Wei Xiangxin|2008-03-05|18|CHN|ST|129|750|2026||0|||61,64,56,60,26,65,59,62|74|1|-8.4|0
Aristide Zossou|2005-06-14|21|CIV|LW|129|1350|2027|right|178|||76,63,63,70,35,49,53,63|72|1|-8.1|2
Clément Akpa|2001-11-24|25|CIV|CB|129|9000|2027|left|181||26,0,0|70,44,69,71,83,75,74,76|77|0|-1.9|-2
Sékou Fofana|2003-03-25|23|CIV|LB|129|800|2029|left|178||2,0,0|72,44,66,60,65,54,64,74|68|0|-4.1|2
Egil Selvik|1997-07-30|29|NOR|GK|130|1500|2027|left|193|29|2,0,0|71,71,71,66,74,67,63,50|71|0|1|1
Bradley Locko|2002-05-06|24|FRA|LB|130|6000|2026|left|180||21,0,2|79,55,76,77,72,71,68,80|76|0|-2.7|0
Gautier Lloris|1995-07-18|31|FRA|CB|130|3000|2027|left|191||29,1,1|62,43,68,54,77,77,86,65|75|0|0.1|0
Brendan Chardonnet|1994-12-22|32|FRA|CB|130|4000|2026|right|181||29,1,4|62,48,73,62,84,74,77,75|77|0|-1|-1
Mamady Diambou|2002-11-11|24|MLI|DM|130|1500|2027|right|176||3,0,0|67,56,69,70,73,60,66,67|70|0|-2.2|0
Joseph Nonge|2005-05-15|21|BEL|CM|130|2000|2027|left|184||25,0,0|62,64,72,71,67,60,67,75|74|0|-7.2|0
Hugo Magnetti|1998-05-30|28|FRA|CM|130|6000|2026|right|180||33,1,2|70,68,80,75,73,66,73,78|75|0|-1.1|-1
Giovani Versini|2004-03-18|22|FRA|RW|130|100|2026|left|0|||60,56,56,56,26,38,43,56|63|0|-2.4|1
Noah Edjouma|2005-10-04|21|FRA|RW|130|5000|2029|left|182|134|17,0,0|82,70,72,73,40,56,60,76|81|0|-7.6|-3
Luck Zogbé|2005-03-24|21|CIV|RB|130|1200|2028|right|178||9,0,0|69,47,63,68,69,55,63,72|74|0|-7.6|-1
Joris Chotard|2001-09-24|25|FRA|DM|130|7000|2028|right|179||33,2,1|69,66,75,73,78,72,79,80|76|0|-1.3|-1
Mama Baldé|1995-11-06|31|GNB|ST|130|3000|2026|right|176||18,2,2|73,78,72,75,33,66,72,65|74|0|0.6|1
Justin Bourgault|2005-09-14|21|FRA|LB|130|600|2028|left|185||1,0,0|60,46,59,61,70,60,65,71|68|0|-8.2|1
Ludovic Ajorque|1994-02-25|32|FRA|ST|130|3000|2026|left|196||32,8,10|69,75,73,74,29,86,90,73|76|0|-0.5|0
Kamory Doumbia|2003-02-18|23|MLI|AM|130|9000|2028|right|170||28,5,4|78,72,78,82,43,54,66,76|81|0|-4.5|-4
Lucas Tousart|1997-04-29|29|FRA|CM|130|2000|2026|right|184||24,1,1|67,60,74,71,64,62,74,76|70|0|1.3|1
Mathieu Patouillet|2004-02-20|22|FRA|GK|130|600|2026|left|188|||69,63,68,66,67,63,65,40|70|0|-6.4|0
Mathis Lainé|2007-03-30|19|FRA|ST|130|500|2028||194|||60,65,51,56,23,70,58,57|70|1|-7.9|2
Djylian N'Guessan|2008-08-30|18|FRA|ST|130|2000|2026|right|180|147||74,66,61,68,25,61,63,65|76|0|-10.7|0
Raphaël Le Guen|2006-09-01|20|FRA|CB|130|800|2028|right|198||6,0,0|44,35,52,56,69,70,71,58|74|0|-9.3|-3
Kenny Lala|1991-10-03|35|MTQ|RB|130|1500|2026|right|178||32,0,3|72,55,81,79,78,67,72,75|76|0|-1.9|-2
Pathé Mboup|2003-10-19|23|SEN|LW|130|2500|2029|right|175||28,1,0|78,63,63,78,33,48,56,69|76|0|-3.8|-1
Ahmed Touba|1998-03-13|28|ALG|CB|131|2500|2027|left|190|206|37,0,1|62,39,64,57,74,75,78,65|72|0|-0.4|0
Junior Mwanga|2003-05-11|23|FRA|DM|131|6000|2026|both|184||22,1,1|62,59,72,70,80,74,83,74|79|0|-4.4|-3
Amir Richardson|2002-01-24|24|MAR|CM|131|4000|2028|left|197|68|6,0,0|61,65,77,71,73,77,76,80|74|0|-3|-1
Josh Maja|1998-12-27|27|NGA|ST|131|5000|2027|right|181|||77,75,70,78,29,71,69,73|74|0|-1.7|-1
Felix Mambimbi|2001-01-18|25|SUI|LW|131|500|2026|right|171||17,1,0|68,56,62,69,29,39,45,64|64|0|1.8|2
Elias Jelert|2003-06-12|23|DEN|RB|131|5500|2028|right|178|190|3,0,0|76,57,74,72,77,69,68,78|79|0|-4.9|-3
Rassoul Ndiaye|2001-12-11|25|SEN|CM|131|8000|2027|right|179||33,4,4|71,74,79,81,70,70,73,80|77|0|-1.4|-2
Ayumu Seko|2000-06-07|26|JPN|CB|131|5000|2027|right|186||32,0,0|65,43,68,60,78,78,77,66|75|0|-1.2|-1
Arnaud Bodart|1998-03-11|28|BEL|GK|131|1500|2026|right|186|134|3,0,0|72,72,73,63,68,69,62,46|71|0|-0.2|0
Kaito Mizuta|2000-04-08|26|JPN|AM|131|225|2027|both|182|||57,61,60,65,26,44,55,54|60|0|2.1|2
Joan Tincres|2006-06-17|20|FRA|ST|131|100|2026|right|182|||62,58,45,49,18,51,52,49|64|0|-3.5|0
Djibril Ouziad|2009-04-27|17|FRA|CB|131|375|2029||0|||52,28,50,46,62,63,53,54|70|1|-7.1|3
Vincent Sasso|1991-02-16|35|FRA|CB|131|200|2026|right|190|||48,38,62,53,70,73,69,51|67|0|-0.3|-1
Guy-Noël Zohouri|2007-02-01|19|CIV|CM|131|375|2026|right|188|||62,53,64,60,57,59,54,63|70|1|-7.3|0
Mbwana Samatta|1992-12-23|34|TAN|ST|131|700|2026|right|183||31,2,1|70,74,67,70,28,72,72,59|72|0|-0.4|-1
Simon Ebonog|2004-08-16|22|FRA|CM|131|4500|2028|right|186||30,1,0|68,65,77,79,64,64,77,81|79|0|-6|-3
Enzo Koffi|2006-03-04|20|FRA|LB|131|1800|2028|left|183||14,0,0|69,51,66,71,71,67,64,68|76|0|-9.1|0
Stephan Zagadou|2008-10-24|18|FRA|CB|131|4000|2028|right|186||8,1,0|68,40,62,60,74,71,68,69|82|0|-10.6|-4
Sōta Nakamura|2002-10-15|24|JPN|ST|131|900|2026|right|168|||73,68,62,70,29,54,58,63|69|0|-1.5|0
Timothée Pembélé|2002-09-09|24|FRA|RB|131|1800|2027|right|183||14,0,0|70,54,69,70,71,68,63,73|71|0|-2.1|-1
Rayan Fofana|2006-02-12|20|CIV|ST|131|8000|2028|right|187|133|25,5,1|77,78,65,72,29,73,75,71|83|0|-7.9|-3
Ismaïl Bouneb|2006-06-07|20|FRA|AM|131|100|2027|right|182|||54,56,57,56,26,37,43,55|62|0|-3.8|4
Paul Argney|2006-05-23|20|FRA|GK|131|200|2026|right|186||1,0,0|65,60,63,54,52,57,61,44|68|0|-6.9|0
Lionel Mpasi|1994-08-01|32|COD|GK|131|400|2026|right|182||7,0,0|70,69,73,67,54,68,69,47|68|0|1.6|2
Daren Mosengo|2006-08-11|20|FRA|DM|131|300|2026|right|188||7,0,0|56,46,59,54,60,69,65,67|69|0|-6.7|-1
Gauthier Gallon|1993-04-23|33|FRA|GK|131|600|2028|right|186||13,0,0|74,77,71,64,66,70,69,58|72|0|0.6|0
Élysée Logbo|2004-05-06|22|FRA|ST|131|300|2028|left|188|||60,63,55,58,21,64,68,55|67|0|-5.7|0
Ewan Hatfout|2000-04-01|26|FRA|GK|132|100|2028||194|||62,57,60,48,58,55,54,40|58|0|3.1|4
Harold Voyer|1997-03-26|29|MTQ|CB|132|225|2029||0|||52,35,51,43,64,62,66,55|61|1|2.9|3
Edwin Quarshie|1995-10-25|31|CTA|CM|132|225|2028||0|||56,57,70,61,56,49,61,65|63|1|2.4|2
Billal Brahimi|2000-03-14|26|ALG|RW|132|1000|2027|left|183||5,0,0|70,66,66,68,33,45,58,66|67|0|0.5|1
Alexandre Lauray|1997-03-18|29|FRA|RB|132|250|2028|right|178|||61,44,61,60,61,58,55,65|61|0|3.3|3
Antoine Rabillard|1995-09-22|31|FRA|ST|132|500|2027|right|180|||69,69,60,66,25,63,61,64|67|0|1.3|1
Jean Vercruysse|2000-07-03|26|FRA|CM|132|225|2028||0|||55,53,62,62,54,51,59,70|60|1|2.3|2
Adil Bourabaa|2005-03-09|21|ALG|CM|132|225|2026||0|||57,57,63,57,55,49,56,68|65|1|-5.7|2
João Almeida|2006-01-16|20|BRA|LB|132|400|2028|left|178|||66,47,58,61,62,55,58,65|68|0|-7.5|2
Habib Diallo|1995-06-18|31|SEN|ST|132|4000|2027|right|186||28,5,2|75,78,65,75,32,80,75,71|76|0|-0.5|-1
Louis Mafouta|1994-07-02|32|CTA|ST|132|1000|2028||181|||72,72,66,73,29,66,67,63|70|0|-0.1|0
Noa Boissé|2006-01-20|20|FRA|CB|132|225|2027||0|||50,29,50,48,62,64,63,52|67|1|-6.5|1
Raúl Torrente|2001-09-11|25|ESP|CB|132|2500|2027|left|193|183||54,38,65,57,74,79,75,67|72|0|-1.2|-2
Samuel Yohou|1991-08-06|35|FRA|CB|132|250|2029|right|190|||52,40,63,56,70,73,74,55|68|0|-1.5|-1
Lucas Buades|1997-12-28|28|FRA|RW|132|500|2027|right|181|||71,59,66,61,32,48,51,63|63|0|1.7|2
Djibril Sidibé|1992-07-29|34|FRA|RB|132|1000|2027|right|183||32,3,4|67,57,76,74,76,70,73,73|73|0|-1|-1
William Harhouz|1999-12-30|26|FRA|ST|132|225|2026||0|||59,62,51,60,18,58,64,55|60|1|2.5|2
Théo Eyoum|2002-01-07|24|FRA|CB|132|225|2026||0|||54,30,53,48,63,60,66,55|64|1|-0.7|1
Lucas Calodat|2002-02-06|24|FRA|LB|132|100|2027|left|0|||62,38,59,56,52,52,51,62|57|0|0.3|5
Daouda Traoré|2006-07-22|20|FRA|CM|132|200|2027|right|188|||50,51,65,55,56,54,62,59|66|0|-5.6|1
Dame Gueye|1995-08-12|31|SEN|ST|132|225|2027||0|||63,65,51,62,19,64,62,59|63|1|2.4|2
Rayan Bamba|2004-05-14|22|FRA|RB|132|225|2026|right|185|||60,41,64,58,59,61,64,63|64|1|-5|1
Martin Rossignol|2003-11-03|23|FRA|CM|132|225|2028||0|||57,57,62,64,55,47,58,63|63|1|-3.2|3
Erwan Colas|1997-04-22|29|FRA|LW|132|225|2028|right|179|||66,57,63,59,28,37,48,60|60|1|3.2|4
Lucas Bretelle|2002-04-17|24|FRA|DM|132|225|2028|right|172||1,0,1|55,47,63,60,63,52,53,63|61|1|-0.6|3
Yasser Larouci|2001-01-01|25|ALG|LB|132|1500|2026|left|176||20,2,3|79,50,67,64,69,58,63,68|69|0|0.4|0
Nicolas Kocik|1998-08-04|28|FRA|GK|132|225|2027||0|||66,62,59,60,61,65,60,43|62|1|1.9|2
Enzo Vagner|2006-07-28|20|BRA|ST|132|225|2026|right|188|||59,59,52,61,25,61,61,54|67|1|-6|0
Régis Gurtner|1986-12-08|40|FRA|GK|133|100|2028|right|182|||70,64,71,56,56,68,56,45|66|0|1.5|2
Ruben Aguilar|1993-04-26|33|FRA|RB|133|2500|2027|right|172||26,2,2|76,64,77,81,78,59,67,74|76|0|0.2|0
Maik Nawrocki|2001-02-07|25|POL|CB|133|2000|2029|right|190|||57,39,61,57,74,74,75,68|71|0|-0.9|-1
Nidal Čelik|2006-07-17|20|BIH|CB|133|7000|2028|right|192||8,0,0|65,39,67,63,76,82,81,62|82|0|-9.1|-2
Andrija Bulatović|2006-12-27|19|MNE|CM|133|8000|2029|right|180||19,0,4|68,63,82,74,68,58,65,81|83|0|-8.9|-4
Samson Baidoo|2004-03-31|22|AUT|CB|133|25000|2029|right|190||23,2,1|75,44,74,66,82,87,91,74|85|0|-6.3|-2
Florian Sotoca|1990-10-25|36|FRA|ST|133|1200|2026|right|187||26,1,0|62,82,69,75,29,75,81,61|75|0|-1.6|-1
Yacine Titraoui|2003-07-26|23|ALG|CM|133|7000|2026||180||37,5,1|72,66,80,79,73,64,75,82|81|0|-4.9|-5
Thorgan Hazard|1993-03-29|33|BEL|AM|133|2000|2029|right|175||41,13,9|73,73,81,78,42,55,60,68|76|0|0.1|0
Florian Thauvin|1993-01-26|33|FRA|RW|133|5000|2027|left|181||33,11,6|77,81,79,82,44,59,71,76|79|0|-0.5|0
Odsonne Édouard|1998-01-16|28|FRA|ST|133|12000|2027|right|187||31,12,3|78,82,67,73,37,79,79,76|78|0|-1.7|-1
Jhoanner Chávez|2002-04-25|24|ECU|LB|133|2200|2027|left|182|||73,51,65,70,73,62,70,73|71|0|-2.4|1
Matthieu Udol|1996-03-20|30|FRA|LB|133|8000|2027|left|178||34,1,7|80,60,77,75,80,72,76,84|79|0|-0.7|-1
Mathieu Gorgelin|1990-08-05|36|FRA|GK|133|200|2026|left|187||1,0,0|66,71,72,70,68,69,63,50|69|0|-0.4|0
Abdallah Sima|2001-06-17|25|SEN|LW|133|5000|2028|right|188||21,2,2|77,74,70,77,41,58,67,69|74|0|-1|-1
Jean-Clair Todibo|1999-12-30|26|FRA|CB|133|22000|2028|right|190|20|25,0,1|70,43,66,69,86,80,90,79|81|0|-2.9|-2
Amadou Haidara|1998-01-31|28|MLI|CM|133|5000|2028|right|178||10,1,1|68,69,77,78,69,61,76,78|74|0|-1.3|-1
Michał Skóraś|2000-02-15|26|POL|LW|133|4000|2028|right|172||33,2,8|83,63,69,78,39,47,48,73|73|0|-0.4|0
Saud Abdulhamid|1999-07-18|27|KSA|RB|133|9000|2028|right|172||28,2,5|80,60,74,79,76,67,67,85|77|0|-1.4|-1
Jonathan Gradit|1992-11-24|34|FRA|CB|133|2500|2027|right|180||10,0,0|62,39,70,68,85,75,76,70|78|0|-2.5|-3
Ismaëlo Ganiou|2005-03-14|21|FRA|CB|133|20000|2027|right|182||23,3,0|76,49,72,69,85,75,84,81|88|0|-7.4|-6
Michaël Cuisance|1999-08-16|27|FRA|CM|133|2000|2029|left|181|||63,67,73,70,67,62,72,75|70|0|-0.6|0
Junior Kadile|2002-12-16|24|COD|LW|133|2000|2028|right|180||3,0,1|74,68,65,74,38,47,60,66|72|0|-2.4|0
Franjo Ivanović|2003-10-01|23|CRO|ST|133|15000|2029|right|185|171|39,8,3|79,79,76,81,36,79,83,78|81|0|-4.6|-1
Souleymane Sagnan|2005-05-06|21|MLI|CB|133|400|2026|left|187|||51,35,56,48,67,64,63,59|69|0|-7.4|1
Kyllian Antonio|2008-01-04|18|FRA|CB|133|3000|2027|right|183||4,0,1|68,38,62,58,76,62,64,59|79|0|-10.9|1
Mezian Mesloub|2009-11-08|17|POR|CM|133|1250|2026|left|0||1,1,0|60,55,67,65,59,53,51,68|74|1|-9|3
Robin Risser|2004-12-02|22|FRA|GK|133|30000|2029|right|193||33,0,1|87,86,85,77,86,83,81,65|90|0|-6.1|-7
Ilan Jourdren|2008-07-17|18|FRA|GK|133|1250|2028|right|188|||68,67,69,57,65,66,67,45|76|1|-11.2|0
Berke Özer|2000-05-25|26|TUR|GK|134|10000|2028|right|191||45,0,1|84,75,82,72,80,78,73,61|80|0|-1.9|-2
Loun Srdanović|2006-08-04|20|SUI|RB|134|1200|2029|right|180||5,0,0|70,50,65,63,65,58,64,78|72|0|-9.5|3
Nathan Ngoy|2003-06-10|23|BEL|CB|134|25000|2028|right|183||39,2,2|76,53,70,66,89,81,83,80|86|0|-5.5|-3
Alexsandro|1999-08-09|27|BRA|CB|134|15000|2027|both|191||11,0,0|72,48,71,62,82,81,87,75|80|0|-3|-3
Nabil Bentaleb|1994-11-24|32|ALG|DM|134|4500|2026|left|189||38,2,2|63,62,79,72,77,80,87,78|77|0|0.3|0
Dilane Bakwa|2002-08-26|24|FRA|RW|134|28000|2029|left|180|17|29,1,5|88,74,84,85,46,58,66,80|85|0|-3.4|-3
Ethan Mbappé|2006-12-29|19|FRA|RW|134|8000|2026|left|180||20,3,1|81,68,75,75,41,51,62,74|83|0|-8.7|-3
Olivier Giroud|1986-09-30|40|FRA|ST|134|900|2026|left|192||42,11,1|51,81,67,72,37,88,80,55|74|0|0.3|0
Hákon Haraldsson|2003-04-10|23|ISL|AM|134|25000|2029|right|178||44,9,5|83,76,85,87,50,67,72,78|84|0|-5.1|-2
Osame Sahraoui|2001-06-11|25|MAR|LW|134|9000|2028|right|170||23,1,2|87,66,76,80,40,47,59,78|77|0|-1.7|-2
Orlando Gill|2000-06-11|26|PAR|GK|134|6000|2026|left|199||3,0,0|79,77,75,69,87,72,73,53|77|0|-2|-2
Maurits Kjærgaard|2003-06-26|23|DEN|CM|134|8000|2027|left|192||9,2,2|71,68,81,77,68,76,79,82|81|0|-5|-3
Romain Perraud|1997-09-22|29|FRA|LB|134|7000|2027|left|173||40,3,5|82,57,74,79,76,65,63,80|76|0|-0.4|0
Ngal'ayel Mukau|2004-11-03|22|COD|DM|134|15000|2027|left|186||48,2,0|73,66,78,75,80,80,87,82|84|0|-5.9|-4
Ayase Ueda|1998-08-28|28|JPN|ST|134|17000|2027|right|182||43,28,3|83,86,71,76,37,76,75,74|81|0|-2.8|-3
Başar Önal|2004-07-06|22|TUR|LW|134|7000|2029|right|179||34,9,9|77,77,69,80,41,52,59,79|82|0|-5.9|-5
Benjamin André|1990-08-03|36|FRA|DM|134|3000|2027|right|180||35,4,3|56,67,90,78,82,72,83,73|80|0|-3.2|-3
Tiago Santos|2002-07-23|24|POR|RB|134|10000|2028|right|175||26,0,2|84,61,79,78,74,69,67,84|80|0|-3.4|-3
Tanguy Nianzou|2002-06-07|24|FRA|CB|134|1200|2026|right|191||12,0,0|60,36,57,51,70,74,72,64|71|0|-1.8|0
Calvin Verdonk|1997-04-26|29|IDN|LB|134|2500|2027|left|174||29,0,2|75,56,67,70,71,55,67,79|71|0|1.3|1
Isaac Cossier|2006-11-30|20|FRA|CB|134|200|2026|left|193|||47,32,52,48,59,64,69,51|65|0|-6.1|2
Gaëtan Perrin|1996-06-07|30|FRA|RW|134|5000|2027|right|169||35,3,4|79,71,74,82,39,42,55,73|76|0|0.3|0
Hamza Igamane|2002-11-02|24|MAR|ST|134|18000|2029|right|181||23,9,2|79,84,75,78,36,75,80,76|84|0|-3.8|-5
Soriba Diaoune|2007-08-14|19|FRA|LW|134|4000|2027|right|174||15,1,2|77,67,68,75,37,49,49,67|81|0|-9.7|-1
Maxima Goffi|2008-01-23|18|FRA|CB|134|1750|2027||0||2,0,0|59,34,56,52,71,68,65,62|77|1|-10.7|0
Benjamin Leroy|1989-04-07|37|FRA|GK|135|100|2026|right|184|||67,70,68,57,60,65,62,48|66|0|0.4|1
Alec Georgen|1998-09-17|28|FRA|RB|135|450|2027|right|172|||67,46,65,65,63,53,54,64|63|0|1.4|2
Montassar Talbi|1998-05-26|28|TUN|CB|135|8000|2026|right|190||32,0,1|66,41,72,58,82,78,79,75|78|0|-2.3|-3
Formose Mendy|2001-01-02|25|SEN|CB|135|4500|2027|right|191||2,0,0|59,41,68,55,75,81,83,70|74|0|-1.8|-2
Bandiougou Fadiga|2001-01-15|25|FRA|AM|135|150|2027|right|178|||61,53,58,64,27,45,48,57|58|0|2.8|3
Noah Cadiou|1998-10-26|28|GLP|CM|135|3000|2028|right|191||28,3,2|62,62,77,73,66,70,75,77|72|0|-0.1|0
Mohamed Bamba|2001-12-10|25|CIV|ST|135|2000|2027|right|185||18,1,2|78,70,64,68,26,68,69,66|70|0|-0|0
Isak Jensen|2003-12-23|23|DEN|LW|135|5000|2029|right|186|161|44,2,7|79,70,69,78,35,57,71,68|78|0|-3.8|-2
Théo Le Bris|2002-10-01|24|FRA|RW|135|5000|2026|right|170||28,2,2|84,67,70,77,37,45,52,76|76|0|-2.5|-2
Aiyegun Tosin|1998-06-26|28|BEN|ST|135|1800|2026|right|179||27,5,0|79,72,62,66,31,61,65,65|70|0|0.5|0
Jean-Victor Makengo|1998-06-12|28|FRA|AM|135|6000|2026|left|177||31,4,2|75,74,73,82,47,57,59,73|75|0|-0.9|-1
Ibrahima Baldé|2003-01-17|23|FRA|ST|135|300|2026|right|185|||63,64,50,58,24,62,63,58|66|0|-3.4|-1
Souleymane Faye|2003-02-08|23|SEN|RW|135|3000|2029|right|179|219|9,0,0|75,70,72,74,39,46,57,72|77|0|-4.6|-3
Dembo Sylla|2002-11-10|24|GUI|RB|135|1000|2026|right|175|||74,50,63,69,68,54,56,68|69|0|-2|1
Bingourou Kamara|1996-10-21|30|SEN|GK|135|600|2026|right|195||3,0,0|69,65,74,61,66,64,65,46|68|0|1.7|2
Daniel Semedo|2003-10-25|23|POR|CM|135|900|2028|right|177||1,0,0|66,58,67,68,64,54,62,77|69|1|-4|2
Srđan Kuzmić|2004-01-16|22|SVN|LB|135|2000|2026|right|183||23,3,1|67,55,65,67,74,67,71,78|75|0|-5.8|-1
Nathaniel Adjei|2002-08-21|24|GHA|CB|135|1500|2027|right|191||15,0,0|59,38,58,57,71,75,75,64|70|0|-2.2|-1
Gabin Bernardeau|2006-01-24|20|FRA|AM|135|1200|2029|left|181||5,0,0|71,61,70,69,35,53,58,60|72|0|-9.4|0
Yvon Mvogo|1994-06-06|32|SUI|GK|135|2500|2026|right|190||31,0,0|80,74,78,71,75,74,72,53|77|0|0.1|0
Mamadou Koné|2006-11-20|20|CIV|ST|135|900|2028||0|||71,64,57,70,26,65,60,59|72|1|-9.4|0
Arsène Kouassi|2004-01-02|22|BFA|LB|135|15000|2028|left|178||31,2,8|83,54,82,81,78,70,73,82|82|0|-6.3|-1
Nosa Edward Obaretin|2003-01-26|23|ITA|CB|135|900|2028||0|77||59,37,54,54,68,72,74,63|71|1|-4.2|0
Arthur Avom|2004-12-15|22|CMR|CM|135|20000|2026|right|173||31,2,1|79,69,85,85,78,58,73,84|84|0|-6.3|-3
Noah Mbamba|2005-01-05|21|COD|CM|135|2000|2027|right|196|107|33,2,2|60,63,74,63,65,73,78,79|76|0|-7.1|-1
Panos Katseris|2001-07-05|25|GRE|RW|135|2000|2027|right|187||16,1,2|73,67,70,71,33,57,63,69|70|0|0.2|0
Isaak Touré|2003-03-28|23|FRA|CB|135|1200|2027|left|206||1,0,0|54,36,57,54,67,80,79,62|71|0|-4.6|1
Dominik Greif|1997-04-06|29|SVK|GK|136|9000|2028|right|197||35,0,1|80,77,82,73,83,79,77,55|80|0|-1.1|-1
Mads Bidstrup|2001-02-25|25|DEN|CM|136|13000|2030|right|175||9,0,0|75,70,81,86,73,61,73,83|79|0|-2.5|-3
Nicolás Tagliafico|1992-08-31|34|ARG|LB|136|4000|2026|left|172||30,0,3|78,61,82,79,82,70,68,82|79|0|-1.9|-2
Tanner Tessmann|2001-09-24|25|USA|DM|136|10000|2028|right|188||38,2,0|64,67,75,72,79,82,86,83|78|0|-1.6|-2
Ernest Nuamah|2003-11-01|23|GHA|RW|136|10000|2027|left|178||5,0,1|82,74,76,80,43,56,66,71|81|0|-5.3|-4
Corentin Tolisso|1994-08-03|32|FRA|CM|136|10000|2028|right|181||37,15,4|73,79,89,83,74,66,79,81|82|0|-0.8|-1
Pavel Šulc|2000-12-29|25|CZE|AM|136|20000|2028|right|177||40,12,6|82,82,81,81,45,61,71,78|80|0|-1.9|-2
Keito Nakamura|2000-07-28|26|JPN|LW|136|10000|2027|right|180||3,1,1|83,73,72,81,47,56,65,76|77|0|-2.3|-2
Zachary Athekame|2004-12-13|22|SUI|RB|136|15000|2029|right|181|75|29,2,2|83,62,79,76,79,69,77,85|84|0|-6.2|-4
Abner|2000-05-27|26|BRA|LB|136|10000|2028|left|181||33,4,3|83,62,77,79,75,69,75,82|78|0|-1.8|-2
Loïs Openda|2000-02-16|26|BEL|ST|136|25000|2029|right|177|72|37,2,0|90,82,73,87,38,71,76,82|82|0|-3.8|-4
Khalis Merah|2007-02-24|19|FRA|CM|136|15000|2028|right|178||30,1,2|75,70,83,81,70,58,67,79|87|0|-8|-5
Moussa Niakhaté|1996-03-08|30|SEN|CB|136|15000|2027|left|190||50,1,2|70,49,71,68,83,86,91,76|82|0|-1.5|-2
Felix Bacher|2000-10-25|26|AUT|CB|136|6000|2027|right|190||34,2,0|66,44,66,66,78,79,82,71|76|0|-1.6|-2
Ruben Kluivert|2001-05-21|25|NED|CB|136|8000|2029|right|187||22,2,2|69,47,68,62,81,79,76,74|77|0|-1.8|-2
Clinton Mata|1992-11-07|34|ANG|CB|136|2500|2027|right|180||43,0,1|66,45,76,68,84,75,77,68|78|0|-2.2|-2
Tyler Morton|2002-10-31|24|ENG|DM|136|30000|2029|right|185||39,2,3|71,70,85,79,82,77,92,88|85|0|-3.6|-2
Julien Duranville|2006-05-05|20|BEL|LW|136|6000|2030|right|173||1,0,0|83,71,71,73,36,45,54,75|81|0|-8.7|-2
Justin Bengui|2005-07-09|21|FRA|GK|136|300|2028|left|190|||65,62,65,61,60,57,62,44|70|0|-7.5|-2
Kaïl Boudache|2006-06-15|20|ALG|RW|136|5000|2030|left|0||15,1,0|80,67,72,75,37,52,56,71|81|0|-8.5|-2
Rémy Descamps|1996-06-25|30|FRA|GK|136|1500|2028|both|196||9,0,0|69,72,77,67,76,68,68,51|72|0|1.2|1
Rémi Himbert|2008-02-29|18|FRA|LW|136|10000|2027|right|178||9,2,0|81,72,71,75,41,48,51,66|86|0|-8.9|-3
Lassine Diarra|2002-11-11|24|MLI|GK|136|50|2027|right|190|||56,59,55,51,54,52,50,36|56|0|0.6|4
Mohamed Ouédraogo|2003-01-02|23|BFA|LB|136|1200|2026|left|183|||73,48,62,69,67,67,67,72|70|0|-4.3|2
Noham Kamara|2007-01-22|19|FRA|CB|136|3000|2029|right|185||2,0,0|62,40,63,56,75,69,70,63|77|0|-10.2|1
Noah Nartey|2005-10-05|21|DEN|AM|136|15000|2029|right|180||38,9,3|80,78,78,83,44,58,70,81|86|0|-7.1|-6
Jeffrey de Lange|1998-04-01|28|NED|GK|137|2500|2026|right|190||5,0,0|75,71,74,73,73,71,67,50|73|0|-0.9|-1
CJ Egan-Riley|2003-01-02|23|ENG|CB|137|9000|2028|right|183||14,0,0|69,46,69,69,83,70,81,72|80|0|-5.1|-4
Tochukwu Nnadi|2003-06-30|23|NGA|DM|137|4500|2029|right|176||26,0,2|62,64,78,70,73,66,78,79|76|0|-4.4|-2
Angel Gomes|2000-08-31|26|ENG|AM|137|10000|2027|right|168||31,3,0|79,73,77,84,50,51,57,78|77|0|-1.4|-1
Himad Abdelli|1999-11-17|27|ALG|AM|137|5000|2029|right|185||25,2,0|71,74,74,76,44,62,71,77|74|0|-0.7|-1
Amine Gouiri|2000-02-16|26|ALG|ST|137|28000|2028|right|180||29,9,3|86,83,74,84,36,80,77,77|82|0|-2.1|-2
Neal Maupay|1996-08-14|30|FRA|ST|137|4000|2027|right|171||13,2,1|81,77,65,82,32,60,67,71|75|0|0.1|0
Derek Cornelius|1997-11-25|29|CAN|CB|137|2500|2027|left|186||15,1,1|60,42,62,59,78,67,76,66|72|0|0.2|0
Igor Paixão|2000-06-28|26|BRA|LW|137|35000|2029|right|168||39,10,7|90,79,80,86,50,52,60,83|83|0|-1.9|-2
Bamo Meïté|2001-12-03|25|CIV|CB|137|7000|2027|right|184||25,0,3|70,39,68,65,80,73,81,73|76|0|-1.6|-1
Geoffrey Kondogbia|1993-02-15|33|CTA|DM|137|3000|2026|left|188||15,0,0|59,62,79,72,78,79,84,81|77|0|-0.9|-1
Nayef Aguerd|1996-03-30|30|MAR|CB|137|15000|2029|left|190||31,1,1|69,47,76,70,84,83,85,78|81|0|-1.5|-1
Timothy Weah|2000-02-22|26|USA|RW|137|20000|2029|right|183||39,3,3|88,78,72,84,44,63,67,84|81|0|-2.6|-3
Pierre-Emile Højbjerg|1995-08-05|31|DEN|DM|137|15000|2027|right|185||41,4,5|64,67,86,78,83,84,85,84|82|0|-0.3|0
Ulisses Garcia|1996-01-11|30|SUI|LB|137|3000|2027|left|182||19,1,2|74,56,73,69,77,70,72,73|73|0|0.7|1
Faris Moumbagna|2000-07-01|26|CMR|ST|137|3500|2027|left|185||5,0,0|75,74,63,74,30,72,71,66|73|0|-1|-1
Emerson Palmieri|1994-08-03|32|ITA|LB|137|9000|2026|left|176||34,0,3|82,60,75,85,84,69,75,80|81|0|-1|-1
Jelle Van Neck|2004-03-07|22|BEL|GK|137|50|2026|right|191|||57,56,57,46,55,52,50,41|59|0|-1.9|3
Tadjidine Mmadi|2007-03-03|19|FRA|LW|137|1250|2028|both|180||4,0,0|75,60,63,67,34,43,52,61|76|1|-10.2|-1
Keyliane Abdallah|2006-04-05|20|FRA|RW|137|2250|2027|left|185|||75,68,65,70,36,55,59,67|76|1|-9.1|-1
Nouhoum Kamissoko|2004-12-27|21|MLI|DM|137|2250|2026|right|183||3,0,0|63,60,68,63,73,72,74,75|76|1|-8.1|-2
Kelyann Bezahaf|2006-05-16|20|ALG|RB|137|2250|2027|right|180|||75,50,66,69,71,60,58,71|77|1|-9.2|-2
Amine Harit|1997-06-18|29|MAR|LW|137|5000|2026|right|180||24,2,4|80,67,76,77,40,55,60,71|75|0|-0|0
Théo Vermot|1997-01-27|29|FRA|GK|137|100|2026|right|190|||63,55,58,54,56,58,60,41|58|0|4.4|5
Lukas Hradecky|1989-11-24|37|FIN|GK|138|1500|2026|right|192||19,0,0|79,76,81,74,82,72,74,56|78|0|-1.9|-2
Vanderson|2001-06-21|25|BRA|RB|138|18000|2027|right|173||22,0,2|84,59,78,78,82,69,72,84|80|0|-2.5|-2
Jordan Teze|1999-09-30|27|NED|RB|138|15000|2028|right|183||42,4,2|84,64,79,76,78,77,78,87|80|0|-2.4|-3
Denis Zakaria|1996-11-20|30|SUI|DM|138|25000|2027|right|189||31,2,1|69,69,81,80,84,86,87,91|83|0|-0.9|-1
Mathys Detourbet|2007-04-29|19|FRA|ST|138|2500|2029||0|14||73,72,63,65,33,66,64,64|78|1|-10.2|-1
Lamine Camara|2004-01-01|22|SEN|CM|138|40000|2028|right|174||40,3,5|89,74,89,90,77,65,74,86|90|0|-5.4|-7
Folarin Balogun|2001-07-03|25|USA|ST|138|40000|2027|right|179||42,20,6|92,85,75,86,33,77,83,76|84|0|-3.4|-3
Aleksandr Golovin|1996-05-30|30|RUS|AM|138|18000|2028|right|178||32,5,6|84,78,87,82,49,62,70,77|82|0|-1.2|-1
Matthis Abline|2003-03-28|23|FRA|ST|138|20000|2027|right|182||32,6,5|82,81,76,79,38,81,82,76|83|0|-4.7|-3
Christian Mawissa|2005-04-18|21|FRA|CB|138|15000|2028|left|184||21,0,0|73,50,73,67,83,80,79,74|85|0|-7.7|-4
Mika Biereth|2003-02-08|23|DEN|ST|138|15000|2029|right|187||40,2,2|85,78,69,76,39,83,85,72|82|0|-4.5|-3
Eric Dier|1994-01-15|32|ENG|CB|138|4000|2027|right|191||12,2,0|60,50,74,59,82,78,79,67|77|0|-0.7|-1
Philipp Köhn|1998-04-02|28|SUI|GK|138|3500|2027|right|190||27,0,0|78,73,76,69,75,68,72,56|75|0|-0.6|-1
Stanis Idumbo|2005-06-29|21|COD|AM|138|4000|2029|right|171||10,1,1|72,71,70,82,43,45,57,69|79|0|-7.7|-3
Takumi Minamino|1995-01-16|31|JPN|LW|138|10000|2026|right|172||20,4,3|84,78,79,83,43,51,64,74|80|0|-0.8|-1
Pape Cabral|2007-01-20|19|FRA|CM|138|2500|2027||0|||65,59,75,72,62,60,66,71|77|1|-10.3|0
Flávio Nazinho|2003-07-20|23|POR|LB|138|6000|2029|left|180||30,3,8|75,58,80,75,75,65,70,77|78|0|-4.2|-2
Mohammed Salisu|1999-04-17|27|GHA|CB|138|10000|2027|left|188||17,1,0|67,45,68,66,84,72,83,71|78|0|-2.3|-2
Mamadou Coulibaly|2004-04-21|22|FRA|CM|138|15000|2027|left|179||34,3,4|72,72,83,80,76,71,78,85|85|0|-6.1|-5
Paris Brunner|2006-02-15|20|GER|ST|138|1500|2027|right|186||7,0,0|74,69,65,62,31,65,67,66|77|0|-9.5|-4
Ansu Fati|2002-10-31|24|ESP|LW|138|15000|2028|right|178||30,12,0|84,83,74,79,47,56,65,80|83|0|-3.6|-6
Edan Diop|2004-08-28|22|FRA|CM|138|3000|2027|right|185||33,7,3|69,66,76,68,68,69,72,78|78|0|-5.6|-4
Jules Stawiecki|2007-04-10|19|FRA|GK|138|150|2028|left|186|||60,61,58,49,55,59,55,41|67|0|-6.3|1
Samuel Nibombé|2007-08-15|19|BEL|DM|138|2500|2026|right|198|||58,57,68,67,69,77,76,72|80|1|-10.4|-3
Anis Soubeir|2007-05-30|19|MAR|CM|138|2500|2026||0|||69,60,71,75,63,58,60,74|78|1|-10.1|-2
Ilane Touré|2006-08-04|20|FRA|CB|138|4500|2026||0|||63,35,66,58,75,77,78,73|82|1|-9.5|-3
Sadibou Sané|2004-06-10|22|SEN|CB|138|7000|2030|right|184||23,2,1|68,43,70,64,80,77,79,70|80|0|-6.8|-2
Ali Abdi|1993-12-20|33|TUN|LB|139|2000|2026|left|177||36,4,1|72,62,77,78,76,66,69,81|75|0|0.3|1
Mohamed Abdelmonem|1999-02-01|27|EGY|CB|139|2500|2027|right|184||2,0,0|64,39,65,61,74,72,76,70|72|0|-1.1|-1
Hicham Boudaoui|1999-09-23|27|ALG|CM|139|12000|2026|right|175||35,1,3|73,68,83,82,71,63,75,84|78|0|-1.6|-1
Gauthier Hein|1996-08-07|30|FRA|RW|139|5000|2027|left|170||29,8,7|80,76,72,78,42,44,57,76|76|0|0.1|0
Morgan Sanson|1994-08-18|32|FRA|CM|139|3500|2026|right|180||38,0,2|65,65,84,81,69,66,73,76|76|0|0.2|0
Mohamed Amoura|2000-05-09|26|ALG|ST|139|20000|2028|right|170|114|36,8,5|90,79,75,85,40,72,77,79|81|0|-2.2|-3
Sofiane Diop|2000-06-09|26|MAR|LW|139|15000|2026|right|175||40,8,2|88,71,75,84,44,50,61,77|80|0|-2|-3
Elye Wahi|2003-01-02|23|CIV|ST|139|18000|2029|right|181|101|30,6,4|78,82,76,85,41,75,78,73|83|0|-4.8|-2
Laurent Abergel|1993-02-01|33|FRA|DM|139|1800|2028|right|170||28,1,0|60,57,78,75,76,65,73,80|75|0|0.4|0
Isak Jansson|2002-01-31|24|SWE|LW|139|4000|2026|right|175||28,1,0|80,70,65,78,35,49,59,69|77|0|-2.5|-2
Issiaga Camara|2005-02-02|21|GUI|CM|139|250|2027||170|||60,52,62,67,56,43,49,64|66|0|-5.7|3
Yehvann Diouf|1999-11-16|27|SEN|GK|139|7000|2029|right|188||34,0,0|78,79,82,73,77,78,73,64|79|0|-2.7|-3
Niels Nkounkou|2000-11-01|26|FRA|LB|139|2600|2027|left|180|101|14,0,1|74,49,70,69,74,59,71,74|72|0|-0.7|-1
Axel Witsel|1989-01-12|37|BEL|DM|139|1200|2027|right|186||32,1,2|60,59,78,71,75,77,84,75|75|0|-1.1|-1
Nathan Ngoumou|2000-03-14|26|CMR|RW|139|3500|2026|right|185|||76,70,69,76,39,54,66,73|73|0|-1.3|-1
Antoine Mendy|2004-05-27|22|SEN|CB|139|10000|2027|right|187||35,1,1|68,48,71,63,82,81,78,75|83|0|-6.6|-6
Xavier Mandza|2009-04-06|17|FRA|CB|139|1000|2028||0|||56,38,57,53,64,68,60,57|73|1|-8.8|2
Alidu Seidu|2000-06-04|26|GHA|CB|139|6000|2028|right|173|142|21,0,1|70,42,72,65,82,67,74,72|75|0|-1.5|-1
Djibril Coulibaly|2008-11-18|18|FRA|CM|139|1000|2027|right|178||4,0,0|62,58,68,65,60,51,52,66|73|0|-9.2|1
Zoumana Diallo|2005-02-02|21|FRA|ST|139|150|2027|right|185||1,0,0|55,61,50,57,18,59,57,52|64|0|-4.4|1
Youssouf Ndayishimiye|1998-10-27|28|BDI|CB|139|7000|2026|right|183||2,0,0|70,45,73,62,80,74,77,69|76|0|-2.2|-2
Moïse Bombito|2000-03-30|26|CAN|CB|139|7000|2027|right|190||3,0,0|64,45,64,62,79,81,83,69|76|0|-2.3|-2
Teddy Boulhendi|2001-04-09|25|ALG|GK|139|200|2026|right|185|||65,62,64,60,50,60,63,41|62|0|2.3|2
Hamza Koutoune|2006-09-17|20|MAR|RB|139|1800|2027|right|177||2,0,0|76,46,66,62,68,57,64,75|75|1|-9.2|1
Everton Pereira|2003-11-07|23|FRA|CM|139|1800|2028||0|||67,57,73,73,62,59,67,79|75|1|-4.4|-2
Jonathan Clauss|1992-09-25|34|FRA|RB|139|4000|2027|right|178||38,1,7|76,60,81,82,85,71,75,77|80|0|-2.4|-3
Salis Abdul Samed|2000-03-26|26|GHA|DM|139|4000|2027|right|179||23,0,1|64,63,74,71,74,68,75,79|73|0|-0.7|0
Kevin Trapp|1990-07-08|36|GER|GK|140|1800|2027|right|189||22,0,0|81,79,78,80,77,78,73,60|79|0|-2.1|-2
Vincent Marchetti|1997-07-04|29|FRA|CM|140|1500|2026|left|178||23,2,1|62,65,76,70,60,55,61,72|69|0|1.5|2
Moustapha Mbow|2000-03-08|26|SEN|CB|140|9000|2027|right|192||31,0,1|66,38,67,62,81,77,85,76|77|0|-1.8|-1
Otávio|2002-04-21|24|BRA|CB|140|10000|2029|left|188||23,1,0|67,40,70,63,80,83,80,77|81|0|-3.5|-3
Pablo Pagis|2002-12-29|23|FRA|LW|140|15000|2026|both|180||28,10,5|84,80,78,78,40,58,66,77|81|0|-4.7|-1
Patrick Zabi|2006-09-24|20|CIV|CM|140|2250|2027|right|191|||64,63,75,67,62,63,72,75|77|1|-9.2|-2
Lassine Sinayoko|1999-12-08|27|MLI|ST|140|10000|2026|right|186||37,15,4|80,78,63,81,35,79,80,69|78|0|-1.7|-2
Ilan Kebbal|1998-07-10|28|ALG|RW|140|12000|2027|left|169||29,9,4|88,76,74,79,43,47,57,76|79|0|-2.1|-3
Jean-Philippe Krasso|1997-07-17|29|CIV|ST|140|3500|2026|left|187||25,2,2|76,73,66,71,35,72,76,70|73|0|0.6|0
Hamari Traoré|1992-01-27|34|MLI|RB|140|1500|2026|right|175||20,0,1|71,54,76,79,80,62,67,73|75|0|-1.2|-1
Luca Koleosho|2004-09-15|22|ITA|RW|140|6000|2028|right|175||21,3,1|77,72,71,80,40,49,59,76|80|0|-6.1|-3
Obed Nkambadio|2003-02-07|23|FRA|GK|140|5000|2026|right|190||12,0,0|78,77,76,70,77,75,71,58|80|0|-4.9|-3
Adama Camara|1996-10-18|30|MLI|DM|140|3000|2026|right|180||29,1,0|62,61,72,72,75,70,84,74|74|0|0.9|0
Omar Sissoko|2006-08-18|20|FRA|ST|140|2250|2027||0|||73,72,58,68,29,67,69,65|76|1|-9.4|-2
Nhoa Sangui|2006-02-27|20|FRA|LB|140|10000|2029|left|178||26,0,0|78,55,71,76,80,64,71,80|85|0|-8|-3
Maxime Lopez|1997-12-04|29|FRA|DM|140|5000|2026|right|167||26,0,3|71,61,76,77,77,61,69,77|74|0|0.2|1
Rudy Matondo|2008-03-13|18|FRA|CM|140|20000|2027|right|180||27,2,0|72,71,81,78,73,66,67,85|88|0|-8|-3
Yoan Koré|2004-11-16|22|FRA|CB|140|2250|2026|right|187|||66,38,67,58,72,75,75,65|75|1|-7.1|0
Moses Simon|1995-07-12|31|NGA|LW|140|7000|2027|right|168||36,3,3|83,70,80,83,44,45,60,73|78|0|0.1|0
Thibault De Smet|1998-06-05|28|BEL|LB|140|1800|2026|left|183||17,0,1|73,49,65,74,69,70,72,70|70|0|0.1|0
Samir Chergui|1999-02-06|27|ALG|CB|140|3000|2027|right|185||16,1,0|61,41,66,56,77,74,73,62|72|0|-0.9|0
Pierre Lees-Melou|1993-05-25|33|FRA|DM|140|4500|2026|right|185||24,1,3|63,64,83,73,80,80,82,78|79|0|-0.8|-1
Diego Coppola|2003-12-28|22|ITA|CB|140|18000|2029|right|193||22,0,4|70,44,74,65,80,90,88,76|85|0|-7|-4
Jonathan Ikoné|1998-05-02|28|FRA|RW|140|4000|2026|left|175||23,3,1|77,70,69,78,33,41,59,70|73|0|-0.6|0
Achraf Hakimi|1998-11-04|28|MAR|RB|141|80000|2028|right|180||42,4,13|97,65,87,85,82,79,79,94|87|0|2|2
Lucas Beraldo|2003-11-24|23|BRA|CB|141|22000|2027|left|186||25,2,1|76,50,79,70,84,84,79,76|86|0|-5.3|-5
Marquinhos|1994-05-14|32|BRA|CB|141|28000|2027|right|183||36,2,0|71,55,84,76,93,83,88,79|87|0|-1|-1
Illia Zabarnyi|2002-09-01|24|UKR|CB|141|40000|2029|right|189||34,1,0|74,55,79,68,87,87,87,79|85|0|-3.2|-3
Khvicha Kvaratskhelia|2001-02-12|25|GEO|LW|141|140000|2028|both|183||48,18,10|88,92,87,95,48,68,76,89|90|0|-1.3|-1
Fabián Ruiz|1996-04-03|30|ESP|CM|141|30000|2026|left|188||36,4,5|73,80,88,87,76,77,87,87|84|0|1.1|1
Ferran Torres|2000-02-29|26|ESP|ST|141|50000|2026|right|183||52,21,3|84,91,76,84,41,81,82,80|86|0|-2.7|-3
Ousmane Dembélé|1997-05-15|29|FRA|ST|141|100000|2027|both|179||42,24,12|94,91,83,89,41,73,81,78|88|0|2.4|2
Maghnes Akliouche|2002-02-25|24|FRA|RW|141|50000|2027|left|183||42,7,10|88,82,83,89,53,66,81,82|90|0|-3.5|-7
Lucas Digne|1993-07-20|33|FRA|LB|141|6000|2027|left|178||44,0,7|76,54,87,79,83,69,75,80|80|0|-0.9|-1
Désiré Doué|2005-06-03|21|FRA|RW|141|120000|2028|right|181||43,14,10|91,85,90,91,49,63,76,86|95|0|-1.6|-5
Alessandro Longoni|2008-01-31|18|ITA|GK|141|10000|2027||0|||79,75,80,72,69,73,66,51|87|1|-9.8|-6
Vitinha|2000-02-13|26|POR|DM|141|140000|2028|right|170||53,7,10|85,80,97,91,90,79,77,92|90|0|0.4|0
Lucas Hernandez|1996-02-14|30|FRA|LB|141|18000|2027|left|184||36,0,3|82,57,75,86,81,82,81,90|82|0|-2.6|-3
Mika Godts|2005-06-07|21|BEL|LW|141|35000|2028|right|176||42,17,14|89,80,84,84,43,52,72,77|91|0|-6.2|-6
Senny Mayulu|2006-05-17|20|FRA|CM|141|40000|2026|both|183||40,6,4|72,76,92,79,75,73,81,87|90|0|-5.9|-3
Nuno Mendes|2002-06-19|24|POR|LB|141|80000|2028|left|177||44,7,7|97,67,80,93,84,71,83,90|90|0|0.9|-1
Dro Fernández|2008-01-12|18|ESP|AM|141|10000|2029|right|180||18,1,1|78,73,75,77,41,57,54,69|83|0|-8.9|0
Lucas Chevalier|2001-11-06|25|FRA|GK|141|25000|2029|right|189||25,0,0|86,83,88,71,81,84,76,61|84|0|-2|-2
Warren Zaïre-Emery|2006-03-08|20|FRA|CM|141|80000|2028|right|176||53,3,5|90,70,89,91,79,72,77,93|95|0|-3.7|-3
Matvey Safonov|1999-02-25|27|RUS|GK|141|30000|2028|right|192||25,0,1|87,84,84,75,87,81,81,67|84|0|-3.3|-3
Quentin Ndjantou|2007-07-23|19|FRA|LW|141|8000|2027|right|182||13,1,2|78,71,67,78,40,55,64,79|82|0|-8.8|-2
Willian Pacho|2001-10-16|25|ECU|CB|141|80000|2028|left|188||45,2,1|71,49,78,70,92,89,93,79|87|0|-1.4|-1
João Neves|2004-09-27|22|POR|CM|141|140000|2028|right|171||41,8,5|88,86,93,93,84,72,73,94|96|0|-2.4|-6
Charlie Cresswell|2002-08-17|24|ENG|CB|142|25000|2027|right|190|144|29,3,2|73,45,72,65,86,84,83,80|86|0|-3.7|-6
Gonçalo Oliveira|2006-07-04|20|POR|CB|142|2000|2030|left|183|||68,33,66,57,74,64,69,65|79|0|-9.8|-4
Djaoui Cissé|2004-01-31|22|FRA|CM|142|10000|2029|right|188||24,0,0|74,71,82,75,72,76,79,82|82|0|-6.2|-5
Esteban Lepaul|2000-04-18|26|FRA|ST|142|35000|2029|right|181||34,21,5|86,88,73,81,41,75,78,77|83|0|-4.1|-4
Ludovic Blas|1997-12-31|28|MTQ|RW|142|10000|2026|left|180||32,5,4|80,74,73,82,45,61,65,81|78|0|-1.7|-2
Musa Al-Taamari|1997-06-10|29|JOR|RW|142|10000|2027|left|176||36,7,10|82,74,78,79,40,50,59,78|78|0|-0.4|-1
Eliezer Mayenda|2005-05-08|21|ESP|ST|142|16000|2030|left|183||23,2,1|84,77,72,85,34,76,77,76|86|0|-7|-6
Bryan Reynolds|2001-06-28|25|USA|RB|142|3500|2029|right|189||39,2,4|71,55,73,71,75,74,79,76|73|0|-0.6|0
Nicolas Lemaître|1997-01-12|29|FRA|GK|142|700|2026|left|189|||71,67,66,57,70,66,64,48|67|0|1.8|2
Sebastian Szymański|1999-05-10|27|POL|AM|142|12000|2028|left|174||39,3,5|83,74,80,83,45,51,64,76|79|0|-1.8|-2
Aboubakar Nagida|2005-06-28|21|CMR|LB|142|7000|2028|left|176||22,0,1|80,52,73,73,78,61,67,78|81|0|-7.3|-3
Valentin Rongier|1994-12-07|32|FRA|CM|142|8000|2027|right|173||31,2,5|72,74,88,80,74,63,72,80|80|0|-0.6|-1
Boulaye Dia|1996-11-16|30|SEN|ST|142|5000|2027|right|180|73|30,2,2|84,75,68,77,33,70,76,78|76|0|0.3|0
Anthony Rouault|2001-05-29|25|FRA|CB|142|12000|2028|right|186||21,1,0|72,49,69,64,82,80,85,69|79|0|-2.7|-3
Quentin Merlin|2002-05-16|24|FRA|LB|142|15000|2028|left|174||33,1,6|82,64,83,76,77,69,70,88|81|0|-3.2|-3
Adrien Thomasson|1993-12-10|33|FRA|CM|142|4000|2028|right|175||32,3,10|70,68,88,83,70,61,68,77|78|0|-0.4|0
Brice Samba|1994-04-25|32|FRA|GK|142|7000|2028|left|187||32,0,0|84,84,82,78,79,80,81,55|82|0|-1.6|-1
Elías Legendre|2008-04-22|18|ECU|RW|142|1500|2028||179||6,0,0|70,64,64,66,31,47,50,64|77|0|-10.2|-1
Mahdi Camara|1998-06-30|28|FRA|CM|142|12000|2028|right|176||32,3,2|73,73,85,80,67,64,72,83|78|0|-1.7|-1
Abdelhamid Aït Boudlal|2006-04-16|20|MAR|CB|142|12000|2027|right|190||20,2,1|70,47,69,60,81,81,80,74|85|0|-8.7|-4
Kilian Belazzoug|2006-07-18|20|ALG|GK|142|3600|2027|right|198|||75,72,71,72,78,77,66,53|82|1|-9.3|-5
Henrick Do Marcolino|2006-03-21|20|GAB|AM|142|3600|2028||0||1,0,0|74,67,73,76,45,58,57,69|80|1|-9.1|-3
Arnaud Nordin|1998-06-17|28|FRA|RW|142|4000|2027|both|170||26,1,2|79,66,73,76,42,47,53,73|73|0|-0.3|0
Issa Soumaré|2000-10-10|26|SEN|LW|142|8000|2029|right|184||34,8,5|87,74,73,76,45,60,68,76|77|0|-2|-2
Przemysław Frankowski|1995-04-12|31|POL|RB|142|6000|2026|right|175|190|19,1,2|81,58,79,74,79,66,71,81|78|0|-0.2|0
Ayanda Sishuba|2005-02-02|21|BEL|AM|142|1000|2028|right|169|||72,63,67,73,41,44,51,57|72|0|-8.3|1
Filip Jörgensen|2002-04-16|24|DEN|GK|143|15000|2030|right|192|5|12,0,0|84,81,81,73,81,80,79,59|82|0|-4|-3
Jeyland Mitchell|2004-09-29|22|CRC|CB|143|3000|2028|right|187||7,0,0|63,40,65,63,76,71,76,72|78|0|-6.8|-3
Ismaël Doukouré|2003-07-24|23|FRA|CB|143|20000|2027|right|183||27,1,2|75,48,77,70,83,79,87,75|85|0|-5.3|-5
Sam Amo-Ameyaw|2006-07-18|20|ENG|RW|143|8000|2028|left|174||27,2,2|82,66,67,83,40,45,56,77|83|0|-8|-3
Maxi Oyedele|2004-11-07|22|POL|DM|143|5000|2029|right|183||9,1,0|63,59,72,70,78,74,79,78|79|0|-6.6|-4
Joaquín Panichelli|2002-10-07|24|ARG|ST|143|35000|2029|right|190||29,16,1|81,89,68,78,36,83,87,72|84|0|-4.4|-1
Gio Reyna|2002-11-13|24|USA|AM|143|4000|2027|right|187||23,2,1|68,72,75,75,45,66,70,77|77|0|-2.6|-2
Sebastian Nanasi|2002-05-16|24|SWE|LW|143|15000|2028|right|178||20,7,2|80,83,76,81,42,57,63,78|82|0|-3.8|-3
Miłosz Piekutowski|2006-05-08|20|POL|GK|143|600|2030|both|190|||67,63,69,63,64,60,66,41|72|0|-9.8|-1
Dário Essugo|2005-03-14|21|POR|DM|143|15000|2032|right|178|5|6,0,2|70,68,79,78,81,73,84,80|84|0|-8|-3
Mateo Del Blanco|2003-10-31|23|ARG|LB|143|5000|2027|left|170|||80,53,73,74,75,59,64,76|77|0|-4.9|-2
Genesis Antwi|2007-05-11|19|SWE|RB|143|350|2027|right|189|5||63,44,59,58,58,58,61,65|70|0|-6.9|0
Fábio Baldé|2005-07-20|21|POR|LW|143|5000|2028|right|182||17,1,1|78,71,75,74,38,54,64,78|81|0|-7.7|-4
Martial Godo|2003-03-14|23|CIV|LW|143|22000|2029|right|177||28,10,2|86,85,77,80,41,54,73,79|83|0|-5.1|-3
Pape Demba Diop|2003-09-04|23|SEN|CM|143|9000|2029|right|182||15,1,2|73,73,84,75,66,65,78,80|80|0|-4.8|-1
Diogo Sousa|2006-01-20|20|POR|DM|143|8000|2030|left|176||25,1,1|67,60,76,73,81,69,68,77|83|0|-8.2|-2
Lucas Høgsberg|2006-06-23|20|DEN|CB|143|18000|2029|right|187||28,0,0|72,49,68,68,83,81,81,72|87|0|-7.9|-5
Omari Kellyman|2005-09-15|21|ENG|AM|143|1500|2028|left|191|||66,67,71,67,35,63,69,68|73|0|-7.8|1
Tyrese Noubissie|2009-05-13|17|FRA|CM|143|2250|2027|left|188||4,0,0|62,60,72,61,59,64,66,69|77|1|-10.2|2
Samir El Mourabet|2005-10-06|21|MAR|CM|143|22000|2029|left|187||36,1,3|68,70,88,84,72,74,84,83|88|0|-6.8|-5
Jacobo Ortega|2006-05-29|20|ESP|ST|143|4050|2028||0|||72,75,62,70,28,70,72,70|78|1|-8.8|-2
Karim Coulibaly|2007-05-23|19|GER|CB|143|28000|2028|left|191||27,1,0|72,46,67,65,86,81,82,74|89|0|-7.5|-4
Oso|2003-07-09|23|ESP|LB|143|10000|2026|left|183||24,2,3|80,55,78,74,77,71,73,83|82|0|-4.5|-5
Ghianny Kodia|2007-09-03|19|FRA|RW|143|2250|2027|right|0|||74,68,66,69,34,48,50,64|77|1|-10.3|0
Conrad Harder|2005-04-07|21|DEN|ST|143|17000|2029|left|185|106|37,4,4|82,82,70,72,40,80,84,72|87|0|-6.8|-6
Deivid Washington|2005-06-05|21|BRA|ST|143|9000|2029|right|187|||80,78,62,77,33,74,77,69|82|0|-7.7|-2
Benjamin Brantlind|2008-08-15|18|SWE|AM|143|200|2027|right|183|||57,56,56,60,30,42,42,53|66|0|-5.7|4
Gessime Yassine|2005-11-22|21|MAR|RW|143|12000|2029|left|172||13,1,2|88,70,72,82,41,47,58,74|84|0|-7.6|-3
Hermann Malonga|2008-01-08|18|FRA|CB|143|2250|2027||0|||65,37,65,54,71,68,66,59|79|1|-11.5|-3
Sékou Mara|2002-07-30|24|FRA|ST|143|4000|2028|right|183||27,3,2|79,74,61,72,32,72,74,69|74|0|-2.3|1
Rasmus Nicolaisen|1997-03-16|29|DEN|CB|144|5000|2028|left|191||32,1,0|66,40,64,60,76,81,82,69|75|0|-0.2|0
Seny Koumbassa|2007-06-20|19|FRA|CB|144|5000|2029|right|194||9,1,0|66,40,63,53,75,78,74,70|82|0|-9.8|-3
Alexis Vossah|2008-03-11|18|FRA|CM|144|15000|2027|both|181||23,1,1|71,69,82,79,66,67,70,78|87|0|-8.2|-3
Julián Vignolo|2006-12-07|20|ARG|ST|144|1500|2028|right|185||13,2,0|74,68,62,61,25,67,73,67|77|0|-9.3|-3
Thomas Jørgensen|2005-09-30|21|DEN|CM|144|5000|2027|left|184||26,4,9|68,59,82,75,65,66,74,77|79|0|-7.2|-1
Santiago Hidalgo|2005-02-17|21|ARG|ST|144|6000|2028|left|174||28,4,6|78,77,71,76,31,68,67,68|80|0|-7.1|-2
Sion Oppong|2007-09-25|19|SWE|LW|144|1250|2029||0|||73,58,63,70,33,49,47,63|74|1|-10.4|0
Christ Tapé|2006-03-02|20|CIV|CB|144|2250|2028||0|||63,40,61,63,76,65,70,64|76|1|-9.8|-1
Jacen Russell-Rowe|2002-09-13|24|CAN|ST|144|3000|2028|right|183||13,1,0|73,73,67,71,28,71,73,67|73|0|-2.4|-1
Niko Sigur|2003-09-09|23|CAN|DM|144|4000|2027|right|178||5,0,0|61,63,76,67,74,69,77,79|75|0|-5|0
Aron Dønnum|1998-04-20|28|NOR|RW|144|5000|2026|left|178||28,4,4|80,67,73,78,39,52,54,71|74|0|-0.6|0
Guillaume Restes|2005-03-11|21|FRA|GK|144|18000|2027|left|188||33,0,0|84,83,84,76,78,79,86,59|90|0|-7.6|-9
Abu Francis|2001-04-27|25|GHA|CM|144|2000|2028|right|182||8,0,0|68,64,75,68,65,66,71,72|70|0|-0.1|0
Mathis Amougou|2006-01-18|20|FRA|CM|144|9000|2029|right|177|143|12,0,0|75,67,80,81,69,57,67,80|84|0|-8.4|-3
David Odogu|2006-06-03|20|GER|CB|144|5000|2028|right|191|75|3,0,0|65,37,67,54,76,77,79,62|82|0|-9.4|-3
Casper Tengstedt|2000-06-01|26|DEN|ST|144|3500|2028|right|184||23,5,0|78,75,61,67,27,70,76,67|73|0|-0.5|-1
Rafik Messali|2003-04-28|23|ALG|RB|144|1500|2027|right|177||12,0,0|74,54,62,69,70,57,62,73|72|0|-3.8|-1
Cristian Cásseres|2000-01-20|26|VEN|CM|144|9000|2026|right|176||30,2,4|71,67,82,82,67,63,73,82|77|0|-1.2|-1
Naïme Saïd Mchindra|2005-05-28|21|COM|GK|144|2250|2027|right|185|||71,73,79,66,66,67,72,49|79|1|-8.2|-4
Niklas Schmidt|1998-03-01|28|GER|CM|144|1500|2026|both|184|||65,64,72,72,62,60,67,73|69|0|-0.2|0
Ilyas Azizi|2008-04-13|18|FRA|LW|144|1250|2028|right|173||3,0,0|74,60,59,66,28,41,38,65|76|1|-9.7|0
Mathys Niflore|2007-03-02|19|FRA|GK|144|1000|2026|right|192|||71,65,66,63,66,65,60,45|76|0|-11|-3
Ismaïl Diallo|2003-08-23|23|FRA|CB|144|2250|2027||0|||58,40,64,57,74,72,77,64|75|1|-4.8|-4
Zacharie Boucher|1992-03-07|34|FRA|GK|145|250|2028|right|181|||72,70,71,63,59,68,63,46|69|0|-0.3|-1
Lucas Maronnier|2000-03-09|26|FRA|CB|145|900|2026||0|||60,35,60,54,69,67,72,61|67|1|0.4|0
Anis Ouzenadji|2006-11-04|20|FRA|CB|145|900|2027||0|||59,39,61,54,69,64,68,64|73|1|-9.9|0
Junior Diaz|2003-07-23|23|CIV|CB|145|6000|2028|right|193||20,0,1|59,44,68,60,76,81,85,69|79|0|-4.6|-2
Paolo Gozzi|2001-04-25|25|ITA|CB|145|300|2028|left|187|||53,32,53,48,66,62,66,55|62|0|1.4|1
Adrien Monfray|1990-12-20|36|FRA|CB|145|500|2027||0|||51,39,69,60,75,76,76,60|72|1|-2.4|-2
Kandet Diawara|2000-02-10|26|GUI|LW|145|400|2026|right|180|||67,58,64,64,30,47,49,64|63|0|1.5|1
Mouhamed Diop|2000-09-30|26|SEN|CM|145|900|2028||0|||63,63,71,69,58,56,62,68|66|1|0.7|1
Jérémy Le Douaron|1998-04-21|28|FRA|ST|145|5000|2028|left|189|87||75,76,65,70,33,78,79,68|74|0|-1.7|-1
Merwan Ifnaoui|1998-10-22|28|FRA|CM|145|900|2027||0|||63,61,73,66,59,56,62,69|67|1|0.5|0
Iron Gomis|1999-11-09|27|FRA|AM|145|900|2027|right|182|||64,65,69,67,32,51,59,71|67|0|0.4|0
Ismaël Boura|2000-08-14|26|COM|LB|145|4000|2026|left|173|||76,55,73,75,73,62,62,78|73|0|-1.2|-1
Antoine Mille|1997-08-14|29|FRA|CM|145|900|2028||0|||64,64,68,67,61,56,61,74|66|1|1.8|2
Renaud Ripart|1993-03-14|33|FRA|RW|145|2000|2028|right|181|||73,74,75,80,42,54,63,70|75|0|-0.9|-1
Hugo Picard|2003-05-09|23|FRA|LW|145|3000|2027|right|168|||79,73,62,74,40,45,55,70|76|0|-4.7|-3
Timothé Nkada|1999-07-20|27|FRA|ST|145|2000|2027|right|180||30,4,1|69,72,59,74,30,68,67,70|70|0|0.6|1
Alexandre Phliponeau|2000-01-26|26|FRA|DM|145|400|2027|right|180|||58,45,63,59,64,59,68,67|63|0|1.4|1
Dermane Karim|2003-12-26|23|TOG|AM|145|2500|2027|right|178||30,1,2|76,64,72,76,43,49,62,67|75|0|-3.4|-3
Patrick Beach|2003-08-06|23|AUS|GK|145|1000|2027|left|189||3,0,0|70,68,75,60,64,64,66,46|73|0|-4.1|-4
Hillel Konaté|1994-12-28|31|BFA|GK|145|900|2029||0|||73,65,74,68,71,71,68,45|71|1|1|1
Yvann Titi|2006-05-05|20|FRA|CB|145|900|2028||0|||57,30,58,52,68,67,72,66|72|1|-10|1
Maxime Dupé|1993-03-04|33|FRA|GK|146|700|2027|right|188||10,0,0|75,74,72,67,70,68,66,48|72|0|0.5|1
Saïdou Sow|2002-07-04|24|GUI|CB|146|3000|2028|right|187|||64,39,69,56,76,73,73,70|73|0|-3.3|1
Lucas Perrin|1998-11-19|28|FRA|CB|146|2000|2026|right|188|||60,37,60,59,75,70,73,63|70|0|-0.6|0
Antoine Joujou|2003-03-12|23|FRA|LW|146|2000|2027|right|189||23,3,1|70,66,64,76,34,63,70,68|72|0|-3.6|0
Johann Lepenant|2002-10-22|24|FRA|DM|146|7000|2028|right|176||27,0,1|64,65,76,78,77,68,79,79|77|0|-2.8|0
Killian Corredor|2000-11-04|26|FRA|ST|146|900|2028||0|||66,69,60,64,30,69,64,65|67|1|0.4|0
Fodé Doucouré|2001-02-03|25|MLI|RB|146|2000|2026|right|172||26,3,1|73,59,69,72,71,57,54,75|70|0|0.3|0
Lamine Diack|2000-11-15|26|SEN|DM|146|300|2028|right|186|||52,49,60,59,64,61,65,65|62|0|1.8|1
Alexis Mirbach|2005-03-04|21|FRA|GK|146|50|2029|right|192|||55,52,58,48,54,59,54,40|62|0|-2.6|1
Dehmaine Tabibou|2005-04-17|21|FRA|CM|146|5000|2029|left|183||27,1,0|59,70,76,77,70,64,77,78|81|0|-7|-3
Fabien Centonze|1996-01-16|30|FRA|RB|146|1000|2026|right|182||15,3,0|70,53,64,68,70,63,65,73|68|0|1.6|2
Louis Leroux|2006-01-23|20|FRA|AM|146|10000|2029|left|184||23,1,1|84,69,76,80,44,63,71,78|84|0|-8|-2
Mathieu Cafaro|1997-03-25|29|FRA|RW|146|1500|2026|right|175||10,0,0|78,68,63,68,34,40,58,67|69|0|1.3|1
Wilitty Younoussa|2001-09-09|25|CMR|DM|146|600|2027|right|174|||55,49,71,71,62,52,65,68|65|0|1.1|1
Frédéric Guilbert|1994-12-24|32|FRA|RB|146|800|2027|right|178||8,0,0|70,50,69,69,71,59,63,73|69|0|1.1|1
Ryad Hachem|1998-05-26|28|FRA|CM|146|900|2028||0|||62,60,71,69,62,54,67,66|66|1|0.6|1
Thomas Robinet|1996-08-18|30|FRA|ST|146|500|2027|right|180|||64,69,53,67,22,62,62,61|65|0|2|2
Ibrahima Sissoko|1997-10-27|29|MLI|DM|146|2000|2027|right|193||16,0,0|56,55,67,62,72,76,85,71|70|0|1.2|1
Ignatius Ganago|1999-02-16|27|CMR|ST|146|2000|2026|right|176||13,3,1|80,70,59,74,34,62,63,67|70|0|0.1|0
Balthazar Pierret|2000-05-15|26|FRA|DM|146|900|2029|left|186||4,0,0|49,51,70,62,67,65,73,69|67|0|0.5|0
Sacha Ziani|2003-08-07|23|FRA|DM|146|900|2026|right|168|||63,57,68,76,69,50,59,68|70|1|-4.1|1
Sékou Doucouré|2005-04-26|21|MLI|CB|146|150|2028|right|187||1,0,0|49,25,51,46,62,59,62,51|66|0|-5|1
Amin Cherni|2001-07-07|25|TUN|LW|146|3500|2027|left|181||34,0,4|79,63,74,77,40,54,61,72|73|0|-0.7|0
Tylel Tati|2008-01-19|18|FRA|CB|146|25000|2029|left|192||20,0,0|62,43,65,65,83,89,75,73|90|0|-7.7|-5
Kelvin Amian|1998-02-08|28|FRA|RB|146|2000|2027|right|180||23,0,1|75,56,67,71,67,62,66,78|70|0|0.3|0
Mamour Ndiaye|2005-10-22|21|SEN|GK|147|1200|2026|right|190|||74,69,69,62,69,64,66,49|74|0|-8.5|-1
Strahinja Stojković|2007-03-08|19|SRB|RB|147|500|2028|right|188|||65,41,63,62,61,60,56,61|70|1|-7.8|0
Mahmoud Jaber|1999-10-05|27|ISR|DM|147|1800|2028|right|182|||62,56,72,65,72,63,73,70|70|0|-0.5|-1
Maxime Bernauer|1998-07-01|28|FRA|CB|147|1800|2026|right|185|||65,38,64,59,75,72,64,66|70|0|-0.9|-1
Irvin Cardona|1997-08-08|29|MLT|RW|147|2500|2027|right|185|||74,67,70,75,42,53,57,69|71|0|0.2|1
Thierno Ballo|2002-01-02|24|AUT|LW|147|6000|2029|right|172||6,0,1|83,67,75,78,43,48,62,69|77|0|-3.4|-3
Jakob Breum|2003-11-17|23|DEN|AM|147|5000|2029|right|178||37,6,7|77,74,79,73,46,57,59,69|77|0|-4|-1
Ben Old|2002-08-13|24|NZL|LB|147|1800|2027|left|173||3,0,0|74,46,68,67,74,56,64,66|72|0|-2.2|0
João Ferreira|2001-03-22|25|POR|RB|147|3000|2028|right|185|||77,54,66,69,74,72,75,73|72|0|-1.2|-1
Áron Csongvai|2000-10-31|26|HUN|DM|147|1500|2026|right|186||4,1,0|57,57,69,62,70,71,73,72|69|0|0.2|0
Chico Lamba|2003-03-10|23|POR|CB|147|4000|2028|right|190|||61,39,60,60,79,75,76,71|76|0|-5.2|-1
Tamar Svetlin|2001-07-30|25|SLO|DM|147|2500|2028|right|177|||64,63,70,71,72,66,78,73|71|0|-0.7|-1
Joshua Duffus|2004-12-15|22|ENG|AM|147|500|2026||0|||65,60,64,68,39,49,53,67|67|0|-6.3|2
Sohaib Naïr|2002-04-23|24|ALG|CB|147|2000|2026|right|186|||62,38,65,55,73,72,77,64|74|0|-3.1|-4
Augustine Boakye|2000-11-03|26|GHA|RW|147|4000|2027|left|178|||76,70,73,76,39,50,57,74|73|0|-1.3|-1
Zuriko Davitashvili|2001-02-15|25|GEO|LW|147|12000|2027|right|175|||81,70,79,84,41,55,63,79|78|0|-2.8|-2
Kévin Pedro|2006-02-21|20|DRC|RB|147|100|2029|right|183|||60,38,53,53,56,49,51,58|63|0|-3.9|1
Julien Le Cardinal|1997-08-03|29|FRA|CB|147|1500|2027|right|184||5,1,0|62,40,57,64,72,72,72,65|69|0|0.8|1
Gautier Larsonneur|1997-02-23|29|FRA|GK|147|3000|2027|right|181|||79,75,75,64,67,73,74,53|74|0|-0.2|0
Nadir El Jamali|2007-04-17|19|FRA|CM|147|500|2028||0|||57,51,67,63,54,48,60,67|70|1|-7.8|0
Marten Paalberg|2008-10-08|18|EST|ST|147|700|2027|both|188|||59,62,52,66,23,65,66,57|73|0|-8.5|0
Lassana Traoré|2007-05-06|19|SEN|CB|147|500|2029||0|||56,33,55,49,66,62,61,56|70|1|-8.1|0
Lucas Lavallée|2003-01-01|23|FRA|GK|147|900|2027||0|||70,69,68,64,69,66,66,50|70|1|-4.1|1
Jonathan Fischer|2001-11-09|25|DEN|GK|148|2000|2028|left|198||27,0,0|76,71,71,60,77,71,62,47|72|0|-0|0
Maxime Colin|1991-11-15|35|FRA|RB|148|250|2026|right|180||22,0,0|65,48,64,67,76,59,67,62|68|0|-0.1|0
Florian Miguel|1996-09-01|30|FRA|LB|148|1000|2027|left|179|||72,52,66,65,69,66,64,72|68|0|1|1
Urie-Michel Mboula|2003-04-30|23|GAB|CB|148|900|2027|left|185||14,0,0|58,36,62,57,71,65,69,57|70|0|-4|0
Jean Ruiz|1998-04-06|28|FRA|CB|148|405|2026||0|||58,36,54,54,65,66,66,56|63|1|1.4|1
Nampalys Mendy|1992-06-23|34|SEN|DM|148|700|2027|right|168||1,0,0|56,61,76,73,74,60,69,70|71|0|-1.3|-1
Ibou Sané|2005-03-28|21|SEN|ST|148|300|2027|right|179||16,1,2|63,64,54,59,24,60,58,54|68|0|-6.3|1
Jessy Deminguet|1998-01-07|28|FRA|CM|148|2000|2027|left|178||31,2,1|62,64,75,73,65,56,67,72|70|0|0.5|1
Giorgi Abuashvili|2003-02-08|23|GEO|LW|148|1000|2026|right|175||23,2,0|69,60,67,73,36,45,58,60|70|0|-3.5|-1
Téji Savanier|1991-12-22|35|FRA|AM|148|9000|2026|right|172|||77,83,87,90,59,56,71,74|84|0|-7|-7
Pape Moussa Fall|2004-07-04|22|SEN|ST|148|3500|2028|right|203||27,11,1|67,75,62,70,29,82,79,67|79|0|-6.1|-4
Alpha Touré|2006-01-25|20|SEN|DM|148|5000|2027|left|180||30,0,1|59,58,76,71,75,69,71,79|80|0|-8.4|-1
Joseph Mangondo|2005-08-06|21|FRA|ST|148|50|2027|left|185|||54,58,41,48,18,47,53,50|60|0|-1.4|2
Believe Munongo|2009-11-23|17|FRA|CM|148|10000|2026|both|191||11,0,0|66,67,78,75,65,76,70,73|84|0|-9.2|1
Morgan Bokele|2004-03-13|22|CMR|LW|148|405|2027|right|175||10,0,0|68,60,61,65,31,38,49,59|67|1|-5.9|0
Jahyann Pandore|2007-11-25|19|FRA|CM|148|225|2027|right|178||4,1,0|54,47,66,62,47,43,48,63|67|1|-6.1|3
Nathan Mbala|2008-02-19|18|DRC|ST|148|4500|2028|left|179||13,2,2|73,76,56,71,25,60,63,68|79|0|-9.9|0
Diego Duarte|2006-05-03|20|LUX|CM|148|405|2026||0|||61,59,62,64,58,54,55,68|70|1|-7.4|0
Tahirys dos Santos|2006-06-30|20|FRA|LB|148|405|2026||0|||68,43,58,66,61,59,50,59|70|1|-7.1|1
Hamza Kadamani|2009-09-13|17|LUX|ST|148|225|2026||0|||56,61,47,53,18,50,46,52|67|1|-5.6|4
Ousmane Ba|2002-06-06|24|SEN|GK|148|100|2026|right|187|||60,63,56,60,55,54,57,38|61|0|-0|0
Cristian Devenish|2001-01-25|25|COL|CB|148|800|2027|right|192||26,0,0|55,41,60,53,68,71,70,61|66|0|1.2|1
Pape Sy|1997-05-02|29|SEN|GK|148|600|2026|right|206||8,0,0|63,63,73,62,70,68,64,50|67|0|2.2|2
Bouna Sarr|1992-01-31|34|SEN|RB|148|350|2027|right|178||12,0,0|67,49,68,73,68,65,66,72|68|0|-0.2|0
Idris Mohamed|2003-11-25|23|COM|CB|148|350|2026|right|196|||50,27,55,51,63,66,73,54|66|0|-3.7|0
Tom Ritzy Hülsmann|2004-04-11|22|GER|GK|149|1500|2030|right|205|||70,68,71,67,82,68,63,49|76|0|-6.7|-3
Joseph Okumu|1997-05-26|29|KEN|CB|149|9000|2027|right|190|||64,45,66,67,82,78,82,70|77|0|-1.6|-1
Théo Leoni|2000-04-21|26|BEL|CM|149|3000|2029|left|174|||70,67,74,75,67,55,62,78|72|0|-0.7|-1
Yaya Fofana|2004-06-12|22|CIV|CM|149|150|2028|right|180|||50,49,65,59,53,47,58,59|63|0|-3.6|1
Mohamed Daramy|2002-01-07|24|DEN|LW|149|3000|2027|right|180|||76,70,65,76,36,51,53,70|75|0|-2.7|-1
Youssef El Kachati|1999-11-09|27|MAR|ST|149|650|2027|right|185||22,3,3|67,67,56,63,20,65,66,59|65|0|1.4|2
Amine Salama|2000-07-18|26|FRA|ST|149|1000|2026|right|192||8,0,1|68,69,58,63,24,68,66,72|67|0|0.8|1
Edin Omeragić|2002-03-20|24|SUI|GK|149|675|2028||0|||67,70,67,59,69,69,65,44|68|1|-1.8|0
Alexis Sauvage|1991-10-30|35|FRA|GK|149|375|2028||0|||74,69,73,63,74,67,66,53|71|1|-1.3|-1
Hafiz Umar Ibrahim|2005-12-20|21|NGA|ST|149|800|2027|left|190|||69,68,55,62,26,64,66,62|71|0|-8.3|1
Jean-Tryfose Mambuku|2008-07-08|18|ITA|CB|149|375|2028||0|||55,32,54,51,65,57,55,52|71|1|-7.5|1
Samuel Kotto|2003-09-03|23|CMR|CB|149|675|2029|left|190||12,0,1|60,33,61,54,68,70,65,61|68|1|-4.2|-1
Mory Gbane|2000-12-25|26|CIV|DM|149|4000|2028|right|188|||66,58,76,67,70,78,82,80|73|0|-1.4|-1
Daouda Guindo|2002-10-14|24|MLI|LB|149|4500|2030|left|183||25,1,1|76,54,71,69,77,70,67,79|76|0|-2.6|-1
Elie N'Tamon|2004-04-22|22|CIV|CB|149|675|2026||0|||54,30,63,56,70,65,67,58|69|1|-7|2
John Patrick|2003-09-24|23|IRL|CM|149|800|2028|right|192|||64,59,70,65,61,67,67,68|71|0|-3.9|0
Armel Zohouri|2001-04-05|25|CIV|CB|149|675|2026||0|||56,32,60,52,67,71,70,57|66|1|0.4|0
Ike Orazi|2007-06-11|19|IRL|LW|149|75|2029|right|176|||57,47,54,56,23,30,33,54|60|0|-3.4|4
Ange Martial Tia|2006-11-20|20|MLI|AM|149|675|2029|right|178|||62,63,63,68,41,46,52,67|70|1|-8.6|3
Soumaïla Sylla|2004-03-15|22|GUI|GK|149|50|2028|right|0|||57,55,56,53,55,50,54,34|60|0|-1.9|1
Sambou Soumano|2001-01-03|25|SEN|ST|149|3500|2029|right|182||31,4,2|78,73,64,75,33,68,71,68|73|0|-0.3|-1
Abdellah Baallal|2004-11-07|22|MAR|AM|150|50|2026|right|0|||51,50,57,55,22,40,48,51|58|0|-0.7|4
Andy Pelmard|2000-03-12|26|MAD|CB|150|2000|2026|right|183|||64,42,64,59,76,68,70,62|71|0|-1|-1
Florian Bianchini|2001-06-25|25|FRA|ST|150|225|2026||0|26||61,64,51,56,25,55,63,54|60|1|2.3|2
Yuliwes Bellache|2002-12-15|24|ALG|CM|150|150|2028||173|||61,50,59,64,53,42,50,66|62|0|-0.1|1
Luís Semedo|2003-08-11|23|POR|ST|150|600|2027|right|192||21,3,0|70,64,54,58,25,72,69,65|67|0|-3.3|1
Junior Sambia|1996-09-07|30|CTA|RB|150|2000|2028|right|185|||72,57,74,67,71,67,75,77|72|0|-0.4|-1
Maïdine Douane|2002-08-23|24|ALG|LW|150|200|2026|right|0|||64,58,57,62,27,38,45,57|62|0|-0.6|3
Vital Nsimba|1993-07-08|33|COD|LB|150|2000|2028|left|169|||72,58,75,79,79,56,63,79|75|0|-1.3|-1
Massamba Ndiaye|2001-10-08|25|SEN|GK|150|500|2026||202|||65,64,69,58,71,61,66,47|66|0|1.2|1
Yoann Salmier|1992-11-21|34|GUF|CB|150|1500|2027|right|188|||56,43,71,65,80,73,83,62|75|0|-3.2|-3
Adrien Hunou|1994-01-19|32|FRA|ST|150|300|2026|right|179|||65,70,57,65,25,56,63,60|65|0|1.2|1
Rominigue Kouamé|1996-12-17|30|MLI|CM|150|2000|2029|left|177|||70,63,74,77,69,62,66,73|72|0|-0.4|-1
Théo Guivarch|1995-11-17|31|FRA|GK|150|300|2027|right|195|||67,66,64,59,71,67,59,44|66|0|2|2
Kenji-Van Boto|1996-03-07|30|MAD|LB|150|500|2029|left|183|||62,49,70,67,64,59,62,72|65|0|1.4|2
Enzo Basilio|1994-10-03|32|FRA|GK|151|800|2027|right|187|||74,71,69,72,70,72,69,51|71|0|0|0
Nehemiah Fernandez|2004-12-11|22|CGO|CB|151|250|2028|right|184|||59,33,48,47,66,59,63,58|64|0|-5.6|4
Pape Meïssa Ba|1997-07-04|29|SEN|ST|151|360|2027|right|186|||67,63,52,61,21,67,59,58|63|1|2.5|2
Ilyes Housni|2005-05-14|21|MAR|ST|151|1500|2028|right|172|||76,70,60,71,28,58,59,68|76|0|-7.9|-3
Adrian Dabasse|1993-07-27|33|FRA|ST|151|200|2028||0|||62,67,57,66,21,62,69,53|65|1|1.5|1
Sidi Cissé|2003-02-06|23|FRA|CM|151|360|2027||0|||55,60,64,66,57,55,60,66|67|1|-3.4|-1
El Hadary Raheriniaina|2006-08-19|20|MAD|ST|151|360|2027||0|140||65,60,56,63,23,62,58,57|67|1|-7|2
Nicolas Saint-Ruf|1992-10-24|34|GLP|CB|151|300|2026|right|186|||51,35,60,61,74,66,69,53|68|0|-0.8|-1
Mamadou Fofana|2000-09-17|26|MTN|CM|151|300|2029|right|177|||58,54,67,61,58,49,56,63|61|0|2|2
Thierno Baldé|2002-06-10|24|FRA|RB|151|4000|2026|right|182|||75,55,70,75,73,61,70,80|76|0|-3|-2
Elydjah Mendy|2000-03-14|26|GNB|CB|151|360|2028||0|||51,31,53,55,67,62,67,61|63|1|1.1|1
Logan Ndenbe|2000-02-09|26|BEL|LB|151|2000|2028|left|174|||73,48,68,69,71,56,61,78|70|0|-0.4|0
Jérémy Gelin|1997-04-24|29|FRA|DM|151|800|2028|right|183|||54,53,70,63,65,65,72,69|66|0|1.4|2
Noam Obougou|2006-03-15|20|FRA|ST|151|1000|2027||0|131|5,1,0|68,68,59,65,28,59,69,58|74|0|-9.5|-1
Geoffrey Lembet|1988-09-23|38|CTA|GK|151|75|2028|left|186|||66,70,62,57,62,66,65,46|65|0|0.6|0
Nordine Kandil|2001-10-31|25|MAR|LW|151|900|2026|left|167|||74,60,66,69,32,33,47,67|67|0|0.4|0
Joël-Emmanuel Coulibaly|2007-05-11|19|FRA|CM|151|200|2027|right|0|||59,50,63,57,52,44,49,62|65|1|-5.9|4
Mathieu Michel|1991-09-04|35|FRA|GK|152|400|2028|right|189|||73,72,73,69,69,68,65,50|72|0|-1.7|-2
Naoufel El Hannach|2006-12-07|20|MAR|CB|152|1200|2027|right|183|141||66,38,63,53,72,58,69,65|75|0|-9.9|-1
Florian Tardieu|1992-04-22|34|FRA|CM|152|500|2029|right|181|||59,65,76,77,62,61,66,67|70|0|-1.3|-1
Yaël Mouanga|2005-07-23|21|FRA|CB|152|315|2027|right|183|||51,29,53,49,66,63,64,56|68|1|-7|0
Laciné Megnan-Pavé|2010-03-07|16|FRA|ST|152|175|2028||0|||57,55,46,50,18,52,43,50|63|1|-4.5|6
Yassine Benhattab|2002-11-18|24|FRA|RW|152|315|2027|left|170||10,0,0|66,59,60,64,29,35,40,61|63|1|-0.4|2
Mamadou Camara|2001-02-07|25|MLI|ST|152|500|2027|right|184|||65,64,56,62,27,66,69,63|64|0|1.2|1
Julien Laporte|1993-11-04|33|FRA|CB|152|2000|2029|right|185|||61,43,75,65,80,73,78,64|76|0|-1.8|-2
Théo Sainte-Luce|1998-10-20|28|FRA|LB|152|1000|2026|left|176|||74,45,65,66,64,59,62,74|67|0|0.4|0
Nicolas Pays|2003-07-07|23|FRA|RW|152|700|2029|left|177|||71,61,60,69,30,44,51,66|67|0|-4|2
Nordan Mukiele|2006-02-12|20|FRA|RW|152|1000|2027|right|184|142|8,1,0|68,63,67,67,27,52,51,68|72|0|-9.5|0
Axel Gueguin|2005-03-24|21|FRA|RW|152|150|2026|left|172|||61,55,51,63,30,34,41,60|63|0|-4.4|3
Wilfried Ndollo Bille|2005-04-15|21|CMR|RB|152|315|2028|right|172|||66,42,60,58,60,50,54,70|65|1|-6.4|3
Daylam Meddah|2002-10-06|24|FRA|CB|152|150|2028|right|187|||51,27,47,48,62,61,64,50|60|0|-0.7|1
Yanis Zouaoui|1998-04-28|28|FRA|LB|152|2500|2026|left|183||30,1,1|73,49,70,69,72,71,72,75|71|0|-0.1|0
Simon Ngapandouetnbu|2003-04-12|23|CMR|GK|152|300|2026|right|186|||65,61,67,58,61,65,56,47|65|0|-3.8|2
Théo Chennahi|2005-02-06|21|FRA|CM|152|315|2027|right|182|||57,57,65,59,60,51,65,61|68|1|-6.3|1
Viktor Džodić|2006-11-15|20|SRB|GK|152|315|2028||0|||67,64,60,52,61,60,60,41|68|1|-7.8|1
Alpha Sissoko|1997-03-07|29|FRA|RB|152|800|2026|right|178|||67,47,61,67,69,55,62,72|66|0|1.5|2
Everson Junior|2003-11-07|23|FRA|CM|152|315|2029||0|||58,56,64,63,58,49,57,70|67|1|-3.6|0
Alexandre Olliero|1996-02-15|30|FRA|GK|153|150|2028|right|193|||67,56,63,56,65,58,58,42|62|0|2.4|2
Moussa Djitté|1999-10-04|27|SEN|ST|153|1400|2026|right|180|||73,71,59,65,28,67,63,67|68|0|0.1|1
Farouq Limouri|2003-03-15|23|NED|CB|153|338|2028||0|||53,35,57,50,65,67,63,57|64|1|-4|3
Clément Vidal|2000-06-18|26|FRA|CB|153|1500|2026|right|181|||62,35,64,58,73,67,73,66|69|0|-0.7|0
Yohann Magnin|1997-06-21|29|FRA|DM|153|2000|2028|right|183|||64,59,69,73,68,66,76,78|70|0|0.7|1
Lucas Bernadou|2000-09-24|26|FRA|CM|153|750|2028|right|178|||61,55,70,70,61,54,62,68|66|0|0.8|0
Baptiste Mouazan|2001-09-27|25|FRA|CM|153|500|2028|right|174|||57,56,68,71,59,49,58,65|64|0|1.1|1
Mamady Bangré|2001-06-15|25|BFA|RW|153|400|2026|left|171|||67,60,60,66,33,36,46,57|63|0|1.6|1
Ugo Bonnet|1993-09-17|33|FRA|ST|153|188|2026|right|180|||60,69,60,64,23,59,65,54|64|1|1.5|2
Mael Corboz|1994-09-06|32|USA|CM|153|338|2027||0|||58,57,71,68,64,52,60,65|65|1|1.3|2
Bobby Allain|1991-11-28|35|FRA|GK|153|300|2027|right|185|||73,68,74,64,64,73,66,49|70|0|-1.5|-1
Leonardo Cerri|2003-03-04|23|ITA|ST|153|800|2028|both|198|||63,66,55,62,23,75,76,64|68|0|-3.9|3
Owen Kouassi|2003-04-15|23|CIV|RB|153|338|2028|right|187|74|5,0,0|61,47,59,62,64,62,64,66|67|1|-3.5|-2
Ange-Loïc N'Gatta|2003-12-11|23|CIV|RB|153|338|2027|right|175|||63,43,63,64,63,47,56,64|67|1|-3.4|-1
Dillon Hoogewerf|2003-02-27|23|NED|ST|153|338|2026||0|||64,63,51,62,26,63,65,58|63|1|-3.7|4
Théo Borne|2002-07-15|24|FRA|GK|153|338|2026||0|||64,67,64,53,65,67,58,46|66|1|-1.1|0
Matthéo Xantippe|2002-04-11|24|FRA|CB|153|338|2026||0|||55,36,52,50,68,60,63,54|66|1|-1.1|-2
Samba Lélé Diba|2003-12-24|23|SEN|DM|153|338|2027|right|195|||49,51,60,62,62,71,72,63|64|1|-3.5|1
Yvann Maçon|1998-10-01|28|GLP|RB|153|800|2026|right|176||10,0,0|69,47,61,73,63,60,54,77|66|0|0.9|1
Ousmane Touré|2005-02-18|21|FRA|CB|154|500|2027|right|187|134|1,0,0|65,35,54,48,67,63,64,62|71|0|-7.9|-1
Bram Lagae|2004-01-14|22|BEL|CB|154|500|2027|left|183|||60,30,57,52,71,56,65,56|68|0|-6.6|0
Khalil Ayari|2005-02-02|21|TUN|RW|154|225|2026|left|174|||64,54,55,64,29,37,44,61|67|1|-5.3|-1
Gaëtan Robail|1994-01-09|32|FRA|LW|154|700|2028|right|182|||72,67,64,72,33,51,58,67|69|0|0.3|0
Adrien Lebeau|1999-07-08|27|FRA|AM|154|300|2027|right|175|||65,57,63,65,35,43,46,58|61|0|2.1|2
Yegor Prutsev|2002-12-23|24|RUS|AM|154|1500|2029|right|181|||67,62,70,77,38,52,56,65|72|0|-2.3|-2
Steven Nzonzi|1988-12-15|38|FRA|DM|154|900|2028|right|196|||44,60,83,70,73,82,88,63|74|0|-2.5|-2
Maxence Prévot|1997-04-09|29|FRA|GK|154|300|2027|right|187||9,0,0|67,64,64,59,59,60,58,44|64|0|2.9|3
Victor Mayela|2004-04-22|22|COD|CB|154|200|2027|left|187|||51,32,52,53,63,62,60,57|63|0|-4.7|2
Lenny Vallier|1999-04-24|27|FRA|LB|154|500|2027|left|178||14,0,0|63,44,64,66,65,52,61,67|64|0|1.7|1
Franck Atoen|2006-07-21|20|CMR|DM|154|225|2026|right|174|||52,46,61,61,61,47,53,64|65|1|-5.9|3
Opa Sanganté|1991-02-01|35|GNB|CB|154|125|2027||0|||47,33,65,57,69,65,65,52|65|1|-0.6|-1
Allan Linguet|1999-08-17|27|FRA|CB|154|225|2026||0|||55,27,49,50,64,60,66,54|61|1|1.8|1
Abner|1996-05-30|30|BRA|LB|154|600|2028|left|180|||69,50,62,66,69,58,64,66|66|0|1|1
Maedine Makhloufi|2005-02-18|21|FRA|LB|154|225|2028|left|183|||61,40,59,60,59,55,58,66|66|1|-5.6|1
Moha Ramos|2000-04-13|26|ESP|GK|154|25|2028|right|189|||58,52,59,48,50,56,52,38|55|0|4.1|4
M'Baye Niang|1994-12-19|32|SEN|ST|154|800|2028|right|188||26,4,2|71,69,63,68,23,72,75,64|69|0|0.8|1
Théo Magnin|2003-08-09|23|SUI|RB|155|450|2026|right|171||5,0,0|73,46,61,63,60,49,52,69|67|1|-3.3|0
Matthieu Huard|1998-05-09|28|FRA|CB|155|450|2027||0|||54,34,54,52,67,65,67,63|64|1|1.1|1
Elyaz Zidane|2005-12-26|21|FRA|CB|155|450|2028||0|||53,36,56,47,67,66,65,63|68|1|-8|2
Josué Escartin|2003-03-21|23|FRA|CB|155|150|2028|right|193|||48,27,53,47,61,61,64,50|63|0|-3.1|0
Bradley Danger|1998-01-29|28|FRA|CB|155|450|2027||0|||59,32,59,48,66,62,71,60|64|1|0.8|1
Damien Durand|1995-09-16|31|FRA|ST|155|450|2027||0|||65,68,59,68,24,63,65,60|66|1|1.6|1
Guillaume Trani|1997-12-17|29|FRA|CM|155|450|2028||0|||56,58,66,70,56,54,64,66|63|1|2.4|3
Saîf-Eddine Khaoui|1995-04-27|31|TUN|AM|155|2000|2026|left|180|||67,69,78,73,42,58,65,73|73|0|-0.1|-1
Kémo Cissé|1996-12-15|30|FRA|ST|155|450|2028||0|||66,64,55,65,23,70,65,63|65|1|1.8|1
Mahamadou Diawara|2005-02-17|21|FRA|CM|155|1000|2027|left|187|136|8,0,0|57,60,70,71,59,62,68,70|74|0|-7.8|-2
Gaëtan Poussin|1999-01-13|27|FRA|GK|155|1500|2029|right|186|||72,69,73,67,68,74,71,50|71|0|-0.4|0
Samuel Renel|2001-11-03|25|MTQ|CM|155|450|2028||0|||62,58,66,65,57,53,60,69|63|1|1.4|2
Islam Halifa|2004-12-20|22|FRA|CM|155|450|2028||0|||57,59,68,65,59,53,59,64|70|1|-6.1|-3
Dylan Durivaux|2001-06-18|25|FRA|CB|155|450|2026||0|||51,31,60,50,68,59,71,60|64|1|0.9|1
Idrissa Sabaly|2007-11-23|19|FRA|DM|155|250|2029|left|190|143|1,0,0|47,43,59,59,60,62,62,57|67|1|-6.2|2
Jovany Ikanga|2002-03-24|24|FRA|ST|155|450|2028||0|||63,63,59,66,23,64,64,57|64|1|-1|3
Pierre Lemonnier|1993-07-06|33|FRA|CB|155|250|2028||0|||49,36,58,50,71,70,69,54|66|1|0.6|1
Leonardo Buta|2002-06-05|24|POR|LB|155|1000|2026|left|182||4,0,0|68,44,67,64,69,59,62,72|68|0|-1.8|3
Godson Kyeremeh|2000-06-14|26|FRA|RW|155|500|2026|right|177||13,1,1|71,64,56,65,30,40,49,63|64|0|1.6|1
Côme Bianay Balcot|2005-05-13|21|FRA|RB|155|200|2026|right|188|81||58,39,58,58,59,63,64,64|65|0|-5.1|2
Kévin Cabral|1999-07-10|27|FRA|LW|155|450|2027|right|185|||66,61,62,65,29,50,56,64|63|1|1.3|2
Brice Maubleu|1989-12-01|37|FRA|GK|156|150|2027|right|192|||67,69,68,64,72,64,60,50|68|0|-0.8|-1
Tom Pouilly|2003-06-18|23|FRA|RB|156|135|2027|right|180|||59,41,55,58,59,51,52,63|63|1|-2.2|0
Lorenzo Rajot|1997-10-13|29|FRA|CM|156|135|2028||0|||53,49,62,61,49,49,57,64|58|1|4|4
Cheikh Fall|2004-02-25|22|SEN|CM|156|135|2027|right|177|||55,53,63,59,51,42,51,62|61|1|-3.5|4
Hacène Benali|1999-10-14|27|ALG|ST|156|135|2029||0|||61,60,52,54,20,54,58,55|58|1|3|3
Alexis Lefebvre|2003-05-21|23|FRA|RW|156|250|2028|right|166|||69,56,58,63,22,25,38,59|62|0|-3.4|3
Royce Openda|2002-04-21|24|GAB|LW|156|50|2028|right|0|||59,49,54,53,28,33,46,54|56|0|2|4
Bilal Brahimi|2000-03-28|26|FRA|RW|156|1000|2028|left|175||14,4,2|75,67,67,64,31,43,52,64|67|0|0.7|1
Jérémy Sebas|2003-04-14|23|MTQ|ST|156|600|2028|right|187|||69,62,56,65,27,71,69,61|67|0|-3.9|3
Tom Saettel|2005-06-19|21|FRA|LW|156|100|2029|right|0|||61,54,54,57,28,37,43,48|60|0|-3.2|4
Jessy Benet|1995-06-24|31|FRA|CM|156|1000|2027|right|186|||62,66,74,71,62,65,70,72|70|0|0.3|0
Rony Mimb Baheng|2005-04-22|21|CMR|CB|156|300|2026|left|188|||51,30,50,48,66,61,65,57|67|0|-6.6|0
Anthony Briançon|1994-11-29|32|FRA|CB|156|400|2026|right|185|||53,37,60,61,72,64,69,62|67|0|0.2|0
Quentin Daubin|1995-07-03|31|FRA|CM|156|300|2028|right|183|||58,57,67,70,59,56,65,64|64|0|1.8|2
Luan Gadegbeku|2007-03-13|19|FRA|CM|156|75|2027||0|147||54,42,59,55,46,38,42,56|63|1|-3.1|3
Gaëtan Paquiez|1994-02-15|32|FRA|RB|156|500|2027|right|182|||67,48,67,65,71,62,65,68|67|0|0.4|1
Esteban Salles|1994-03-02|32|FRA|GK|156|135|2027||0|||66,62,65,57,64,59,61,45|64|1|1.8|1
Mathys Tourraine|2001-01-01|25|MAR|CB|156|135|2028||0|||52,29,53,47,61,57,63,54|58|1|2.4|3
Axel Bamba|1999-07-06|27|CIV|CB|156|135|2027||0|||49,33,51,51,61,61,60,54|58|1|2.4|3
Kyllian Gasnier|2002-06-30|24|FRA|CM|156|135|2027||0|||55,51,63,59,51,47,59,60|59|1|-0.1|4
Akim Abdallah|1997-08-18|29|COM|LB|156|600|2026|left|170|||71,48,61,65,65,48,53,69|65|0|2.2|2
Mickaël Barreto|1991-01-18|35|FRA|AM|157|400|2028|right|175|||59,66,75,77,41,50,57,58|70|0|-2|-2
Quentin Bernard|1989-07-07|37|FRA|LB|157|350|2028|left|184|||57,53,76,72,77,66,69,65|70|0|-1.5|-2
Ben-Chayeel Hamada|2003-05-05|23|COM|CM|157|158|2028||0|||56,53,59,62,56,50,56,64|61|1|-2.8|3
Paul Bellon|1997-06-04|29|FRA|CB|157|1000|2027|left|189|||60,34,58,56,71,66,70,65|67|0|1.4|1
Yanis Barka|1998-04-18|28|FRA|ST|157|158|2028||0|||59,60,52,60,18,58,56,59|59|1|2.6|2
Júlio Tavares|1988-11-19|38|CPV|ST|157|500|2029|both|187|||57,78,67,68,37,74,76,53|71|0|-1.6|-2
Jordan Marié|1991-09-29|35|FRA|CM|157|450|2029|right|177|||54,64,80,70,65,55,69,69|70|0|-2|-2
Paul Delecroix|1988-10-14|38|FRA|GK|157|150|2029|right|184|||70,71,68,61,65,65,63,47|68|0|-0.8|-1
Adel Lembezat|1998-04-02|28|FRA|CM|157|158|2027||0|||52,52,61,62,53,47,55,65|58|1|2.8|3
Samy Chouchane|2003-09-05|23|TUN|CM|157|250|2027|right|180|||56,54,65,65,54,53,57,62|66|0|-3.3|-1
Lenny Lacroix|2003-02-06|23|FRA|CB|157|1200|2026|right|186|||59,34,61,56,69,76,70,63|73|0|-4.5|-1
Abdelmajid Djae|2005-06-03|21|COM|LW|157|100|2026|right|187|||58,57,56,56,22,44,52,53|60|0|-3.6|5
Ange Lago|2004-12-27|21|CIV|ST|157|100|2026|right|183||2,0,0|55,58,50,57,18,51,57,47|61|0|-3|5
Dalangunypole Gomis|2004-06-28|22|FRA|CB|158|200|2026|left|191||1,0,0|53,31,54,44,63,62,63,52|63|0|-5.1|1
Arthur Vitelli|2000-04-04|26|FRA|CB|158|158|2028||0|||51,32,52,46,61,59,67,59|59|1|2.1|2
Samy Baghdadi|1997-07-11|29|FRA|ST|158|350|2028|right|181|||61,67,53,63,21,52,61,58|62|0|2.9|3
Benjamin Gomel|1998-05-14|28|FRA|ST|158|158|2028||0|||65,57,49,60,22,63,57,56|59|1|2.4|2
Kapit Djoco|1995-09-09|31|FRA|ST|158|158|2026||0|||61,62,57,65,21,55,63,56|61|1|2.6|3
Boubacar Fofana|1998-09-07|28|FRA|LW|158|158|2026|left|182|||67,52,54,60,26,40,51,59|58|1|2.8|3
Louicius Deedson|2001-02-11|25|HAI|RW|158|1200|2027|left|178||3,0,0|74,62,63,71,39,48,54,69|68|0|0.3|0
Mathieu Peybernes|1990-10-21|36|FRA|CB|158|500|2027|right|187|||48,42,68,58,78,73,71,63|72|0|-2.8|-3
Jonathan Mexique|1995-03-10|31|MTQ|DM|158|350|2026|right|175|||49,53,59,63,71,52,67,72|65|0|1.7|1
Benjaloud Youssouf|1994-02-11|32|COM|RB|158|200|2026|right|175|||65,40,61,66,66,50,57,61|63|0|1.8|2
Victor Lobry|1995-06-16|31|FRA|CM|158|158|2027||0|||57,56,65,63,54,50,53,66|61|1|2.8|3
Julien Masson|1998-06-18|28|FRA|CM|158|158|2028||0|||49,54,63,60,52,44,58,65|59|1|2.6|2
Yohan Demoncy|1996-04-07|30|FRA|CM|158|158|2027||0|||54,58,64,60,54,46,54,66|60|1|2.6|3
Alexandre Pierre|2001-02-25|25|HAI|GK|158|100|2027|right|190|||61,61,60,52,52,58,56,41|59|0|2.8|3
Mehdi Jeannin|1991-04-20|35|ALG|GK|158|88|2028||0|||66,66,67,59,63,64,64,47|65|1|-0.6|0
Dylan Tavares|1996-08-30|30|CPV|CB|158|158|2027||0|||50,29,53,47,64,59,66,54|60|1|2.3|3
Julien Vetro|2004-02-23|22|FRA|RW|158|200|2026|left|178|||67,55,57,61,29,41,44,55|66|0|-4.5|0
Mathis Clairicia|2002-08-30|24|FRA|ST|158|400|2027|right|188||10,0,0|65,64,56,60,26,65,61,60|64|0|-0.7|1
Saad Agouzoul|1997-08-10|29|MAR|CB|158|500|2028|left|191|||55,35,57,52,66,66,72,57|64|0|1.9|2
Maxime Hautbois|1991-01-03|35|FRA|GK|159|75|2028||0|||66,61,68,60,62,62,59,47|64|1|-0.2|0
William Bianda|2000-04-30|26|FRA|CB|159|200|2027|left|185|||51,34,55,53,63,62,61,55|60|0|1.8|2
Julien Maggiotti|1995-09-09|31|FRA|CM|159|135|2026||0|||51,52,65,64,58,47,57,63|61|1|2.6|2
Sam Sanna|1999-03-08|27|FRA|CM|159|700|2026|right|170|||66,60,68,65,63,43,58,72|65|0|0.8|1
Trévis Dago|2005-01-21|21|FRA|ST|159|200|2029|right|185|||60,62,46,58,18,59,57,56|64|0|-5.1|3
Francis Coquelin|1991-05-13|35|FRA|DM|159|700|2026|right|177||16,0,1|52,59,75,71,75,68,80,69|72|0|-2.3|-2
Cyril Mandouki|1991-08-21|35|MTQ|DM|159|75|2026|right|180|||48,50,67,59,66,58,61,56|62|1|0.1|0
Aboubacar Lô|2000-01-02|26|SEN|CB|159|300|2026|right|187|||52,33,50,48,67,59,67,61|62|0|1.5|1
Ethan Clavreul|2006-06-29|20|FRA|CM|159|135|2028||0|||58,48,61,56,52,48,53,61|65|1|-4.6|2
Jules Gaudin|2000-05-09|26|FRA|LB|159|500|2028|right|180||19,0,0|72,50,63,63,61,56,61,64|64|0|1.9|2
Sidi Bane|2004-01-14|22|SEN|CB|159|135|2027|right|184||9,1,0|50,27,50,51,63,58,58,55|65|1|-4|-2
Alpha Diallo|2006-02-25|20|FRA|AM|159|135|2026|right|179|||60,55,59,57,30,45,50,52|64|1|-4.6|3
Aboubakary Kanté|1994-08-11|32|GAM|ST|159|600|2027|left|184|||67,72,61,66,29,63,66,63|68|0|0.6|0
Mamadou Samassa|1990-02-16|36|MLI|GK|159|250|2026|right|198|||67,70,74,71,74,64,65,49|70|0|-2|-2
Layousse Samb|2000-10-25|26|SEN|LB|159|300|2027|left|183|||58,43,67,58,63,60,60,66|62|0|1.7|1
Thomas Strakosha|1995-03-19|31|ALB|GK|160|3000|2028|right|193||32,0,0|77,80,75,74,79,75,74,58|77|0|0.1|0
Harold Moukoudi|1997-11-27|29|CMR|CB|160|6000|2028|right|191||29,2,0|68,49,64,60,78,79,82,72|76|0|-0.4|-1
Stavros Pilios|2000-12-10|26|ALB|LB|160|2000|2026|left|175||27,0,4|75,46,72,73,69,61,63,71|70|0|0.1|0
Christos Alexiou|2005-06-30|21|GRE|CB|160|900|2026|left|186|||61,37,53,54,69,67,72,62|73|0|-8.2|-1
Kaan Kairinen|1998-12-22|28|FIN|CM|160|6000|2029|left|185||5,1,0|71,68,80,74,71,64,73,79|75|0|-1.6|-1
Dereck Kutesa|1997-12-06|29|SUI|LW|160|3500|2027|right|177||22,2,2|78,71,73,73,42,49,51,74|73|0|0.4|0
Mijat Gaćinović|1995-02-08|31|SRB|AM|160|1500|2027|right|175||21,0,0|68,66,79,71,40,47,58,71|71|0|1.5|2
Luka Jović|1997-12-23|29|SRB|ST|160|9000|2026|right|182||29,17,1|79,81,65,74,32,72,76,74|77|0|-0.3|0
Oleksandr Zubkov|1996-08-03|30|UKR|RW|160|6000|2029|left|182||30,4,12|76,71,83,79,39,53,67,78|77|0|-0.1|-1
Aboubakary Koïta|1998-09-20|28|MTN|LW|160|5000|2028|right|175||36,3,4|80,68,73,78,40,46,58,74|74|0|-0.7|0
Lazaros Rota|1997-08-23|29|GRE|RB|160|4500|2029|right|180||31,0,5|74,52,74,74,74,70,71,79|74|0|0.5|0
Lovro Majer|1998-01-17|28|CRO|AM|160|8000|2027|left|178||29,3,5|77,77,77,79,45,56,66,76|77|0|-1.6|-2
Martin Georgiev|2005-09-24|21|BUL|CB|160|2000|2029|right|185||2,0,0|59,41,65,56,73,71,73,66|77|0|-8.2|-2
Kervin Arriaga|1998-01-05|28|HON|DM|160|2000|2027|right|191||28,3,3|54,60,70,68,72,77,80,67|70|0|0.1|1
Dimitris Kaloskamis|2005-03-01|21|GRE|AM|160|1800|2029|right|185||19,3,3|67,66,76,68,41,57,63,63|75|0|-7.5|-1
Răzvan Marin|1996-05-23|30|ROM|CM|160|4000|2027|right|178||32,4,7|67,72,82,75,65,60,69,79|75|0|0.3|0
Barnabás Varga|1994-10-25|32|HUN|ST|160|4000|2028|right|185||24,15,3|68,82,71,77,33,76,80,64|77|0|-0.6|-1
Petros Mantalos|1991-08-31|35|GRE|AM|160|800|2026|right|177||29,3,6|62,72,81,74,43,55,63,60|73|0|-0.9|-1
Domagoj Vida|1989-04-29|37|CRO|CB|160|500|2026|right|184||15,0,0|51,43,74,57,77,73,69,56|72|0|-1.1|-1
Charalampos Lykogiannis|1993-10-22|33|GRE|LB|160|1200|2026|left|191||18,0,1|69,54,79,67,76,74,77,72|73|0|0.3|0
João Mário|1993-01-19|33|POR|AM|160|1500|2026|right|179||33,5,3|65,73,80,76,47,55,61,66|74|0|0.5|0
Milán Vitális|2002-01-28|24|HUN|CM|160|2000|2026|right|179||5,1,1|64,67,75,73,64,57,66,71|73|0|-2.4|-2
Zois Karargyris|2007-08-18|19|GRE|ST|160|500|2027||0||2,0,0|63,64,52,62,23,63,56,56|72|1|-8.1|-1
Marios Balamotis|2005-05-06|21|GRE|GK|160|900|2026||0|||74,69,67,62,63,62,66,44|76|1|-8.4|-5
Filipe Relvas|1999-09-20|27|POR|CB|160|4500|2028|left|192||31,3,0|65,44,68,60,76,78,78,71|74|0|-0.9|-1
Hakim Sahabo|2005-06-16|21|RWA|DM|160|1500|2028|right|185||15,0,0|61,53,70,65,69,66,71,70|74|0|-7.5|-1
Zini|2002-07-03|24|ANG|ST|160|2500|2028|right|181||18,2,1|76,71,63,73,35,69,73,63|75|0|-2.3|-1
Alberto Brignoli|1991-08-19|35|ITA|GK|160|700|2026|left|188||5,0,0|76,74,78,70,72,69,67,49|75|0|-2|-2
Rome-Jayden Owusu-Oduro|2004-07-02|22|NED|GK|161|6000|2029|right|190||30,0,2|80,79,77,71,76,73,71,55|81|0|-6.4|-5
Seiya Maikuma|1997-10-16|29|JPN|RB|161|2000|2027|right|179||8,0,0|70,56,69,70,71,62,65,77|70|0|0.8|1
Wouter Goes|2004-06-10|22|NED|CB|161|15000|2027|right|188||43,1,0|70,45,71,72,85,80,85,70|86|0|-7.3|-5
Lewis Schouten|2004-02-04|22|NED|CB|161|700|2027|right|191||25,1,0|56,40,55,53,67,71,72,63|71|0|-5.8|-2
Mateo Chávez|2004-05-12|22|MEX|LB|161|4000|2029|left|178||26,2,2|79,57,74,74,71,58,64,78|78|0|-5.9|-3
Peer Koopmeiners|2000-05-04|26|NED|DM|161|12000|2027|right|186||40,4,1|65,68,75,75,83,78,84,84|79|0|-2.3|-2
Weslley Patati|2003-10-01|23|BRA|RW|161|4500|2029|left|172||34,2,4|79,69,69,78,37,47,56,72|79|0|-3.8|-4
Jordy Clasie|1991-06-27|35|NED|DM|161|800|2027|right|169||17,1,1|56,57,80,75,75,62,68,72|73|0|-1.3|-1
Mexx Meerdink|2003-07-24|23|NED|ST|161|8000|2029|left|182||26,8,3|80,79,69,75,33,68,78,74|80|0|-4.5|-2
Kees Smit|2006-01-20|20|NED|CM|161|25000|2027|right|185||36,5,6|77,71,86,80,76,71,78,87|88|0|-7.3|-2
Ro-Zangelo Daal|2004-02-10|22|NED|LW|161|3000|2029|right|173||33,1,0|77,69,65,77,41,48,53,67|77|0|-5.7|-4
Hobie Verhulst|1993-04-02|33|NED|GK|161|150|2027|left|192||1,0,0|69,67,60,62,67,66,62,44|65|0|2.4|3
Calvin Stengs|1998-12-18|28|NED|AM|161|4500|2026|left|187||4,0,0|72,75,74,75,41,63,75,73|74|0|-1.5|-1
Stije Resink|2003-05-28|23|NED|DM|161|7000|2027|right|186||25,5,5|66,65,80,75,73,77,80,78|81|0|-4.4|-4
Valdemar Byskov|2005-01-25|21|DEN|CM|161|2200|2029|both|180||42,7,4|61,68,74,78,60,58,65,71|77|0|-6.9|-1
Bendegúz Kovács|2007-03-31|19|HUN|ST|161|750|2027|left|199||3,0,0|63,65,50,57,22,73,70,57|71|1|-8.9|1
Jizz Hornkamp|1998-03-07|28|NED|ST|161|2500|2029|right|182||24,11,2|73,76,60,68,27,63,72,63|71|0|-0|0
Andrea Natali|2008-01-28|18|ITA|CB|161|400|2026|right|187|||56,31,52,41,66,57,56,55|69|0|-7.4|3
Dave Kwakman|2004-08-07|22|NED|CM|161|1500|2028|right|186||21,0,4|62,57,76,69,60,61,72,75|73|0|-6|0
Elijah Dijkstra|2006-08-05|20|NED|RB|161|6000|2028|right|172||26,0,1|80,58,70,77,74,55,61,80|83|0|-8.4|-5
Ayoub Oufkir|2006-01-04|20|MAR|RW|161|3000|2029|left|176||27,3,2|78,67,65,74,28,49,53,66|78|0|-8.5|-1
Wassim Bouziane|2006-12-22|20|NED|LW|161|450|2029|right|181||4,0,1|70,56,63,62,32,47,51,62|71|0|-7.8|-1
Jari De Busser|1999-10-21|27|BEL|GK|161|4000|2030|right|190||46,0,0|78,74,80,73,72,69,75,48|76|0|-1.1|-1
Wesley Hoedt|1994-03-06|32|NED|CB|161|1200|2026|left|193|||55,38,65,57,73,82,77,61|72|0|-0.2|0
Denso Kasius|2002-10-06|24|NED|RB|161|6000|2028|right|183||25,3,3|77,58,71,75,77,70,73,79|77|0|-2.9|-3
Rion Ichihara|2005-07-07|21|JPN|CB|161|1500|2030|right|187||2,0,0|55,34,61,55,73,69,71,63|76|0|-8.1|-3
Mees de Wit|1998-04-17|28|NED|LB|161|6000|2028|left|181||41,5,12|76,55,78,74,75,68,74,81|76|0|-1.1|-2
Jeroen Zoet|1991-01-06|35|NED|GK|161|250|2026|right|189||15,0,1|68,71,73,64,71,68,68,48|70|0|-0.3|0
Marc-André ter Stegen|1992-04-30|34|GER|GK|162|3000|2027|right|187|35|3,0,0|83,80,83,73,72,78,77,60|80|0|2.1|2
Lucas Rosa|2000-04-03|26|BRA|RB|162|5000|2028|right|177||31,0,1|79,53,68,76,75,63,67,80|74|0|-0.6|0
Anton Gaaei|2002-11-19|24|DEN|RB|162|5000|2027|right|183||35,3,5|79,56,79,71,72,67,71,78|76|0|-2.5|-3
Sofyan Amrabat|1996-08-21|30|MAR|DM|162|10000|2027|right|185||33,2,0|67,64,82,76,79,80,79,83|79|0|-0.4|0
Owen Wijndal|1999-11-28|27|NED|LB|162|3000|2026|left|176||27,2,1|78,54,69,72,71,63,63,76|72|0|-0|0
Thilo Kehrer|1996-09-21|30|GER|CB|162|12000|2027|both|186|138|37,0,0|69,43,71,71,85,82,83,75|81|0|-2.8|-3
Simon Adingra|2002-01-01|24|CIV|LW|162|22000|2029|right|175|18|32,4,3|90,75,77,83,42,51,67,78|83|0|-5|-3
Julian Brandt|1996-05-02|30|GER|AM|162|15000|2027|right|185||43,11,4|76,80,85,81,48,71,72,79|81|0|-0.9|-1
Kasper Dolberg|1997-10-06|29|DEN|ST|162|7000|2028|right|187||37,10,3|81,78,63,75,31,71,77,70|76|0|0|0
Oscar Gloukh|2004-04-01|22|ISR|AM|162|13000|2029|both|171||39,9,7|83,76,80,82,52,53,59,77|83|0|-5.9|-3
Viktor Tsyhankov|1997-11-15|29|UKR|RW|162|15000|2026|left|178||34,7,5|83,74,75,85,43,55,66,78|79|0|-1|-1
Caio Henrique|1997-07-31|29|BRA|LB|162|12000|2026|left|178||31,0,2|84,59,75,77,80,67,72,80|78|0|-0.8|0
Youri Baas|2003-03-17|23|NED|CB|162|20000|2027|left|188||40,4,1|71,51,76,68,84,84,85,73|86|0|-5.5|-7
Daley Blind|1990-03-09|36|NED|CB|162|1200|2026|left|180||31,0,0|62,39,71,64,83,72,73,60|76|0|-1.7|-2
Davy Klaassen|1993-02-21|33|NED|CM|162|2000|2026|right|179||39,6,2|64,70,80,81,71,63,74,73|75|0|0.6|1
Oliver Edvardsen|1999-03-19|27|NOR|LW|162|3000|2027|right|175||22,1,2|78,62,71,77,35,48,57,69|72|0|-0.3|0
Jofre Torrents|2007-01-28|19|ESP|LB|162|1625|2027|left|185||4,0,0|69,51,67,62,68,64,64,71|75|1|-10.3|1
Joeri Heerkens|2006-05-08|20|NED|GK|162|1000|2029|right|193|||72,67,66,60,68,69,68,48|76|0|-9.9|-3
Steven Berghuis|1991-12-19|35|NED|RW|162|2000|2026|left|182||20,4,2|72,83,79,80,42,58,68,66|77|0|-2.2|-2
Jorthy Mokio|2008-02-29|18|COD|DM|162|8000|2030|left|184||35,4,3|65,61,75,69,74,72,72,77|84|0|-8.7|-4
Maarten Paes|1998-05-14|28|IDN|GK|162|2000|2028|right|192||11,0,0|71,74,76,64,72,67,68,53|72|0|-0.3|0
Yves Bissouma|1996-08-30|30|MLI|DM|162|10000|2027|right|182||15,0,0|68,66,81,79,79,75,81,82|79|0|-1.9|-2
Aaron Bouwman|2007-08-28|19|NED|CB|162|3500|2029|right|198||12,1,0|58,40,61,55,72,80,77,64|79|0|-10.1|-2
Dies Janse|2006-01-17|20|NED|CB|162|6500|2028|left|196||32,2,2|68,47,68,60,73,87,82,73|84|0|-8.8|-6
Marcos Leonardo|2003-05-02|23|BRA|ST|162|20000|2028|right|177||2,3,0|86,81,76,82,37,72,81,79|83|0|-5.7|-1
Rayane Bounida|2006-03-03|20|MAR|AM|162|5000|2027|right|179||28,2,9|72,71,76,78,46,53,55,67|79|0|-8.5|0
Abdellah Ouazane|2009-01-15|17|MAR|AM|162|1625|2027|right|184||1,0,0|62,61,65,69,34,51,48,64|74|1|-9.6|4
Tolu Arokodare|2000-11-23|26|NGA|ST|162|20000|2028|right|197|21|43,7,2|79,82,68,77,32,86,89,77|81|0|-2.2|-3
Mohamed El Shenawy|1988-12-18|38|EGY|GK|163|500|2026|right|191|||75,75,74,65,71,75,69,51|73|0|-1.8|-1
Yassin Marei|2001-11-07|25|EGY|CB|163|700|2029|left|180|||61,35,56,54,72,63,63,59|66|0|0.5|0
Achraf Dari|1999-05-06|27|MAR|CB|163|1200|2029|right|188|||60,38,62,56,69,70,76,63|68|0|-0.1|0
Ahmed Eid|2001-01-02|25|EGY|RB|163|200|2028|right|178|||65,39,54,62,61,47,54,58|59|0|2.8|3
Hady Reyad|1998-06-10|28|EGY|CB|163|700|2029|right|0|||54,33,56,51,70,65,72,61|66|0|0.4|0
Yasser Ibrahim|1993-02-10|33|EGY|CB|163|275|2026|right|185||3,0,0|60,38,65,57,68,69,68,62|67|0|0.8|0
Taher Mohamed|1997-12-31|28|EGY|ST|163|360|2028||0|||67,64,53,61,23,58,61,54|62|1|1.8|2
Ahmed Reda|2000-02-19|26|EGY|CM|163|360|2027||0|||57,53,67,63,57,52,52,71|62|1|1.7|2
Soufiane Benjdida|2001-09-05|25|MAR|ST|163|400|2027|right|178|||65,67,55,61,23,55,64,58|63|0|1.2|1
Monsef Bakrar|2001-01-13|25|ALG|ST|163|3000|2027|right|183||9,3,1|73,74,64,72,30,69,73,68|72|0|-0.8|-1
Karim El Debes|2003-06-03|23|EGY|CB|163|360|2027||0|||51,31,55,48,65,68,66,57|66|1|-3.8|-1
Akram Tawfik|1997-11-08|29|EGY|CM|163|800|2027|right|183|||59,56,69,68,63,61,62,72|66|0|1.9|2
Marwan Attia|1998-08-01|28|EGY|DM|163|360|2028|right|176||3,0,0|53,54,58,62,67,51,65,65|62|1|2|2
Hussein El Shahat|1992-06-21|34|EGY|ST|163|200|2027||0|||57,69,65,67,25,65,69,55|66|1|0.1|0
Omar El Saaiy|2003-01-01|23|EGY|CM|163|360|2026||0|||55,57,66,62,58,49,60,69|67|1|-3.4|-1
Achraf Bencharki|1994-09-24|32|MAR|ST|163|360|2029||0|||62,69,56,67,29,65,68,60|66|1|1.3|1
Omar Moawad|2006-10-14|20|EGY|ST|163|360|2026||0|||63,64,50,59,22,62,58,59|68|1|-7.3|1
Afsha|1996-03-06|30|EGY|AM|163|600|2029|right|168|||68,66,66,70,36,42,48,65|66|0|1.3|1
Youssef Belammari|1998-09-20|28|MAR|LB|163|1200|2028|left|183|||74,52,65,66,67,63,68,70|68|0|0.1|0
Ali Mahmoud|2002-12-04|24|EGY|CM|163|360|2028||0|||55,53,68,63,59,51,58,66|64|1|-0.9|0
Emam Ashour|1998-02-20|28|EGY|CM|163|2000|2027|right|180||3,1,0|67,67,72,74,66,62,66,73|70|0|-0.5|0
Tawfik Mohamed|2000-01-01|26|EGY|CB|163|360|2027||0|||57,34,57,50,64,65,68,54|63|1|1.3|1
Zizo|1996-01-10|30|EGY|RW|163|5000|2029|right|175||3,0,0|80,69,72,82,38,51,62,72|76|0|-1.3|-1
Amr El Gazar|1999-09-22|27|EGY|CB|163|360|2029||0|||56,30,59,48,64,64,67,57|62|1|1.5|2
Aqtay Abdallah|2003-06-01|23|EGY|ST|163|360|2026||0|||62,64,52,66,18,58,65,56|66|1|-3.5|-1
Karim Fouad|1999-10-01|27|EGY|LB|163|175|2027|right|174|||66,43,60,59,57,46,48,64|59|0|2.3|3
Reda Slim|1999-10-25|27|MAR|ST|163|360|2028||0|||65,65,52,61,21,61,59,63|63|1|1.5|1
Mohamed Hany|1996-02-02|30|EGY|RB|163|1500|2026|right|180||3,0,1|70,50,72,70,71,63,64,75|70|0|0.3|1
Mostafa Shobeir|2000-05-15|26|EGY|GK|163|1200|2026|right|185||3,0,0|71,73,70,65,65,71,68,51|70|0|-0.1|0
Mohamed Raafat|2005-07-04|21|EGY|ST|163|360|2027||0|||63,62,53,64,24,61,63,59|67|1|-6.7|1
Hamza Alaa|2001-03-01|25|EGY|GK|163|360|2027||0|||67,64,64,60,61,65,60,41|64|1|1.6|2
Kabaka|2005-04-22|21|EGY|CM|163|360|2026||0|||63,56,65,64,55,52,58,65|68|1|-6.7|1
Ahmed Nabil Koka|2001-07-04|25|EGY|DM|163|1200|2028|left|178|||61,52,67,67,70,62,69,72|68|0|0.2|0
Mohamed Abdallah|2005-10-18|21|EGY|ST|163|360|2026||0|||61,65,52,60,21,63,59,56|66|1|-6.7|3
Mahmoud Salah|2007-09-22|19|EGY|ST|163|200|2027||0|||59,60,52,57,18,55,52,55|67|1|-5.8|3
Abdulrahman Al-Sanbi|2001-02-03|25|KSA|GK|164|300|2027||0|||63,67,64,60,60,62,61,40|63|0|1.8|2
Zakaria Hawsawi|2001-01-12|25|KSA|LB|164|1000|2026|left|173|||70,48,66,69,67,54,58,72|67|0|0.3|0
Roger Ibañez|1998-11-23|28|BRA|CB|164|18000|2026|right|186||1,0,0|71,45,72,70,86,78,81,75|80|0|-3.4|-3
Ibrahima Diaby|2007-03-17|19|GIN|DM|164|1500|2028|left|189||26,2,1|55,51,64,66,69,74,70,68|75|0|-9.7|1
Mohammed Sulaiman|2004-04-08|22|KSA|CB|164|650|2027||180|||59,35,58,56,71,64,61,59|71|0|-6.5|0
Valentin Atangana|2005-08-25|21|FRA|CM|164|18000|2027|right|176|||74,70,86,81,75,64,69,83|87|0|-7.7|-4
Francisco Trincão|1999-12-29|26|POR|AM|164|40000|2029|left|184||48,11,17|81,75,92,86,52,68,76,83|84|0|-2.2|-2
Eduard Spertsyan|2000-06-07|26|ARM|AM|164|25000|2028|right|178||41,14,18|87,76,91,80,49,66,66,76|82|0|-2.6|-2
Firas Al-Buraikan|2000-05-14|26|KSA|ST|164|3500|2027|left|185||3,0,0|75,74,63,73,29,74,71,67|73|0|-1.2|-1
Meshal Al-Mutairi|1999-03-25|27|KSA|CM|164|675|2027||0|||62,62,69,68,54,52,63,72|65|1|0.8|1
Galeno|1997-10-22|29|BRA|LW|164|20000|2027|right|179|||81,77,80,85,47,58,71,80|81|0|-2.2|-3
Saeed Baattiah|2000-09-23|26|KSA|RB|164|300|2026|right|172|||68,47,59,66,58,48,52,66|61|0|2.1|2
Édouard Mendy|1992-03-01|34|SEN|GK|164|4000|2027|right|194||9,0,0|81,79,86,74,85,77,79,59|81|0|-3.1|-3
Ivan Toney|1996-03-16|30|ENG|ST|164|20000|2027|right|185|||80,86,70,77,38,91,77,75|82|0|0.9|1
Artem Bondarenko|2000-08-21|26|UKR|AM|164|8000|2027|left|187||35,4,6|72,76,79,77,45,62,69,79|76|0|-1.2|-1
Matheus Gonçalves|2005-08-18|21|BRA|RW|164|9000|2026|left|177|||79,74,72,82,42,51,63,73|82|0|-8.1|-3
Abdullah Radif|2003-01-20|23|KSA|ST|164|350|2026|right|187|||66,61,56,62,21,64,63,59|63|0|-3.3|3
Ibrahim Azzam|2008-04-14|18|KSA|CM|164|375|2029||185|||54,51,60,63,55,46,56,66|68|1|-6.7|3
Abubacarr Sedi Kinteh|2006-11-30|20|GAM|CB|164|7000|2028|left|186|||69,38,70,63,77,80,76,70|81|0|-9.5|0
Ali Majrashi|1999-10-01|27|KSA|RB|164|1400|2028|right|169|||77,55,59,73,68,51,60,73|69|0|0|0
Merih Demiral|1998-03-05|28|TUR|CB|164|12000|2028|right|190||2,0,0|68,46,68,60,81,83,86,74|79|0|-3|-3
Mohammed Abdulrahman|2003-01-14|23|KSA|RB|164|450|2027|right|170|||69,49,59,69,64,45,51,65|66|0|-3.7|2
Ziyad Al-Johani|2001-11-11|25|KSA|DM|164|800|2029|left|180|||53,52,69,67,65,61,67,71|66|0|0.8|1
Saad Balobaid|2000-01-27|26|KSA|LB|164|700|2027|left|168|||73,46,64,70,62,49,48,72|65|0|0.9|1
Ziyad Mallah|2005-10-09|21|KSA|CM|164|675|2027|left|178|||58,57,68,69,61,47,61,69|69|1|-8.1|3
Rayan Hamed|2002-04-13|24|KSA|CB|164|800|2026|right|180|||59,42,59,54,73,61,67,55|69|0|-2.1|1
Saleh Abu Al-Shamat|2002-08-11|24|KSA|LW|164|450|2027|right|171|||72,53,61,68,31,36,48,59|65|0|-1.2|2
Salem Abdullah|2008-04-07|18|KSA|ST|164|375|2027||175|||65,62,51,59,22,50,51,54|70|1|-6.9|2
Naif Masoud|2001-03-08|25|KSA|CM|164|350|2027||177|||58,55,68,67,53,49,59,64|62|0|1.6|2
Ramez Al-Attar|2006-01-17|20|KSA|CM|164|675|2028||169|||64,58,66,70,58,44,55,69|71|1|-8.7|2
Mohammed Mahzari|2002-05-19|24|KSA|RB|165|600|2027|right|178|||67,46,65,65,65,57,55,68|66|0|-1.3|1
Kalidou Koulibaly|1991-06-20|35|SEN|CB|165|4500|2026|right|186||9,1,1|59,50,76,70,87,80,87,69|81|0|-0.4|0
Yusuf Akçiçek|2006-01-25|20|TUR|CB|165|14000|2028|left|193||2,0,0|71,45,68,64,80,83,83,73|85|0|-8.9|-3
Nasser Al-Dawsari|1998-12-19|28|KSA|CM|165|900|2026|left|178||5,0,0|60,57,71,71,61,56,67,69|67|0|0.6|0
Gabriel Martinelli|2001-06-18|25|BRA|LW|165|45000|2026|right|178||54,11,7|92,82,81,84,43,64,69,78|84|0|-3.1|-3
Rúben Neves|1997-03-13|29|POR|DM|165|25000|2028|right|183||3,0,1|75,72,83,80,81,83,85,83|82|0|-0.6|-1
Ollie Watkins|1995-12-30|30|ENG|ST|165|25000|2027|right|180||55,21,5|84,86,72,86,40,81,81,81|84|0|-0.6|-1
Mohammed Al-Rubaie|1997-08-14|29|KSA|GK|165|350|2026|right|190|||68,60,65,59,63,64,59,45|64|0|2.8|3
Murad Hawsawi|2001-06-03|25|KSA|CM|165|1400|2030||180|||68,62,70,71,63,59,68,75|69|0|-0|0
Théo Hernandez|1997-10-06|29|FRA|LB|165|20000|2027|left|184||2,0,0|89,61,77,74,79,80,86,85|81|0|-2.3|-2
Sergej Milinković-Savić|1995-02-27|31|SRB|CM|165|12000|2027|right|192||2,0,0|70,77,87,79,77,80,87,80|81|0|1|1
Moteb Al-Harbi|2000-02-19|26|KSA|LB|165|1400|2028|left|177||5,0,0|72,48,65,69,70,61,61,72|69|0|0.1|0
Sultan Mandash|1994-10-17|32|KSA|RW|165|350|2027|left|172||1,0,0|69,60,68,70,27,38,46,59|66|0|1.9|2
Mohamed Kanno|1994-09-22|32|KSA|CM|165|800|2026|right|191||5,0,0|55,62,76,71,63,71,74,69|69|0|1.3|2
Salem Al-Dawsari|1991-08-19|35|KSA|LW|165|1200|2026|right|173||3,0,0|76,66,75,84,43,49,51,64|75|0|-2.1|-2
Mohammed Al-Owais|1991-10-10|35|KSA|GK|165|450|2028|left|185|||73,75,73,71,67,70,67,53|72|1|-1.1|-1
Rayan Al-Dossary|2004-07-01|22|KSA|GK|165|810|2030||0|||70,66,71,63,66,66,64,47|72|1|-6.6|-1
Saud Haroun|2005-07-19|21|KSA|CB|165|810|2028|right|186|||56,34,61,50,71,64,66,61|73|1|-8.4|-2
Yassine Bounou|1991-04-05|35|MAR|GK|165|3000|2027|left|192||12,0,0|79,84,81,74,85,82,75,61|81|0|-3.2|-3
Crysencio Summerville|2001-10-30|25|NED|LW|165|35000|2028|right|172||37,9,6|92,82,83,83,43,53,65,80|84|0|-4.9|-5
Saad Al-Mutairi|2006-12-06|20|KSA|LB|165|810|2028|left|172|||74,38,63,66,63,51,53,68|74|1|-9.2|-3
Turki Al-Ghumayl|2005-02-02|21|KSA|ST|165|810|2026||170|||78,67,56,71,26,49,56,59|73|1|-8.2|-3
Saïmon Bouabré|2006-06-01|20|FRA|AM|165|15000|2028|right|174|||83,76,79,80,45,55,61,79|86|0|-8.4|-3
Sabri Dahal|2008-02-29|18|KSA|RW|165|2500|2026||171|||79,58,67,68,33,42,46,65|78|0|-10.6|1
Mohamed Kader Meïté|2007-10-11|19|CIV|ST|165|18000|2028|right|193||17,3,2|82,77,68,75,32,83,83,72|87|0|-8.2|-5
Nawaf Al-Habashi|1998-06-23|28|KSA|LW|165|275|2028||0|||62,57,62,65,32,46,52,56|61|0|2|2
Ali Lajami|1996-04-24|30|KSA|CB|165|750|2027|right|177||4,0,0|65,38,64,57,74,61,61,60|67|0|1.8|2
Hassan Al-Tambakti|1999-02-09|27|KSA|CB|165|1800|2026|right|183||3,0,0|62,37,62,55,74,69,73,66|70|0|-0.5|-1
Hamad Al-Yami|1999-05-17|27|KSA|RB|165|500|2028|right|173||2,0,0|73,43,54,65,67,48,51,65|64|0|1.3|1
Abdullah Al-Anazi|2003-01-19|23|KSA|LW|165|150|2028||179|||65,55,55,60,28,40,48,56|61|0|-2.8|4
Suhayb Al-Zaid|2004-08-12|22|KSA|DM|165|810|2027||0|||62,52,60,61,71,60,69,73|71|1|-6.3|-1
Predrag Rajković|1995-10-31|31|SRB|GK|166|7000|2027|right|191|||83,82,80,68,80,84,76,56|81|0|-1.5|-2
Danilo Pereira|1991-09-09|35|POR|CB|166|3500|2026|right|188|||56,44,78,66,84,84,87,62|80|0|-4.3|-4
Jan-Carlo Simić|2005-05-02|21|SRB|CB|166|12000|2029|right|186||4,0,0|67,46,69,67,83,79,79,67|83|0|-8.1|-3
Richard Ríos|2000-06-02|26|COL|DM|166|25000|2029|right|185|171|46,6,7|73,74,85,79,81,82,89,83|82|0|-2.7|-2
Saad Al-Mousa|2002-12-10|24|KSA|CB|166|1200|2026|right|183|||61,34,62,60,72,63,72,64|70|0|-2.1|0
Roger Fernandes|2005-11-21|21|POR|RW|166|20000|2028|left|169||7,1,2|91,76,70,83,44,49,56,77|87|0|-7.5|-5
Mukhtar Ali|1997-10-30|29|KSA|DM|166|650|2028|right|185|||50,50,64,56,69,65,71,68|65|0|2|2
George Ilenikhena|2006-08-16|20|NGR|ST|166|10000|2028|left|185||18,2,0|83,77,74,72,34,73,76,74|85|0|-8.4|-5
Houssem Aouar|1998-06-30|28|ALG|AM|166|8000|2027|right|175||2,0,2|82,70,77,83,42,53,64,72|77|0|-2.2|-3
Saleh Al-Shehri|1993-11-01|33|KSA|ST|166|500|2026|right|184|||65,73,64,69,29,68,66,62|69|0|0.8|1
Muhannad Al-Shanqeeti|1999-03-12|27|KSA|RB|166|900|2028|both|171|||71,48,64,65,65,52,62,74|66|0|0.8|1
Hassan Kadesh|1992-09-26|34|KSA|LB|166|275|2027|left|179|||68,48,72,65,68,59,64,68|67|0|0.1|0
Mahamadou Doumbia|2004-05-15|22|MLI|CM|166|9000|2029|right|186||11,2,1|67,71,82,80,72,71,75,78|82|0|-6.6|-2
Ahmed Sharahili|1994-05-08|32|KSA|CB|166|450|2027|left|185|||58,35,62,56,73,64,68,56|67|0|1|1
Youssef En-Nesyri|1997-06-01|29|MAR|ST|166|17000|2027|left|188||34,8,1|80,81,69,79,36,82,83,74|80|0|-0.9|-1
Marwan Al-Sahafi|2004-02-17|22|KSA|LW|166|1000|2028||188||24,1,0|73,56,62,73,34,57,62,66|74|0|-5.7|-4
Georginio Wijnaldum|1990-11-11|36|NED|CM|166|2200|2027|right|175|||62,67,87,85,71,63,77,74|78|0|-3.2|-3
Faris Abdi|1999-05-09|27|KSA|LB|166|500|2028|left|180|||64,44,63,67,66,55,61,63|64|0|1.2|1
Ahmed Al-Ghamdi|2001-09-20|25|KSA|LW|166|500|2026|right|173|||70,59,63,66,35,37,46,59|64|0|1.3|1
Farhah Al-Shamrani|2006-02-27|20|KSA|AM|166|450|2027|right|165|||68,58,62,69,37,31,38,60|71|0|-7.8|-1
Dion Lopy|2002-02-02|24|SEN|DM|166|4000|2028|right|184||1,0,0|61,61,78,69,73,70,73,78|74|0|-3.1|-1
Ahmed Al-Julaydan|2004-03-08|22|KSA|RB|166|600|2029|right|170|||72,46,63,67,61,51,55,71|67|0|-6.1|2
Mohammed Hazazi|2006-04-08|20|KSA|DM|166|292|2028||0|||53,49,58,62,64,57,59,62|67|1|-6.7|2
Steven Bergwijn|1997-10-08|29|NED|LW|166|10000|2026|right|171|||84,71,74,83,39,48,57,74|78|0|-1.7|-2
Mohammed Fallatah|2007-07-13|19|KSA|DM|166|250|2027||0|||53,45,52,58,65,56,59,60|66|0|-6.2|4
Muath Faqeehi|2002-05-30|24|KSA|LB|166|350|2027|left|188|||63,41,64,61,62,58,64,65|64|0|-0.9|3
Mohammed Al-Absi|2002-09-24|24|KSA|GK|166|175|2028||183|||62,62,61,55,61,60,58,44|62|0|-0.3|0
Rakan Kaabi|2002-12-02|24|KSA|DM|166|600|2026|right|174|||51,49,66,67,68,51,62,68|66|0|-1.3|0
Mohammed Barnawi|2005-08-07|21|KSA|CB|166|225|2027|right|179|||55,31,54,49,66,56,57,54|66|0|-5.8|0
Hamed Al-Ghamdi|1999-04-02|27|KSA|CM|166|175|2029|right|162|||60,50,62,66,53,34,49,63|59|0|2.6|3
Osama Al-Mermesh|2003-07-06|23|KSA|GK|166|50|2026||182|||59,53,57,50,50,57,55,38|57|0|-0.6|2
Nawaf Al-Aqidi|2000-05-10|26|KSA|GK|167|650|2027|right|186|||67,68,69,58,65,70,60,48|67|0|0.8|1
Sultan Al-Ghannam|1994-05-06|32|KSA|RB|167|1500|2027|right|173|||74,55,71,75,75,54,62,74|72|0|0|0
Mohamed Simakan|2000-05-03|26|FRA|CB|167|20000|2028|right|187|||69,44,74,66,85,83,83,72|81|0|-3.6|-4
Nader Al-Sharari|1996-05-08|30|KSA|CB|167|350|2027|right|184|||55,30,60,51,67,61,70,56|64|0|2.3|2
Abdulelah Al-Amri|1997-01-15|29|KSA|CB|167|1400|2027|right|185||3,1,0|65,37,64,56,72,68,71,62|69|0|0.7|1
Saad Al-Nasser|2001-01-08|25|KSA|LB|167|500|2027|left|168|||71,47,60,62,63,51,53,71|64|0|1.3|1
Cristiano Ronaldo|1985-02-05|41|POR|ST|167|10000|2026|right|185||3,2,0|64,93,81,84,40,93,88,65|85|0|-1.9|-2
Hayder Abdulkareem|2004-08-07|22|IRQ|CM|167|250|2027|left|190|||54,53,62,61,57,61,67,69|67|0|-5.3|0
Abdullah Al-Hamdan|1999-09-12|27|KSA|ST|167|350|2026|right|186||3,0,0|61,66,51,60,22,61,66,58|62|0|1.5|2
Sadio Mané|1992-04-10|34|SEN|LW|167|6000|2026|right|175||10,2,3|85,71,87,85,40,57,64,74|81|0|-0.1|0
Samú Costa|2000-11-27|26|POR|DM|167|15000|2027|left|185||37,7,2|68,71,82,74,80,76,87,83|80|0|-2.5|-3
Nawaf Boushal|1999-09-16|27|KSA|RB|167|1400|2026|right|173||2,0,0|73,52,71,71,66,50,59,74|69|0|-0.1|0
Sami Al-Najei|1997-02-07|29|KSA|AM|167|350|2027|right|176|||67,59,62,67,31,44,49,58|62|0|2.8|3
Mohammed Maran|2001-02-15|25|KSA|ST|167|150|2028|left|175|||62,63,48,61,22,45,53,59|59|0|2.5|2
Abdullah Al-Khaibari|1996-08-16|30|KSA|DM|167|750|2028|right|175||3,0,0|62,52,66,71,69,60,71,69|67|0|1.5|2
Ângelo Gabriel|2004-12-21|22|BRA|RW|167|15000|2028|left|180|||80,72,79,86,44,58,66,79|85|0|-7.1|-5
Kingsley Coman|1996-06-13|30|FRA|LW|167|20000|2027|right|181||1,0,0|84,78,82,86,48,62,71,79|82|0|-0.2|0
Ayman Yahya|2001-05-14|25|KSA|LB|167|1200|2027|right|173|||73,51,66,75,65,53,62,69|68|0|0.3|0
Bento|1999-06-10|27|BRA|GK|167|8000|2027|right|190|||78,79,82,71,77,76,73,60|78|0|-2.3|-2
Iñigo Martínez|1991-05-17|35|ESP|CB|167|4000|2026|left|182|||62,43,79,66,88,77,81,71|81|0|-4.5|-5
Abdulrahman Ghareeb|1997-03-31|29|KSA|LW|167|900|2027|right|165|||79,55,63,70,32,36,44,65|67|0|1.5|1
Raghed Al-Najjar|1996-09-20|30|KSA|GK|167|200|2026|right|189|||65,65,63,55,63,61,59,44|63|0|2.9|3
Majed Qasheesh|2001-12-04|25|KSA|LB|167|225|2028|left|169|||68,42,57,63,61,42,50,59|60|0|2.2|2
Abdulrahman Al-Otaibi|2008-02-05|18|KSA|GK|167|225|2028||185|||63,60,57,52,55,58,54,36|70|1|-7.1|1
Rakan Al-Ghamdi|2005-09-06|21|KSA|LW|167|405|2029||179|||62,60,56,69,32,40,52,62|68|1|-6.9|0
Saad Haqawi|2005-10-08|21|KSA|AM|167|125|2028||179|||53,53,61,59,29,46,47,55|64|0|-3.8|0
Mubarak Al-Buainain|2005-08-08|21|KSA|GK|167|405|2028|right|186|||68,64,64,59,59,66,62,45|70|1|-8.3|-1
Awad Aman|2005-01-16|21|KSA|LB|167|75|2028|left|170|||58,36,55,57,54,37,47,60|59|0|-2.7|5
João Félix|1999-11-10|27|POR|AM|167|28000|2026|right|179||2,0,0|83,81,86,82,48,65,70,80|82|0|-2.3|-2
Salem Al-Najdi|2003-01-27|23|KSA|LB|167|500|2028|left|178|||69,44,60,68,63,50,53,68|66|0|-3.6|1
Koen Casteels|1992-06-25|34|BEL|GK|168|3500|2026|left|197|||81,81,78,72,89,84,73,60|81|0|-3.1|-3
Mohammed Abu Al-Shamat|2002-08-11|24|KSA|RB|168|1800|2030|right|170||3,0,0|75,46,65,74,72,56,52,69|70|0|-2|2
Jehad Thakri|2001-07-21|25|KSA|CB|168|1200|2030|right|184|||63,41,61,57,74,64,66,67|68|0|-0.1|0
Julian Weigl|1995-09-08|31|GER|DM|168|4500|2026|right|186|||60,63,73,70,79,81,84,81|76|0|-0.5|0
Nacho|1990-01-18|36|ESP|CB|168|1500|2026|right|180|||58,40,76,67,81,76,78,70|77|0|-3.1|-3
Turki Al-Ammar|1999-09-24|27|KSA|LW|168|800|2028|right|178|||71,64,62,68,32,40,54,64|66|0|0.7|1
Nahitan Nández|1995-12-28|30|URU|RW|168|4500|2026|right|172|||80,74,70,78,39,48,61,73|75|0|-0.6|0
Abdullah Al-Salem|1992-12-19|34|KSA|ST|168|225|2026|right|183|||59,71,63,65,24,65,67,57|66|0|0.4|1
Musab Al-Juwayr|2003-06-20|23|KSA|CM|168|6000|2029|right|175||5,0,0|71,67,77,82,69,58,70,81|80|0|-4.9|-4
Ali Hazazi|1994-02-18|32|KSA|CM|168|350|2026|right|185|||54,60,70,68,62,61,72,65|66|0|1.9|2
Yasser Al-Shahrani|1992-05-25|34|KSA|LB|168|550|2026|right|170|||72,49,69,74,72,54,63,70|70|0|-0.5|0
Tijjani Reijnders|1998-07-29|28|NED|CM|168|50000|2029|right|178||51,7,9|79,82,96,82,76,71,83,84|86|0|-2.5|-3
Mohammed Al-Qahtani|2002-07-23|24|KSA|RW|168|250|2029|left|167|||70,56,57,62,25,30,37,62|63|0|-0.7|3
Gastón Álvarez|2000-03-24|26|URU|CB|168|9000|2027|left|184|||63,46,70,65,83,76,77,76|77|0|-2.5|-2
Abdulmalik Al-Jaber|2004-01-07|22|KSA|CM|168|800|2028|right|178|||61,61,70,72,60,51,61,66|70|0|-6.3|2
Haitham Asiri|2001-03-25|25|KSA|RW|168|200|2027|right|173|||62,56,60,62,30,33,46,64|60|0|2.4|2
Christopher Bonsu Baah|2004-12-14|22|GHA|LW|168|14000|2028|left|172|||88,75,77,79,45,50,61,78|84|0|-7|-5
Waleed Al-Ahmed|1999-05-03|27|KSA|CB|168|1400|2026|right|191|||57,41,62,59,72,72,72,60|69|0|-0.5|0
Mohammed Qassem|1995-01-19|31|KSA|LB|168|125|2026|left|176|||63,43,57,59,63,51,55,60|60|0|3.8|4
Ali Badra Diabaté|2006-12-05|20|CIV|CB|168|1000|2028|left|190||6,0,1|60,33,60,52,69,66,70,59|74|0|-9.8|-2
Eyad Housa|2006-11-21|20|KSA|CM|168|200|2028||172|||60,46,61,68,53,45,48,62|65|0|-5.8|4
Ahmed Al-Kassar|1991-05-08|35|KSA|GK|168|175|2026|right|178|||70,66,74,64,60,63,66,51|68|0|-0.1|0
Mahamadou Sangaré|2007-03-06|19|FRA|ST|168|300|2027||0|||63,62,52,55,21,59,55,54|69|1|-6.7|1
Mateo Retegui|1999-04-29|27|ITA|ST|168|30000|2027|right|186|||81,84,72,82,34,89,80,76|82|0|-0.4|0
Julián Quiñones|1997-03-24|29|MEX|ST|168|14000|2028|right|177||3,2,0|87,82,71,76,38,68,76,75|79|0|-1.7|-2
Ahmed Al-Siyahi|2005-02-20|21|KSA|DM|168|200|2029||0|||52,44,59,55,62,57,59,61|64|0|-5|1
Abdulaziz Al-Aliwa|2004-02-11|22|KSA|LW|168|500|2029|right|182|||70,63,57,66,30,50,51,62|70|0|-6.4|-1
Meshari Sunyur|2001-01-01|25|KSA|GK|168|540|2028||0|||67,67,68,60,65,64,60,43|66|1|0.9|1
Suleman Sani|2006-09-01|20|NGR|LW|168|5000|2030|right|175|||82,66,66,78,39,47,54,68|81|0|-9|-2
Zoumana Keita|2005-11-16|21|GER|CB|169|1260|2028||0|||61,34,61,54,71,70,69,63|75|1|-8.4|-3
Lucas Hey|2003-04-13|23|DEN|CB|169|2500|2028|right|189||38,0,0|62,39,66,59,74,77,75,67|74|0|-4.5|-1
Giulian Biancone|2000-03-31|26|FRA|CB|169|2500|2028|right|187||22,2,0|60,41,65,54,78,67,75,68|72|0|-0.7|-1
Oleg Reabciuk|1998-01-16|28|MDA|LB|169|2500|2027|left|177||18,0,0|77,53,66,70,71,63,66,76|71|0|-0.1|0
Ludwig Augustinsson|1994-04-21|32|SWE|LB|169|1500|2026|left|181||31,0,3|71,54,72,74,74,64,70,74|72|0|1.1|1
Ilay Camara|2003-01-18|23|SEN|RB|169|3500|2029|right|174||26,2,2|78,58,70,78,69,67,64,77|74|0|-3.9|-1
Romeo Amane|2003-02-20|23|CIV|CM|169|5000|2028|right|176||6,0,1|73,69,77,78,67,58,76,79|79|0|-5|-4
Mihajlo Cvetković|2007-01-10|19|SRB|ST|169|10000|2028|right|178||29,9,2|79,79,65,75,30,68,66,78|84|0|-8.2|-1
Marten Winkler|2002-10-31|24|GER|RW|169|1000|2029|left|184|||69,65,63,71,35,50,56,68|68|0|-2|2
Oliver Antman|2001-08-15|25|FIN|RW|169|4000|2028|right|185||24,1,5|75,65,74,78,43,59,62,72|73|0|-0.4|0
Andrew Omobamidele|2002-06-23|24|IRL|CB|169|8000|2028|right|188|143|26,1,0|66,43,64,69,81,79,81,74|81|0|-3.6|-5
Danylo Sikan|2001-04-16|25|UKR|ST|169|4000|2029|right|187||22,3,2|75,75,63,73,29,75,73,64|73|0|-0.8|0
Lukáš Ambros|2004-06-05|22|CZE|AM|169|5000|2029|left|182|||71,73,76,77,41,58,67,73|80|0|-6.7|-2
Thelo Aasgaard|2002-05-02|24|NOR|AM|169|2800|2028|right|188|210|41,7,5|67,67,79,72,45,64,64,67|74|0|-1.9|-3
Tawfik Bentayeb|2002-01-14|24|MAR|ST|169|1260|2027||0|||74,70,54,66,30,66,68,61|71|1|-2.2|0
Enric Llansana|2001-04-12|25|NED|DM|169|2000|2028|right|183||35,0,2|59,56,72,66,71,66,74,74|70|0|0.5|1
Colin Coosemans|1992-08-03|34|BEL|GK|169|1200|2027|right|186||44,0,0|80,75,78,69,69,80,73,59|76|0|-1.3|-1
Léo Pétrot|1997-04-15|29|FRA|CB|169|1500|2027|left|188||36,1,0|59,36,59,56,72,71,74,69|69|0|1.8|2
Mario Stroeykens|2004-09-29|22|COD|AM|169|4500|2027|right|177||28,1,0|76,69,75,79,44,56,58,72|80|0|-6|-3
Ilias Koutsoupias|2001-05-10|25|GRE|CM|169|1260|2027||0|||67,62,70,74,61,55,68,72|68|1|-0.1|0
Justin Heekeren|2000-11-27|26|GER|GK|169|500|2028|right|196||3,0,0|63,64,70,61,70,64,62,43|66|0|1.3|1
Mattis Seghers|2009-01-19|17|BEL|GK|169|700|2027||0|||64,64,62,56,62,58,58,44|72|1|-9|2
Jayden Onia Seke|2009-05-08|17|BEL|ST|169|700|2027||0|||64,63,52,60,18,60,50,55|70|1|-7.9|3
Noa Ojea|2009-08-10|17|BEL|ST|169|700|2027||0|||63,61,55,61,27,60,55,59|70|1|-7.8|6
Killian Sardella|2002-05-02|24|BEL|RB|169|2500|2027|right|174||32,0,1|77,49,65,71,73,60,63,75|75|0|-1.8|-3
Marco Kana|2002-08-08|24|BEL|CB|169|3000|2027|right|182||31,0,0|62,32,66,60,78,68,75,64|73|0|-2.3|0
Joshua Nga Kana|2009-06-13|17|BEL|RW|169|700|2026|right|0||3,0,0|65,56,57,63,32,42,43,59|73|1|-7.6|1
Noah Kalonji|2009-04-22|17|BEL|CM|169|700|2028||0|||58,54,65,63,56,47,52,63|72|1|-8|1
Ali Maamar|2005-03-23|21|MAR|RB|169|2500|2027|right|182||29,0,3|73,51,66,71,72,69,68,75|79|0|-7.3|-3
Tristan Degreef|2005-01-19|21|BEL|RW|169|3000|2027|right|177||39,4,3|81,63,65,76,40,47,51,71|77|0|-7|0
Adriano Bertaccini|2000-08-13|26|BEL|ST|169|4000|2028|right|173||37,7,7|77,77,72,76,31,61,59,70|73|0|-0.1|0
Jonas Omlin|1994-01-10|32|SUI|GK|170|800|2028|right|190|||75,72,72,65,70,66,63,51|72|0|0.3|0
Nicolas Vouilloz|2001-05-11|25|SUI|CB|170|1500|2027|right|184||7,0,0|63,37,64,61,73,67,71,65|69|0|-0.4|0
Bećir Omeragić|2002-01-20|24|SUI|CB|170|2500|2028|right|186|||62,43,64,61,75,74,73,69|73|0|-3.2|-1
Metinho|2003-04-23|23|BRA|CM|170|8000|2029|right|178||7,0,0|72,70,81,76,70,61,72,83|78|0|-4.9|-1
Keigo Tsunemoto|1998-10-21|28|JAP|RB|170|2500|2027|right|175||5,0,0|78,48,71,73,68,58,67,76|71|0|-0.7|0
Philip Otele|1999-04-15|27|NGA|LW|170|4000|2027|right|178||18,3,1|79,65,71,78,43,50,56,75|73|0|-0.9|0
Ludwig Małachowski Thorell|2005-02-25|21|SWE|CM|170|550|2028|right|176|||62,57,63,72,61,52,59,68|70|0|-8|0
Žan Celar|1999-03-14|27|SLO|ST|170|4000|2027|right|186|||69,77,65,75,35,72,71,69|73|0|-1.3|-1
Xherdan Shaqiri|1991-10-10|35|SUI|AM|170|1500|2026|left|169||10,4,2|65,78,80,80,42,42,59,68|76|0|-2.6|-3
Kazeem Olaigbe|2003-01-02|23|BEL|LW|170|4000|2026|right|178|222|31,0,1|81,66,69,76,35,51,64,76|75|0|-4|0
Mirko Salvi|1994-02-14|32|SUI|GK|170|100|2026|right|188||2,0,0|59,61,64,58,66,64,60,43|62|0|3.3|3
Andrej Bačanin|2007-03-07|19|SRB|DM|170|3000|2029|right|187||5,0,0|60,55,66,66,73,72,74,74|80|0|-9.9|-3
Aaron Malouda|2005-11-30|21|FRA|RW|170|500|2028|right|183|||68,61,60,65,30,46,53,59|71|0|-7.6|-3
Asane Sow|2006-05-02|20|ITA|ST|170|675|2028||0|||71,63,55,65,27,63,60,63|72|1|-8.6|-2
Clément Michelin|1997-05-11|29|FRA|RB|170|1200|2028|right|179|||73,47,65,68,68,58,55,73|68|0|1.3|1
Flavius Daniliuc|2001-04-27|25|AUT|CB|170|5000|2027|right|188||7,1,1|68,42,67,59,76,78,82,72|75|0|-1.9|-2
Gabriel Sigua|2005-06-30|21|GEO|CM|170|2500|2027|right|190||2,0,0|63,64,71,72,68,71,74,78|76|0|-7.8|-1
Kevin Rüegg|1998-08-05|28|SUI|RB|170|800|2026|right|173||4,0,0|69,51,66,67,66,54,56,69|66|0|0.9|1
Moussa Cissé|2003-04-29|23|FRA|LB|170|500|2027|left|178||3,0,0|66,48,63,60,65,52,62,68|66|0|-3.5|2
Giacomo Koloto|2008-01-31|18|SUI|ST|170|3000|2029||180|||74,72,60,65,31,62,62,66|77|0|-10.6|0
Jonas Harder|2005-09-30|21|ITA|CM|170|1200|2027|right|178|||61,63,71,71,61,57,61,72|74|0|-8.2|0
Kaio Eduardo|2005-04-29|21|BRA|ST|170|300|2028|right|188||2,0,0|66,60,53,62,23,62,62,57|65|0|-6.4|4
Bennett Hoch|2007-11-14|19|SUI|GK|170|375|2029||184|||66,62,60,61,60,62,65,39|69|1|-8.5|0
Renato|2008-04-18|18|BRA|GK|170|375|2029||198|||63,59,58,53,69,66,60,41|73|1|-8.3|-2
Akpe Victory|2006-07-19|20|NGA|CB|170|675|2029||0|||59,38,56,50,68,64,67,61|72|1|-9.1|-1
Simon Caillet|2006-07-05|20|SUI|GK|170|675|2026||193|||66,68,65,63,66,68,60,45|73|1|-10.1|0
Gjan Ajdin|2007-01-13|19|SUI|DM|170|375|2029|right|187|||50,49,61,59,61,60,61,63|69|1|-7|2
Adriano Onyegbule|2006-06-23|20|SUI|AM|170|100|2026|right|184|||60,53,56,57,28,44,48,49|64|0|-3.6|0
Gezim Pepsi|1998-07-12|28|KOS|CM|170|675|2027||0|||62,60,67,68,61,58,60,71|65|1|0.8|1
Agon Rexhaj|2007-03-24|19|SUI|RW|170|375|2026|left|182|||64,56,59,63,26,42,48,61|70|1|-7.3|-1
Anatoliy Trubin|2001-08-01|25|UKR|GK|171|25000|2027|right|199||48,1,0|86,81,84,75,93,77,79,64|84|0|-1.8|-2
Clément Lenglet|1995-06-17|31|FRA|CB|171|4000|2026|left|186|34|24,0,1|68,41,72,64,77,80,80,70|76|0|0.5|1
Alessandro Circati|2003-10-10|23|AUS|CB|171|12000|2028|right|191||36,1,1|67,38,72,64,84,79,81,75|82|0|-5.4|-4
Enzo Barrenechea|2001-05-22|25|ARG|DM|171|12000|2028|right|186||41,2,0|66,64,78,74,81,79,87,81|79|0|-2.2|-2
Alexander Bah|1997-12-09|29|DEN|RB|171|7000|2028|right|183||9,2,0|80,54,70,76,78,69,73,78|76|0|-0.7|-1
Fredrik Aursnes|1995-12-10|31|NOR|CM|171|15000|2028|right|181||48,4,7|75,71,91,81,77,72,76,85|82|0|-1|-1
Heorhiy Sudakov|2002-09-01|24|UKR|AM|171|25000|2028|both|177||43,4,5|82,74,84,88,49,63,71,83|84|0|-3.6|-3
Dodi Lukébakio|1997-09-24|29|BEL|RW|171|15000|2029|left|184||25,2,5|82,74,80,83,39,64,67,78|80|0|-1.4|-2
Jakub Kamiński|2002-06-05|24|POL|LW|171|17000|2030|right|179||36,7,5|84,76,76,86,42,57,66,78|84|0|-4.1|-6
Vangelis Pavlidis|1998-11-21|28|GRE|ST|171|28000|2028|both|186||50,27,6|84,85,75,80,41,82,84,73|83|0|-2.5|-3
Manu Silva|2001-06-12|25|POR|DM|171|7000|2029|right|190||11,0,0|57,63,79,73,75,81,82,78|76|0|-1.7|-2
Leandro Barreiro|2000-01-03|26|LUX|CM|171|18000|2028|right|174||47,5,7|79,72,82,89,74,66,71,83|80|0|-2|-2
Andreas Schjelderup|2004-06-01|22|NOR|LW|171|30000|2027|right|177||42,10,8|85,79,83,85,50,59,71,87|88|0|-5.6|-6
Jhon Durán|2003-12-13|23|COL|ST|171|15000|2029|left|185|167|27,6,3|79,80,75,80,35,78,81,77|84|0|-4.8|-6
Samuel Soares|2002-06-15|24|POR|GK|171|3000|2026|right|190||3,0,0|77,74,72,70,74,71,72,56|75|0|-2.8|-2
Gianluca Prestianni|2006-01-31|20|ARG|RW|171|20000|2028|right|166||39,3,6|88,69,80,83,45,41,57,78|86|0|-7.2|-3
Samuel Dahl|2003-03-04|23|SWE|LB|171|13000|2028|left|174||49,2,2|85,57,78,80,81,64,65,79|82|0|-5|-3
Rafa Silva|1993-05-17|33|POR|AM|171|4000|2027|right|172||34,11,3|75,78,80,84,46,53,57,71|78|0|-0.1|0
Gabriel Índio|2008-07-26|18|BRA|CB|171|3750|2027||0|||61,36,62,58,74,70,70,66|81|1|-10.6|-1
Souffian El Karouani|2000-10-19|26|MAR|LB|171|15000|2028|left|178|168|48,3,17|83,58,81,78,80,71,77,84|80|0|-2.6|-3
João Palhinha|1995-07-09|31|POR|DM|171|15000|2027|right|190||45,7,3|64,70,78,78,85,86,93,85|82|0|-1.1|-1
Tomás Araújo|2002-05-16|24|POR|CB|171|30000|2028|right|187||35,1,2|78,46,73,66,87,84,84,78|86|0|-3.6|-4
Diogo Ferreira|2007-02-10|19|POR|GK|171|800|2026|left|191|||66,65,68,54,68,65,66,46|72|0|-10.1|0
Daniel Banjaqui|2008-03-24|18|POR|RB|171|5000|2030|right|184||2,0,0|75,55,70,74,68,69,58,78|81|0|-10.1|-1
José Neto|2008-04-19|18|POR|LB|171|3000|2030|left|184||3,0,0|72,49,64,71,69,64,59,71|77|0|-10.3|3
Anísio Cabral|2008-02-15|18|POR|ST|171|5000|2030|left|187||6,2,0|75,74,58,67,30,71,68,64|81|0|-10.1|-1
Alexander Nübel|1996-09-30|30|GER|GK|172|12000|2028|right|193||48,0,2|82,78,88,76,83,82,79,57|82|0|-1.2|-1
Wilfred Ndidi|1996-12-16|30|NGA|DM|172|8000|2027|right|183||31,3,1|69,61,77,75,80,76,78,84|78|0|-0.8|-1
Salih Özcan|1998-01-11|28|TUR|DM|172|3500|2028|right|182||14,0,0|65,59,75,68,71,69,78,79|73|0|-0.6|-1
Milot Rashica|1996-06-28|30|KOS|RW|172|3500|2026|right|178||28,2,3|75,72,68,81,41,51,61,73|74|0|0.6|1
Kartal Yılmaz|2000-11-04|26|TUR|DM|172|2500|2027|right|174||19,0,2|65,60,72,71,73,60,72,75|71|0|-0.3|0
Oh Hyeon-gyu|2001-04-12|25|KOR|ST|172|15000|2028|right|187||46,17,6|81,80,75,78,32,81,83,77|80|0|-2.3|-3
Orkun Kökçü|2000-12-29|25|TUR|CM|172|25000|2029|both|175||38,8,11|82,76,88,82,74,60,73,89|82|0|-2.6|-2
Kassoum Ouattara|2004-10-14|22|CIV|LB|172|12000|2027|left|184||22,0,3|80,59,74,78,79,78,80,82|84|0|-6.3|-4
Emmanuel Agbadou|1997-06-17|29|CIV|CB|172|16000|2029|right|185||33,1,3|71,47,74,69,83,82,81,77|80|0|-1.4|-1
Junior Olaitan|2002-05-09|24|BEN|AM|172|7000|2028|right|174||31,4,2|81,76,77,76,44,52,66,75|78|0|-2.8|-1
Ernest Poku|2004-01-28|22|NED|RW|172|25000|2029|right|176|107|49,6,10|87,79,80,85,44,61,68,81|87|0|-6.5|-6
Václav Černý|1997-10-17|29|CZE|RW|172|7000|2027|left|182||33,6,8|80,68,77,79,42,58,62,77|76|0|0|0
Leandro Trossard|1994-12-04|32|BEL|LW|172|18000|2026|right|172||52,10,11|88,83,88,84,50,56,68,79|84|0|-3.3|-3
Fabio Miretti|2003-08-03|23|ITA|CM|172|15000|2027|right|180||31,1,3|74,71,84,84,70,62,81,83|82|0|-4.7|-3
Taylan Bulut|2006-01-19|20|GER|RB|172|5000|2029|right|188||9,0,0|74,56,73,69,72,73,78,80|80|0|-8.7|-2
Mustafa Hekimoğlu|2007-04-22|19|TUR|ST|172|5000|2027|right|186||18,1,0|74,74,66,69,27,72,71,73|80|0|-9.2|-1
Dušan Vlahović|2000-01-28|26|SER|ST|172|35000|2028|left|190||23,10,2|82,87,70,77,32,83,90,80|83|0|-2.1|-2
İlhan Fakılı|2006-01-20|20|TUR|LW|172|3150|2027|right|0|||78,65,68,74,38,52,52,68|79|1|-9.2|-1
Rıdvan Yılmaz|2001-05-21|25|TUR|LB|172|5000|2027|left|174||25,0,1|80,55,69,73,77,58,65,76|74|0|-0.7|-1
Tiago Djaló|2000-04-09|26|POR|CB|172|7000|2027|right|190||18,2,0|66,47,68,60,79,76,83,73|76|0|-1.6|-2
Ümit Akdağ|2003-10-06|23|ROU|CB|172|6000|2027|left|192||30,1,2|64,40,69,64,76,82,84,69|77|0|-5|-1
Emirhan Topçu|2000-10-11|26|TUR|CB|172|7000|2027|left|188||26,1,0|68,47,66,64,79,76,83,73|76|0|-1.5|-1
Yasin Özcan|2006-04-20|20|TUR|CB|172|5000|2026|left|185|1|8,0,0|68,44,66,63,76,74,77,69|80|0|-9.1|-2
Amir Murillo|1996-02-11|30|PAN|RB|172|7000|2027|right|185||39,3,3|73,59,76,77,81,80,76,83|78|0|-0.1|0
Can Keleş|2001-09-02|25|AUT|RW|172|1200|2027|left|180||24,0,1|75,60,61,73,36,53,52,65|68|0|0.9|1
Doğan Alemdar|2002-10-29|24|TUR|GK|172|1500|2029|right|192|||72,74,69,62,74,67,66,53|73|0|-2.3|-3
Semih Kılıçsoy|2005-08-15|21|TUR|ST|172|11000|2027|right|178||27,4,0|80,81,67,78,36,66,78,73|84|0|-7|-4
Emir Yaşar|2006-01-16|20|TUR|GK|172|100|2027|right|190|||55,62,58,49,59,56,55,38|65|0|-5|1
Álvaro Montero|1995-03-29|31|COL|GK|173|2500|2029|right|201|||76,75,75,68,84,73,69,53|76|0|-0|0
Lautaro Di Lollo|2004-03-10|22|ARG|CB|173|7000|2028|right|187|||67,42,69,63,80,75,79,71|79|0|-7|-2
Lautaro Blanco|1999-02-19|27|ARG|LB|173|4000|2027|left|176|||75,52,69,74,75,63,70,78|73|0|-1.2|-1
Nicolás Figal|1994-04-03|32|ARG|CB|173|250|2026|right|180|||58,37,60,58,69,63,63,57|65|0|1.8|1
Leandro Paredes|1994-06-29|32|ARG|DM|173|5000|2027|right|182||2,0,0|62,59,79,74,79,75,83,82|78|0|-1.2|-2
Rodrigo Battaglia|1991-07-12|35|ARG|DM|173|500|2026|right|187|||46,58,74,66,74,76,77,64|71|0|-1.1|-1
Carlos Palacios|2000-07-20|26|CHI|AM|173|3000|2028|right|180|||71,70,78,70,44,57,66,68|72|0|-0.9|-1
Tomás Belmonte|1998-05-27|28|ARG|DM|173|3000|2027|right|181|||61,57,72,69,75,64,73,78|72|0|-1.1|-1
Milton Giménez|1996-08-12|30|ARG|ST|173|2500|2026|right|184|||77,77,64,69,36,68,67,66|73|0|-0.1|0
Tomás Aranda|2007-05-09|19|ARG|AM|173|9000|2028|right|172|||79,68,75,81,48,55,58,77|83|0|-9.3|-1
Ángel Romero|1992-07-04|34|PAR|RW|173|600|2027|right|176|||75,66,72,73,36,43,58,62|71|0|-0.6|-1
Leandro Brey|2002-09-21|24|ARG|GK|173|1500|2028|right|191|||73,69,73,63,71,70,67,49|75|0|-2.5|-4
Javier García|1987-01-29|39|ARG|GK|173|25|2028|right|180|||63,65,66,58,57,60,59,41|63|0|2|2
Williams Alarcón|2000-11-29|26|CHI|CM|173|3000|2027|right|182|||64,70,77,72,65,59,68,77|72|0|-1|-1
Miguel Merentiel|1996-02-24|30|URU|ST|173|4500|2026|right|176|||75,79,69,78,36,66,71,76|75|0|-0.6|0
Leandro Lozano|1998-12-19|28|URU|RB|173|4000|2029|right|170|||75,59,73,76,74,57,66,76|73|0|-1.3|-1
Milton Delgado|2005-06-16|21|ARG|DM|173|10000|2028|right|166|||78,64,78,76,83,56,71,77|82|0|-8|-3
Leonel Flores|2007-02-06|19|ARG|ST|173|750|2028||0|||70,64,58,64,24,61,59,57|74|1|-9.2|-1
Alan Velasco|2002-07-27|24|ARG|LW|173|2800|2027|right|167|||79,66,70,74,39,43,52,70|73|0|-2.8|1
Sebastián Villa|1996-05-19|30|COL|LW|173|6000|2026|right|179|||80,75,74,78,41,57,66,81|77|0|-1|-1
Camilo Rey Domenech|2006-03-10|20|ARG|DM|173|400|2028|right|178|||57,50,61,63,62,58,63,65|70|0|-7.2|-1
Dylan Gorosito|2006-02-03|20|ARG|CB|173|1350|2029||0|||58,36,61,54,71,68,70,66|73|1|-9.9|1
Santiago Ascacíbar|1997-02-25|29|ARG|DM|173|5500|2028|right|169|||68,58,76,81,78,64,67,79|75|0|-0.8|-1
Marco Pellegrino|2002-07-18|24|ARG|CB|173|3500|2028|left|184|||63,43,70,57,77,74,73,64|74|0|-3.3|-1
Malcom Braida|1997-05-17|29|ARG|LB|173|2500|2027|right|175|||76,49,70,72,69,54,66,79|71|0|0.4|1
Adam Bareiro|1996-07-26|30|PAR|ST|173|4000|2027|right|180|||74,79,67,75,31,67,74,70|75|0|-0.5|-1
Enner Valencia|1989-11-04|37|ECU|ST|173|1000|2027|right|177||3,0,0|68,82,74,75,30,67,67,58|75|0|-2.1|-2
Ayrton Costa|1999-07-12|27|ARG|CB|173|5000|2027|left|179|||70,43,64,67,80,72,73,73|75|0|-1.8|-2
Facundo Herrera|2006-07-11|20|ARG|CB|173|1350|2028||0|||61,38,59,50,72,69,69,61|76|1|-10.1|-2
Julian Faye Lund|1999-05-20|27|NOR|GK|174|300|2027|right|185|||63,67,66,60,60,59,61,43|64|0|1.5|1
Villads Nielsen|2005-01-29|21|DEN|CB|174|1800|2027|right|192||6,0,0|57,36,63,58,72,72,76,62|76|0|-8.4|-2
Odin Bjørtuft|1998-12-19|28|NOR|CB|174|4500|2027|right|188||14,1,0|67,39,67,61,75,79,81,68|74|0|-1.6|-1
Haitam Aleesami|1991-07-31|35|NOR|CB|174|225|2026|left|183||10,1,0|50,37,68,58,71,68,69,58|67|0|-0.3|0
Jostein Gundersen|1996-04-02|30|NOR|CB|174|1500|2027|right|186||9,0,0|58,36,65,59,74,72,73,65|71|0|0.7|0
Patrick Berg|1997-11-24|29|NOR|DM|174|8000|2027|right|178||17,0,3|70,65,78,74,79,70,74,79|77|0|-0.7|-1
Sondre Auklend|2003-06-10|23|NOR|CM|174|3000|2027|right|172||12,0,1|69,62,79,76,63,55,63,75|77|0|-4.4|-4
Andreas Helmersen|1998-03-15|28|NOR|ST|174|1200|2027|left|190||13,1,0|68,69,54,68,28,72,68,68|68|0|0.5|0
Jens Petter Hauge|1999-10-12|27|NOR|LW|174|12000|2027|right|184||15,6,6|83,78,80,77,38,62,64,74|78|0|-2.3|-2
Ole Didrik Blomberg|2000-06-12|26|NOR|RW|174|3500|2027|right|177||10,2,4|79,68,72,74,41,49,58,72|73|0|-0.9|-1
Nikita Haikin|1995-07-11|31|NOR|GK|174|3000|2026|right|188||14,0,0|79,79,77,68,75,72,74,54|77|0|-0.1|0
Ulrik Saltnes|1992-11-10|34|NOR|CM|174|600|2028|right|187||7,1,0|53,64,80,74,62,67,73,66|71|0|-0.5|-1
Fredrik André Bjørkan|1998-08-21|28|NOR|LB|174|3500|2028|left|180||13,0,3|74,54,69,71,76,63,72,74|73|0|-0.7|-1
Joshua Kitolano|2001-08-03|25|NOR|DM|174|2500|2029|right|170||33,5,2|65,63,72,70,76,53,64,76|71|0|0.1|0
Ola Brynhildsen|1999-04-27|27|NOR|ST|174|2500|2029|right|175|||72,75,63,72,28,64,66,70|71|0|-0.7|-1
Sondre Brunstad Fet|1997-01-17|29|NOR|CM|174|1800|2027|both|177||12,4,1|69,65,71,76,65,56,65,73|70|0|0.9|1
Fredrik Sjøvold|2003-08-17|23|NOR|RB|174|10000|2027|right|174||14,1,0|83,59,75,81,76,63,72,83|82|0|-5.3|-5
Joel Mvuka|2002-11-12|24|NOR|RW|174|1500|2026|right|176||17,0,0|75,66,61,72,32,47,58,68|73|0|-1.7|-3
Magnus Riisnæs|2004-11-04|22|NOR|CM|174|2000|2028|right|182||2,0,0|63,67,71,75,63,60,68,78|75|0|-6.4|-1
Isak Dybvik Määttä|2001-09-19|25|NOR|LB|174|1500|2027|left|189||11,0,0|73,51,67,68,67,71,69,71|69|0|0.4|0
Håkon Evjen|2000-02-14|26|NOR|CM|174|5000|2027|left|178||14,2,2|72,69,77,81,66,62,74,76|74|0|-1.3|-1
Isak Sjong|2007-01-08|19|NOR|GK|174|50|2026|right|185|||53,53,58,49,49,49,51,38|60|0|-3.6|2
August Mikkelsen|2000-10-24|26|NOR|AM|174|500|2026|right|167|||69,60,65,67,35,38,42,63|64|0|1.5|1
Vitinho|1999-07-23|27|BRA|RB|175|9000|2028|right|174|||82,63,77,81,72,70,71,84|77|0|-2.4|-2
Arthur Chaves|2001-01-29|25|BRA|CB|175|5000|2028|right|188|104|16,2,0|68,45,62,55,79,76,80,66|75|0|-1.6|-2
Mateo Ponte|2003-05-24|23|URU|RB|175|2000|2027|right|183|||72,51,70,69,69,67,69,76|74|0|-4.5|-2
Nahuel Ferraresi|1998-11-19|28|VEN|CB|175|4500|2028|right|190|||63,37,66,61,78,76,76,69|74|0|-1.7|-2
Cristian Medina|2002-06-01|24|ARG|CM|175|9000|2028|right|178|||72,70,79,84,70,64,75,80|79|0|-3.6|-4
Júnior Santos|1994-10-11|32|BRA|RW|175|3000|2028|right|188|||74,75,77,78,37,57,67,75|76|0|-0.8|-1
Danilo Santos|2001-04-29|25|BRA|CM|175|32000|2028|left|177||2,0,0|74,78,88,85,76,70,80,85|83|0|-2.8|-3
Tiquinho Soares|1991-01-17|35|BRA|ST|175|800|2027|right|187|||68,77,70,68,32,75,73,64|73|0|-1.6|-2
Álvaro Montoro|2007-04-17|19|ARG|LW|175|10000|2028|right|170|||85,66,71,80,37,45,47,76|85|0|-9.3|-3
Matheus Martins|2003-07-16|23|BRA|LW|175|6000|2027|right|183|||83,67,73,77,44,59,69,71|80|0|-5|-5
Gabriel Batista|1998-06-03|28|BRA|GK|175|4000|2027|right|191||39,0,1|80,77,71,75,78,72,74,58|76|0|-1.1|-1
Alex Telles|1992-12-15|34|BRA|LB|175|2800|2028|left|181|||72,61,83,82,79,71,73,79|78|0|-2.6|-3
Jordan Barrera|2006-04-11|20|COL|AM|175|2500|2028|right|180|||73,68,71,73,37,54,57,65|78|0|-9.3|-4
Warleson|1996-08-31|30|BRA|GK|175|2000|2026|right|190||19,0,0|69,76,77,72,75,75,65,51|74|0|0.6|0
Arthur Cabral|1998-04-25|28|BRA|ST|175|9000|2027|right|186|||82,77,66,74,37,79,78,74|77|0|-2.2|-2
Marçal|1989-02-19|37|BRA|LB|175|200|2028|left|178|||59,49,72,71,73,62,61,63|67|0|-0.1|0
Hakim Ziyech|1993-03-19|33|MOR|RW|175|3000|2026|left|180|||75,71,79,85,46,53,61,72|77|0|-2.2|-2
Allan|1991-01-08|35|BRA|DM|175|1000|2027|right|175|||54,59,76,74,78,63,77,73|74|0|-2.1|-2
Anthony|2005-07-12|21|BRA|CB|175|300|2029|left|192|||55,28,52,44,64,64,66,54|68|0|-6.6|0
Paulinho|1995-01-03|31|BRA|LB|175|400|2028|left|178||19,3,1|66,56,64,66,64,56,65,71|65|0|3.2|3
Kaio Pantaleão|1995-09-18|31|BRA|CB|175|1800|2027|right|186|||64,41,60,64,76,74,77,62|72|0|0.3|1
Lucas Monzón|2001-09-29|25|URU|CB|175|550|2028|left|185|||57,35,59,53,69,61,67,66|65|0|0.7|0
Kadir Barría|2007-07-18|19|PAN|ST|175|2000|2028|right|183|||72,69,62,65,26,67,63,67|75|0|-10.1|0
Kadu|2005-08-16|21|BRA|CB|175|900|2026||0|||59,36,55,52,71,68,68,63|73|1|-8.6|-3
Kauan Toledo|2006-04-15|20|BRA|RW|175|900|2027|right|177|||73,57,64,68,29,42,53,66|72|1|-9.6|-1
Huguinho|2007-06-04|19|BRA|DM|175|300|2029|right|170|||59,48,63,59,61,47,48,67|70|0|-6.9|-2
Lucas Villalba|2001-05-11|25|URU|RW|175|1500|2028|right|182|||70,70,72,68,38,51,63,68|69|0|-0.3|0
Edenilson|1989-12-18|37|BRA|CM|175|250|2028|right|175|||52,60,80,71,64,51,62,60|68|0|-0.3|0
Danilo Pereira|1999-04-07|27|BRA|ST|175|1500|2027|right|174|210|38,5,3|77,72,63,68,25,53,67,65|69|0|0.8|1
Domingos Andrade|2003-05-07|23|ANG|DM|175|900|2027|right|183|||61,54,71,63,66,64,73,63|69|1|-4.1|0
Víctor Gómez|2000-04-01|26|ESP|RB|176|10000|2027|right|171||52,2,10|85,56,75,75,80,69,67,80|78|0|-2|-2
Sikou Niakaté|1999-07-10|27|MLI|CB|176|6000|2027|left|186||24,0,1|73,39,68,62,78,75,81,71|76|0|-1.7|-2
Vitor Carvalho|1997-05-27|29|BRA|DM|176|4000|2027|right|186||30,4,2|62,58,74,72,72,75,81,79|73|0|0.5|1
Diogo Travassos|2004-03-31|22|POR|RB|176|6000|2030|right|178||29,5,3|79,59,71,76,75,68,71,79|80|0|-5.9|-4
João Moutinho|1986-09-08|40|POR|CM|176|500|2026|right|170||53,1,3|57,66,84,74,66,57,63,65|72|0|0.2|0
Fran Navarro|1998-02-03|28|ESP|ST|176|4000|2028|right|179||51,11,3|78,74,69,74,28,72,66,74|73|0|-0.4|0
Pau Víctor|2001-11-26|25|ESP|ST|176|15000|2029|right|184||52,17,6|77,83,70,80,37,78,83,78|80|0|-2.5|-3
Gabriel Silva|2002-03-22|24|BRA|LW|176|7000|2026|right|177||36,9,1|83,70,69,80,39,52,59,76|77|0|-2.5|-2
Tiago Sá|1995-01-11|31|POR|GK|176|300|2026|right|186||1,0,0|68,67,64,63,65,69,61,49|66|0|2.7|3
Gustaf Lagerbielke|2000-04-10|26|SWE|CB|176|10000|2029|right|193||53,3,0|69,44,67,64,79,88,84,72|78|0|-2.3|-2
Tommy Marqués|2006-10-30|20|ESP|DM|176|2250|2027|right|186||2,0,0|61,57,68,65,73,70,72,69|76|1|-9.1|-1
Jovan Milošević|2005-07-31|21|SRB|ST|176|7000|2028|right|190||19,7,2|73,81,61,68,33,75,82,66|82|0|-7.4|-3
Jonas Wind|1999-02-07|27|DEN|ST|176|4000|2028|right|190||11,1,0|73,74,63,69,33,83,77,70|73|0|-1.1|-1
Mario Dorgeles|2004-08-07|22|CIV|RW|176|10000|2029|left|177||36,5,3|80,67,77,85,42,58,69,73|81|0|-6|-1
Ricardo Horta|1994-09-15|32|POR|LW|176|9000|2027|right|173||49,18,12|79,81,85,85,40,50,64,74|81|0|-1.2|-1
Sergio Barcia|2000-12-31|25|ESP|CB|176|500|2029|right|186|||57,33,56,55,69,62,64,61|64|0|1|1
Denis Huseinbašić|2001-07-03|25|BIH|CM|176|2000|2030|right|184||16,0,0|62,64,72,74,65,62,74,73|70|0|0.3|0
Bright Arrey-Mbi|2003-03-26|23|GER|CB|176|9000|2028|left|187||41,0,0|71,47,72,58,82,79,81,70|80|0|-5.5|-2
Jean-Baptiste Gorby|2002-07-25|24|FRA|CM|176|9000|2027|right|183||49,4,1|72,71,81,80,68,65,84,83|79|0|-3.2|-2
Bernardo|2002-07-23|24|BRA|GK|176|5000|2029|left|196||34,0,0|79,77,77,67,83,70,69,58|79|0|-3.2|-4
Demir Ege Tıknaz|2004-08-17|22|TUR|DM|176|8000|2030|right|193||29,2,3|63,58,77,71,75,85,85,81|80|0|-5.8|-1
Adrian-Leon Barišić|2001-07-19|25|BIH|CB|176|4000|2029|right|192||12,0,0|60,35,67,62,74,82,82,64|74|0|-1.6|-2
Adrian Bajrami|2002-04-05|24|SUI|CB|176|2500|2030|left|188|||65,40,61,59,75,74,74,64|74|0|-3.1|0
Diego Rodrigues|2005-05-24|21|POR|CM|176|5000|2029|right|185||35,2,4|60,66,80,79,63,65,74,78|81|0|-6.9|-5
João Aragão|2008-03-24|18|POR|RW|176|500|2026|right|170||1,0,0|69,56,59,61,25,28,35,61|69|0|-7.7|4
Gabri Martínez|2003-01-22|23|ESP|LW|176|7000|2028|right|185||44,6,7|81,71,72,79,41,57,69,74|80|0|-4.2|-3
João Carvalho|2004-04-09|22|POR|GK|176|1500|2027|right|189||1,0,0|73,71,70,64,72,71,67,50|76|0|-6.6|-4
Viljami Sinisalo|2001-10-11|25|FIN|GK|177|1000|2028|right|190||12,0,0|70,64,76,64,70,58,68,50|69|0|0.6|1
Alistair Johnston|1998-10-08|28|CAN|RB|177|8000|2028|right|180||7,0,0|77,55,75,79,79,67,71,77|77|0|-2|-2
Jordan Lotomba|1998-09-29|28|SUI|RB|177|3500|2026|right|177||28,0,2|76,55,73,75,71,60,71,76|73|0|-0.4|-1
Liam Scales|1998-08-08|28|IRL|CB|177|5000|2029|left|187||46,1,3|67,43,70,61,79,73,80,72|75|0|-1.6|-1
Auston Trusty|1998-08-12|28|USA|CB|177|6000|2028|left|190||34,3,0|67,46,70,64,78,78,82,75|76|0|-1.9|-2
Jota|1999-03-30|27|POR|LW|177|5000|2029|right|176|||81,70,69,78,38,46,59,73|74|0|-1.7|-1
Benjamin Nygren|2001-07-08|25|SWE|AM|177|14000|2029|left|187||52,20,6|80,79,83,78,49,68,81,79|80|0|-2.6|-3
Kasper Høgh|2000-12-06|26|DEN|ST|177|12000|2028|right|186||14,6,3|82,79,72,81,29,72,76,81|78|0|-2.3|-2
Camilo Durán|2002-02-10|24|COL|ST|177|900|2027||0|||67,68,57,66,27,69,66,66|68|1|-1.9|-1
Landon Emenalo|2008-01-18|18|ENG|LB|177|500|2030|left|180|5||64,42,60,61,60,50,50,63|72|1|-7.4|0
Yang Hyun-jun|2002-05-25|24|KOR|RW|177|5000|2029|right|179||39,8,2|78,72,67,79,42,51,63,71|77|0|-2.1|-1
Luke McCowan|1997-12-09|29|SCO|CM|177|1500|2027|left|177||37,3,3|69,62,71,74,64,53,69,69|69|0|2.1|2
Sebastian Tounekti|2002-07-13|24|TUN|LW|177|5000|2029|right|182||43,4,2|77,68,75,78,42,58,66,74|78|0|-2.4|-2
Oliver Sørensen|2002-03-10|24|DEN|CM|177|6500|2029|left|184|78|42,1,1|66,67,81,78,70,69,78,78|77|0|-2.6|-1
Callum Osmand|2005-11-08|21|ENG|ST|177|500|2028|right|179||2,0,0|71,64,58,66,20,51,61,59|68|0|-7.6|1
Cameron Carter-Vickers|1997-12-31|28|USA|CB|177|9000|2028|right|183||12,0,0|69,45,66,70,81,76,83,73|77|0|-2.3|-2
Alex Oxlade-Chamberlain|1993-08-15|33|ENG|CM|177|1000|2026|right|180||10,2,0|59,63,79,75,66,64,68,75|72|0|0.4|1
Mika Baur|2004-07-09|22|GER|LW|177|1800|2026|both|172|||79,68,62,71,38,39,54,68|74|0|-6.6|-3
Haissem Hassan|2002-02-08|24|EGY|RW|177|3500|2026|left|175||38,0,3|78,64,70,78,43,49,62,68|74|0|-1.8|0
Sam Johnstone|1993-03-25|33|ENG|GK|177|2000|2027|right|193|21|17,0,1|78,76,79,72,77,74,73,53|77|0|-0.2|0
Shim Mheuka|2007-10-20|19|ENG|ST|177|800|2026|right|185|5|4,0,0|66,68,53,58,23,64,59,62|74|0|-9.1|-2
Ross Doohan|1998-03-29|28|SCO|GK|177|250|2027|right|186|||63,64,67,58,57,60,56,42|63|0|1.7|2
Joël van den Berg|2007-02-11|19|NED|CM|177|1500|2027|right|187||6,0,0|58,55,73,67,62,62,65,70|75|0|-10.3|1
Callum McGregor|1993-06-14|33|SCO|DM|177|2000|2027|left|178||47,2,2|58,61,83,70,77,67,76,77|76|0|-0.3|0
Dane Murray|2003-06-26|23|SCO|CB|177|350|2027|right|193||14,0,0|51,28,54,48,63,70,70,58|64|0|-3.5|3
James Forrest|1991-07-07|35|SCO|RW|177|300|2026|right|175||33,1,2|70,61,73,74,38,42,49,62|69|0|0.2|0
Colby Donovan|2006-09-07|20|SCO|RB|177|1500|2027|right|186||25,0,4|68,51,67,64,69,65,65,72|75|0|-8.6|-2
Anthony Ralston|1998-11-16|28|SCO|RB|177|1500|2026|right|178||31,1,0|75,51,62,71,69,62,65,72|69|0|0.6|1
Kieran Tierney|1997-06-05|29|SCO|LB|177|8000|2029|left|180||45,5,8|82,63,75,78,75,68,76,82|77|0|-0.7|-1
Chris Brady|2004-03-03|22|USA|GK|178|2500|2028|right|193|||76,71,73,70,73,70,68,56|78|0|-6.6|-3
Leonardo Barroso|2005-06-12|21|POR|RB|178|1000|2027|both|170|||73,49,62,67,67,52,58,71|74|0|-8.3|-3
Jack Elliott|1995-08-25|31|ENG|CB|178|2500|2027||195|||58,41,71,59,73,80,87,69|74|0|-0.5|0
Mbekezeli Mbokazi|2005-09-19|21|RSA|CB|178|3500|2028|left|177||3,0,0|69,42,70,65,76,68,73,69|77|0|-8.2|-2
Sam Rogers|1999-05-17|27|USA|CB|178|500|2027|right|193|||51,36,60,49,65,72,69,58|64|0|0.8|1
Anton Salétros|1996-04-12|30|SWE|CM|178|2500|2027|left|183||4,2,0|66,66,81,72,61,61,73,76|73|0|-0|0
Maren Haile-Selassie|1999-03-13|27|SUI|RW|178|1800|2029|right|180|||70,64,69,75,33,48,57,68|69|0|-0.1|0
Robert Lewandowski|1988-08-21|38|POL|ST|178|7000|2027|right|186||46,19,4|62,92,80,86,37,88,84,68|84|0|0.4|0
André Franco|1998-04-12|28|POR|AM|178|1200|2027|left|177|||73,65,70,68,39,50,56,69|68|0|0.2|0
Philip Zinckernagel|1994-12-16|32|DEN|RW|178|4000|2027|right|175|||78,71,78,82,42,53,61,70|77|0|-1.2|-2
Puso Dithejane|2004-07-24|22|RSA|RW|178|1000|2029||183|||72,66,63,68,31,50,58,65|72|0|-6.4|-2
Andrew Gutman|1996-10-02|30|USA|LB|178|1500|2026|left|180|||73,48,70,70,70,64,62,75|70|0|0.7|1
Robin Lod|1993-04-17|33|FIN|CM|178|1000|2027|left|179|||61,64,79,79,63,64,65,72|72|0|-0.1|0
Johan Gómez|2001-07-23|25|USA|ST|178|675|2028||0|||64,68,61,64,24,63,65,57|65|1|0.9|1
Jonathan Bamba|1996-03-26|30|CIV|LW|178|3500|2026|right|175|||80,70,71,77,43,45,57,77|74|0|-0.7|0
Andreas Hanche-Olsen|1997-01-17|29|NOR|CB|178|3500|2027|right|185||16,0,0|65,37,66,63,76,76,73,67|73|0|0.1|0
Mauricio Pineda|1997-10-17|29|USA|CB|178|1200|2028|right|185|||61,39,59,54,71,66,77,63|68|0|1|1
Anzor Mekvabishvili|2001-06-05|25|GEO|DM|178|2000|2027|right|174||5,0,2|63,64,71,68,71,60,71,75|70|0|-0.2|0
Jonathan Dean|1997-05-15|29|USA|RB|178|800|2026|right|173|||71,44,61,70,65,52,59,73|66|0|1.7|2
Jeffrey Gal|1993-04-06|33|USA|GK|178|75|2028||187|||62,59,66,62,57,65,63,40|62|0|3.1|3
Dean Boltz|2006-06-07|20|USA|ST|178|75|2026|right|188|||53,54,50,56,18,58,51,49|60|0|-3|3
David Poreba|2002-12-01|24|USA|AM|178|50|2027||182|||51,47,58,56,24,40,46,52|56|0|1.9|3
Noah Allen|2004-04-28|22|GRE|LB|178|2000|2027|left|175|193||76,51,69,74,68,59,63,72|74|0|-6.5|-1
Sergio Oregel|2005-05-16|21|USA|CM|178|1000|2027|right|175|||60,61,73,69,56,53,64,69|72|0|-8|0
Robert Turdean|2010-01-14|16|USA|AM|178|375|2027|right|170|||63,55,53,62,28,30,28,56|68|1|-5.9|6
Djé D'Avilla|2003-05-05|23|CIV|DM|178|4000|2027|right|191|||60,59,73,68,74,77,81,77|79|0|-4.9|-5
Josh Cohen|1992-08-18|34|USA|GK|178|100|2026|left|186|||69,63,64,59,61,63,58,43|64|0|1.2|2
Luis Malagón|1997-03-02|29|MEX|GK|179|5500|2026|right|180|||78,79,78,74,68,77,69,56|77|0|-0.7|-1
Emilio Lara|2002-05-18|24|MEX|RB|179|1800|2027|right|187|||69,51,69,71,68,69,69,79|71|0|-2.5|2
Israel Reyes|2000-05-23|26|MEX|RB|179|6500|2027|right|181||3,0,0|76,55,74,74,79,67,68,79|76|0|-1.9|-2
Kevin Álvarez|1999-01-15|27|MEX|RB|179|2000|2026|right|178|||74,49,69,71,70,54,63,74|70|0|-0.3|0
Edwin Cerrillo|2000-10-03|26|USA|DM|179|3500|2029|right|178|||65,56,75,71,72,68,74,79|73|0|-1.1|-1
Brian Rodríguez|2000-05-20|26|URU|LW|179|8000|2028|right|175||3,0,0|81,74,74,78,41,51,64,75|76|0|-1.9|-2
Carlos Álvarez|2003-08-06|23|ESP|AM|179|15000|2026|left|168||30,3,1|84,78,75,87,46,51,59,81|83|0|-4.8|-3
Henry Martín|1992-11-18|34|MEX|ST|179|2000|2026|right|177|||72,79,73,80,34,74,71,64|76|0|-2|-2
Alejandro Zendejas|1998-02-07|28|USA|RW|179|10000|2026|left|167||1,0,0|85,71,73,82,40,43,54,75|77|0|-2.4|-2
Víctor Dávila|1997-11-04|29|CHI|ST|179|3000|2026|left|173|||78,77,66,71,26,55,66,66|72|0|0.2|0
Isaías Violante|2003-10-20|23|MEX|LW|179|6000|2027|left|173|||82,69,69,80,42,48,59,73|80|0|-5.1|-3
Alan Cervantes|1998-01-17|28|MEX|DM|179|4500|2027|right|178|||66,61,72,75,76,70,77,77|74|0|-1.5|-2
Santiago Bueno|1998-11-09|28|URU|CB|179|10000|2027|right|191|21|34,4,2|65,46,70,60,82,82,82,70|78|0|-2.3|-2
Santiago Ramos Mingo|2001-11-21|25|ARG|CB|179|12000|2028|left|186|||74,42,70,65,82,81,80,73|79|0|-3.2|-3
Alexis Gutiérrez|2000-02-26|26|MEX|AM|179|4000|2028|left|181|||72,71,73,78,46,60,64,74|73|0|-1.4|-1
Fernando Tapia|2001-06-17|25|MEX|GK|179|1500|2027|right|185|||74,69,75,64,64,67,71,49|71|0|-0.2|0
Óscar Perea|2005-09-27|21|COL|LW|179|1500|2028|right|174||25,2,0|75,61,56,77,33,43,48,68|75|0|-7.3|-1
Raphael Veiga|1995-06-19|31|BRA|AM|179|7000|2027|left|176|205|1,0,0|77,76,77,85,46,56,68,77|78|0|-1|-1
Franco Rossano|2005-07-27|21|MEX|LB|179|2000|2029||178|||74,54,68,72,69,65,62,71|74|0|-8.1|-1
Cristian Borja|1993-02-18|33|COL|LB|179|1500|2026|left|182|||73,53,76,75,75,66,70,77|74|0|-0.4|0
Érick Sánchez|1999-09-27|27|MEX|CM|179|6000|2027|right|167|||75,71,77,81,69,51,64,81|75|0|-1.8|-2
Rodolfo Cota|1987-07-03|39|MEX|GK|179|200|2026|right|184|||68,73,73,65,62,65,64,47|69|0|0.4|1
César Lugo|2003-05-15|23|MEX|GK|179|1575|2026||189|||74,71,70,69,71,68,68,53|74|1|-4.7|-4
Miguel Vázquez|2004-02-07|22|MEX|CB|179|1500|2027|left|180|||61,38,64,59,75,65,68,64|72|0|-6.8|0
Dagoberto Espinoza|2004-04-17|22|MEX|RB|179|3000|2027||180|||75,54,71,72,72,66,69,73|77|0|-6.5|-3
Miguel Borja|1993-01-26|33|COL|ST|179|3800|2026|right|184|||74,82,73,79,34,74,77,69|78|0|-1.3|-1
Esteban Lozano|2003-03-10|23|MEX|ST|179|2000|2026|right|185|||77,72,63,64,26,68,71,67|72|0|-4.7|1
Yann Sommer|1988-12-17|38|SUI|GK|180|2000|2028|right|183||43,0,0|80,82,82,75,77,79,77,54|80|0|-0.1|0
Lee Han-beom|2002-06-17|24|KOR|CB|180|3000|2026|right|188||41,1,4|65,43,66,59,77,72,75,66|74|0|-2.6|0
Joel Ordóñez|2004-04-21|22|ECU|CB|180|33000|2028|right|188||46,4,0|74,50,77,68,89,83,86,76|90|0|-7.1|-5
Nicolò Tresoldi|2004-08-20|22|GER|ST|180|25000|2028|right|186||55,23,9|89,84,76,73,37,83,83,77|86|0|-6.3|-5
Freddie Potts|2003-09-12|23|ENG|DM|180|10000|2028|right|183||25,0,1|67,62,78,70,80,75,83,81|81|0|-4.9|-4
Carlos Forbs|2004-03-19|22|POR|RW|180|20000|2028|left|169||50,11,12|87,76,81,85,42,46,59,76|84|0|-6.7|-2
Hugo Vetlesen|2000-02-29|26|NOR|CM|180|5000|2028|right|174||35,5,6|73,66,80,79,65,59,68,76|74|0|-0.5|0
Jan Virgili|2006-07-26|20|ESP|LW|180|15000|2029|right|177||34,2,6|86,70,76,81,42,56,62,79|84|0|-7.7|-3
Cheveyo Tsawa|2006-12-09|20|SUI|CM|180|6000|2029|right|185|||69,66,77,76,68,68,74,80|82|0|-8.9|-3
Romeo Vermant|2004-01-24|22|BEL|ST|180|9000|2027|right|184||47,12,2|79,81,64,76,32,74,72,73|83|0|-5.9|-6
Hans Vanaken|1992-08-24|34|BEL|AM|180|5000|2027|right|195||57,12,7|70,77,91,80,52,72,80,72|81|0|-2.7|-3
Wisdom Mike|2008-09-24|18|GER|LW|180|5000|2026|both|176||5,0,0|78,65,65,74,34,47,49,72|81|0|-9.7|-2
Nordin Jackers|1997-09-05|29|BEL|GK|180|1200|2028|right|187||27,0,0|73,69,70,59,67,77,67,51|70|0|1.8|2
Matteo Dams|2004-03-09|22|BEL|LB|180|3500|2028|left|184|||74,61,73,72,74,64,72,74|76|0|-6.8|-1
Hugo Siquet|2002-07-09|24|BEL|RB|180|4000|2027|right|180||40,0,2|75,56,71,70,73,69,68,82|74|0|-1.8|0
Brandon Mechele|1993-01-28|33|BEL|CB|180|2800|2027|right|190||57,7,3|61,49,66,63,82,83,82,67|78|0|-0.9|-1
Samba Coulibaly|2008-04-04|18|FRA|CB|180|1250|2029||185|||59,30,58,51,68,70,63,62|74|1|-10.3|2
Jorne Spileers|2005-01-21|21|BEL|CB|180|3000|2027|right|188||32,1,1|62,38,65,57,74,76,78,66|78|0|-7.8|-3
Lynnt Audoor|2003-10-13|23|BEL|DM|180|1500|2028|right|182||12,0,1|59,56,71,66,68,65,73,73|72|0|-3.8|0
Kyriani Sabbe|2005-01-26|21|BEL|RB|180|8000|2027|right|175||39,3,4|78,55,77,77,76,61,69,79|83|0|-6.7|-3
Joaquin Seys|2005-03-28|21|BEL|LB|180|20000|2028|left|178||53,5,8|81,62,83,82,81,71,74,84|86|0|-7.4|-3
Mamadou Diakhon|2005-09-22|21|SEN|LW|180|7000|2028|right|180||34,2,9|79,70,74,79,39,54,62,72|80|0|-6.9|-1
Alejandro Granados|2006-05-30|20|ESP|CM|180|500|2026|left|180|||60,51,66,66,57,55,55,69|70|0|-7.7|0
Andrej Vasovic|2007-10-14|19|SUI|ST|180|1500|2029|right|187|||72,67,58,65,30,66,63,66|75|0|-10.4|1
Félix Lemaréchal|2003-08-07|23|FRA|AM|180|6000|2028|right|180||17,0,4|74,60,86,79,48,56,59,71|77|0|-4.6|-2
Argus Vanden Driessche|2007-04-22|19|BEL|GK|180|1250|2028||0||1,0,0|67,66,72,63,68,65,65,45|78|1|-10.8|-4
Tian Nai Koren|2009-07-31|17|SLO|AM|180|1250|2028|right|0|||69,62,62,65,34,52,48,62|73|1|-9|3
Gianluca Okon|2009-01-24|17|ITA|CM|180|1250|2029||0|||64,54,68,67,57,51,48,67|76|1|-9.2|1
Diant Ramaj|2001-09-19|25|GER|GK|181|7000|2028|right|189|99|33,0,1|81,80,80,72,71,80,76,56|79|0|-2|-2
Felix Beijmo|1998-01-31|28|SWE|CB|181|3000|2029|right|185||28,3,3|59,41,66,59,77,71,75,64|72|0|-0.3|0
Asger Sørensen|1996-06-05|30|DEN|CB|181|2000|2028|right|191||5,0,0|60,37,62,57,76,73,76,64|72|0|0.2|0
Ákos Markgráf|2005-06-30|21|HUN|CB|181|1125|2026||0|||59,37,63,56,70,68,71,63|75|1|-8.6|-1
Maher Carrizo|2006-02-19|20|ARG|RW|181|8000|2029|left|180||4,0,0|81,70,73,77,36,57,63,77|84|0|-8.6|-5
Magnus Mattsson|1999-02-25|27|DEN|CM|181|4000|2027|both|174||11,5,1|73,63,79,77,66,55,61,78|73|0|-1|-1
Mohamed Elyounoussi|1994-08-04|32|NOR|AM|181|4000|2028|right|178||38,10,10|72,74,81,82,44,57,63,71|77|0|-0.6|0
Thapelo Maseko|2003-11-11|23|RSA|RW|181|1125|2028|left|178||2,1,0|72,61,62,73,33,45,53,67|71|1|-4|0
Rodrigo Huescas|2003-09-18|23|MEX|RB|181|6000|2028|right|172||19,1,5|77,58,76,71,75,60,63,87|78|0|-4.5|-3
Andreas Cornelius|1993-03-16|33|DEN|ST|181|250|2026|left|193||22,3,2|63,66,67,59,18,76,72,55|66|0|2.2|2
Marcos López|1999-11-20|27|PER|LB|181|4000|2028|left|176||36,1,5|77,52,73,76,71,65,68,79|73|0|-0.4|0
Robert Silva|2005-04-13|21|BRA|LW|181|2500|2028|right|171||30,6,2|78,71,63,72,31,36,57,67|77|0|-7.1|-1
Kenay Myrie|2006-09-06|20|CRC|RB|181|900|2029|right|188|||66,44,63,67,64,67,65,73|74|0|-9.6|-3
Junnosuke Suzuki|2003-07-12|23|JPN|CB|181|3500|2029|right|180||25,1,1|71,42,67,64,79,66,72,69|76|0|-4.6|0
Mads Emil Madsen|1998-01-14|28|DEN|CM|181|2500|2027|left|189||33,1,3|62,63,77,72,68,66,75,71|71|0|0|0
Birger Meling|1994-12-17|32|NOR|LB|181|900|2026|left|173||26,0,0|69,53,68,75,72,54,62,74|70|0|1.3|1
Thomas Delaney|1991-09-03|35|DEN|CM|181|500|2026|left|182||24,0,2|54,59,81,73,64,58,69,72|71|0|-0.8|-1
Hunor Németh|2007-03-16|19|HUN|CM|181|500|2028|left|182|||59,52,66,65,58,52,58,63|70|0|-8|1
Rúnar Alex Rúnarsson|1995-02-18|31|ISL|GK|181|350|2026|right|186||1,0,0|67,71,67,63,63,64,62,54|67|0|2.2|2
Alex Král|1998-05-19|28|CZE|CM|181|2500|2028|right|186||21,0,0|65,61,76,71,67,64,67,79|71|0|-0.3|0
William Clem|2004-06-20|22|DEN|DM|181|3500|2026|right|191||31,1,0|59,60,72,66,73,83,82,76|78|0|-5.9|-2
Viktor Daðason|2008-06-30|18|ISL|ST|181|4000|2027|right|193||21,7,3|73,71,65,62,27,75,70,67|79|0|-9.8|0
Geovanni Ndjee|2007-09-25|19|CMR|ST|181|350|2028|right|188||4,0,0|60,64,50,55,18,59,61,57|70|0|-7.1|0
Tobias Breum-Harild|2007-10-25|19|DEN|GK|181|625|2029||0|||62,64,71,55,67,63,61,43|74|1|-9.9|-1
Hugo Souza|1999-01-31|27|BRA|GK|182|11000|2029|right|199|||82,78,82,72,83,75,77,57|80|0|-2.9|-3
Matheuzinho|2000-09-08|26|BRA|RB|182|8000|2027|right|171|||80,58,74,81,76,58,65,82|76|0|-2.1|-2
Gabriel Paulista|1990-11-26|36|BRA|CB|182|500|2026|right|185||16,0,1|54,41,65,59,77,70,76,59|72|0|-1.1|-2
João Pedro|2003-12-31|22|BRA|CB|182|4000|2029|right|192|||64,40,64,70,75,79,79,71|80|0|-7.3|-4
André Ramalho|1992-02-16|34|BRA|CB|182|800|2028|both|182|||55,42,66,59,79,70,73,64|72|0|-1.3|-1
Breno Bidon|2005-02-20|21|BRA|CM|182|22000|2028|left|178|||76,77,81,90,74,70,75,84|88|0|-7.7|-4
Rodrigo Garro|1998-01-04|28|ARG|AM|182|12000|2027|left|174|||83,74,80,81,46,59,63,80|78|0|-2.8|-2
Memphis Depay|1994-02-13|32|NED|ST|182|7000|2027|right|178||3,0,1|84,83,74,76,32,72,73,71|79|0|-1.5|-1
Vitinho|1993-10-09|33|BRA|LW|182|800|2028|right|180|||67,65,73,79,36,53,63,68|71|0|0.4|1
Gustavo Henrique|1993-03-24|33|BRA|CB|182|700|2026|right|194|||54,39,64,54,72,78,78,61|71|0|0.4|0
Raniele|1996-12-31|29|BRA|DM|182|4000|2027|right|184|||61,64,75,72,71,71,82,79|73|0|-0.3|0
Pedro Raul|1996-11-05|30|BRA|ST|182|2500|2027|right|193|||65,77,69,66,29,77,79,69|73|0|0.1|0
André Carrillo|1991-06-14|35|PER|CM|182|800|2027|right|180|||60,64,85,73,64,62,73,68|73|0|-1.7|-2
Pedro Milans|2002-03-24|24|URU|RB|182|1500|2028|right|171|||72,48,68,70,70,53,59,72|71|0|-2.2|1
Matheus Bidu|1999-05-04|27|BRA|LB|182|7000|2026|left|172|||84,57,76,79,72,64,70,80|76|0|-2.3|-2
Matheus Pereira|1998-02-25|28|BRA|CM|182|2500|2029|left|183|||64,65,73,76,67,62,68,75|71|0|-0.6|-1
Fabrizio Angileri|1994-03-15|32|ARG|LB|182|400|2027|left|185|||66,48,68,66,68,61,69,66|67|0|1.6|1
Allan|1997-03-03|29|BRA|DM|182|2500|2028|left|172|188||64,61,73,71,75,63,65,73|71|0|0.2|1
Kayke|2004-04-28|22|BRA|LW|182|1500|2026|right|176|||74,60,66,74,34,47,53,69|73|0|-6.3|-1
Charles|1996-06-19|30|BRA|DM|182|900|2027|right|187|||55,56,71,63,66,71,73,74|68|0|1.4|1
Kaio César|2004-02-15|22|BRA|RW|182|4000|2028|left|168|165|2,0,0|80,67,66,80,41,40,54,69|80|0|-6.7|-3
Felipe Longo|2005-03-05|21|BRA|GK|182|500|2028|right|189|||65,63,70,61,65,62,59,49|69|0|-8.3|1
Hugo Farias|1997-08-29|29|BRA|LB|182|700|2027|left|179|||69,43,66,64,65,59,62,68|65|0|1.9|2
André|2006-06-20|20|BRA|CM|182|16000|2028|right|183|||77,67,86,74,72,70,74,86|84|0|-8.6|-2
Zakaria Labyad|1993-03-09|33|MAR|AM|182|400|2026|both|175|||64,65,70,72,37,47,58,65|68|0|1.4|1
Luiz Gustavo|2006-01-02|20|BRA|CM|182|1125|2026|right|178|||63,61,68,74,60,54,60,70|73|1|-9.7|0
Iago Machado|2009-02-17|17|BRA|CB|182|625|2027||0|||55,32,54,50,65,63,53,53|71|1|-8|2
Gui Negão|2007-02-06|19|BRA|ST|182|7000|2029|right|185|||74,76,63,72,28,74,75,70|83|0|-9.5|-4
Dieguinho|2007-09-16|19|BRA|RW|182|4000|2028|left|170|||74,69,70,74,37,42,50,71|81|0|-9.8|-2
Jesse Lingard|1992-12-15|34|ENG|AM|182|2000|2026|right|174|||72,76,79,79,47,59,63,68|76|0|-2|-2
Alex Santana|1995-05-13|31|BRA|CM|182|1000|2026|right|182|||62,57,75,73,61,59,68,75|69|0|1.6|2
Danijel Zagorac|1987-02-07|39|CRO|GK|183|50|2026|right|186|||64,62,66,55,59,62,58,40|63|0|2|2
Bruno Goda|1998-04-17|28|CRO|LB|183|1500|2026|left|182||8,0,0|69,49,68,68,71,62,61,72|69|0|0.3|0
Kirill Kravtsov|2002-06-14|24|RUS|DM|183|1200|2028|right|189||20,3,0|58,57,66,65,69,70,75,70|69|0|-1.4|-1
Stjepan Radeljić|1997-09-05|29|BIH|CB|183|2800|2029|left|201||7,0,0|54,39,61,58,70,86,84,66|72|0|0.2|0
Dani Rodríguez|2005-08-09|21|ESP|RW|183|540|2026|left|175|||71,59,60,66,32,36,50,63|70|1|-8|0
Miha Zajc|1994-07-01|32|SVN|CM|183|1200|2026|right|178||10,0,1|65,61,76,78,64,58,66,75|71|0|0.4|1
Dion Drena Beljo|2002-03-01|24|CRO|ST|183|12000|2029|left|195||8,5,1|76,78,65,76,29,88,89,73|80|0|-3.9|-3
Luka Stojković|2003-10-28|23|CRO|AM|183|7000|2027|right|182||9,2,0|73,74,80,77,45,61,66,73|79|0|-5.1|-2
Arbër Hoxha|1998-10-06|28|ALB|LW|183|3000|2028|right|185||9,0,2|73,68,74,75,40,57,65,69|72|0|-0.8|-1
Paul Tabinas|2002-07-05|24|PHI|RB|183|150|2026|right|185|||60,41,56,57,58,55,58,66|60|0|-0.2|3
Smail Prevljak|1995-05-10|31|BIH|ST|183|600|2026|right|187|||63,68,60,68,26,74,68,64|67|0|1.8|2
Niko Galešić|2001-03-26|25|CRO|CB|183|3000|2028|right|187||4,1,1|59,40,63,62,77,71,78,65|72|0|-1.3|-1
Luka Ivanušec|1998-11-26|28|CRO|AM|183|3000|2027|right|175||29,2,4|75,68,75,75,45,55,58,64|72|0|-0|0
Aleks Stojaković|2004-02-17|22|SVN|ST|183|1000|2026|right|195|||63,68,56,64,26,75,75,64|71|0|-6.3|-1
Robert Mudražija|1997-05-05|29|CRO|AM|183|500|2027|right|177|||68,59,67,67,30,42,47,58|64|0|2.4|2
Mateo Lisica|2003-07-09|23|CRO|RW|183|1500|2028|right|178||7,1,0|70,66,71,72,34,47,55,65|73|0|-4.3|0
Matteo Pérez Vinlöf|2005-12-18|21|SWE|LB|183|2500|2028|left|178||5,0,0|76,54,68,76,68,58,69,73|76|0|-7.9|-1
Iker Almena|2004-05-04|22|ESP|RW|183|1200|2027|left|177|168||77,61,64,69,32,48,53,68|74|0|-6.3|-2
Dominik Kotarski|2000-02-10|26|CRO|GK|183|5000|2029|right|190|181|41,0,0|81,76,78,70,74,74,72,51|77|0|-1.4|-1
Moris Valinčić|2002-11-17|24|CRO|RB|183|2500|2028|right|0||5,0,2|74,52,73,72,68,64,70,76|72|0|-2.4|1
Scott McKenna|1996-11-12|30|SCO|CB|183|4000|2028|left|189||11,0,0|61,43,70,63,76,79,84,70|75|0|-0.7|-1
Josip Mišić|1994-06-28|32|CRO|DM|183|1000|2028|right|187||10,0,2|55,58,75,64,70,73,76,70|70|0|0.9|1
Fran Topić|2004-03-20|22|CRO|RW|183|1000|2028|left|188||4,0,1|70,64,62,70,34,54,63,64|71|0|-6|0
Ivan Nevistić|1998-07-31|28|CRO|GK|183|500|2027|right|195||5,0,0|69,66,65,62,65,61,62,42|66|0|1.2|1
Sergi Domínguez|2005-04-01|21|ESP|CB|183|9000|2028|right|191||8,0,1|69,43,71,65,78,82,79,71|81|0|-7.9|-2
Sven Šunta|2007-05-07|19|SVN|AM|183|400|2028||0||1,0,0|68,57,60,64,30,52,46,59|69|0|-7.4|1
Ivan Filipović|1994-11-13|32|CRO|GK|183|350|2026|right|197||3,0,0|68,71,67,66,68,60,59,52|68|0|1.7|1
Noah Nsoki|2007-02-20|19|FRA|LW|183|300|2026|right|185||1,0,0|69,50,56,60,28,47,48,64|67|1|-6.5|2
Lukas Kačavenda|2003-03-02|23|CRO|AM|183|600|2026|right|174|||67,61,69,67,36,40,49,59|70|0|-3.9|-2
Mislav Oršić|1992-12-29|33|CRO|LW|183|900|2026|right|179||14,3,3|68,73,76,73,37,50,61,67|71|0|0.7|1
Heorhiy Bushchan|1994-05-31|32|UKR|GK|184|2000|2027|right|196||4,0,0|76,74,77,66,82,74,68,59|76|0|-0.4|-1
Kostyantyn Vivcharenko|2002-06-10|24|UKR|LB|184|2500|2027|left|178||26,0,4|74,51,71,73,69,64,67,78|73|0|-2|0
Denys Popov|1999-02-17|27|UKR|CB|184|3000|2029|both|185||19,1,0|67,43,66,60,77,71,73,65|73|0|-1|-1
Oleksiy Sych|2001-04-01|25|UKR|RB|184|700|2027|right|185||18,0,0|68,48,61,65,67,65,64,67|65|0|1.3|2
Volodymyr Brazhko|2002-01-23|24|UKR|DM|184|10000|2028|right|187||33,4,2|69,65,81,75,76,78,83,79|81|0|-3.1|-4
Andriy Yarmolenko|1989-10-23|37|UKR|RW|184|1000|2026|left|189||30,10,1|67,79,75,79,47,64,67,68|74|0|-1.3|-1
Oleksandr Pikhalyonok|1997-05-07|29|UKR|CM|184|3000|2028|left|180||38,4,13|63,66,79,73,64,60,70,74|72|0|1.2|1
Nazar Voloshyn|2003-06-17|23|UKR|RW|184|5000|2027|right|175||36,8,13|80,69,80,73,36,50,57,70|79|0|-3.8|-3
Mykola Shaparenko|1998-10-04|28|UKR|CM|184|8000|2029|right|178||32,2,8|70,70,84,75,68,68,78,78|76|0|-1.2|-1
Matviy Ponomarenko|2006-01-11|20|UKR|ST|184|12000|2027|right|188||20,15,0|75,83,66,70,33,76,77,69|86|0|-7.9|-4
Maksym Korobov|2006-03-06|20|UKR|RB|184|800|2028|right|186||11,0,0|65,46,60,63,68,70,63,68|72|0|-9.2|0
Valentyn Rubchynskyi|2002-02-15|24|UKR|CM|184|750|2027|right|172||11,0,1|63,64,69,70,61,46,58,66|69|0|-1.3|0
Shola Ogundana|2005-02-22|21|NGA|LW|184|800|2028|right|173||18,2,0|71,61,60,69,30,43,52,64|72|0|-7.5|0
Oleksandr Tymchyk|1997-01-20|29|UKR|RB|184|3500|2027|right|180||17,0,0|77,54,72,72,72,66,71,76|73|0|0.3|0
Justin Lonwijk|1999-12-21|27|SUR|CM|184|800|2026|right|191||17,5,0|57,67,68,63,59,62,76,73|66|0|1.2|1
Vladyslav Kabayev|1995-09-01|31|UKR|LW|184|2500|2027|right|177||21,0,2|74,66,71,82,35,52,60,67|73|0|0.9|1
Navin Malysh|2003-07-27|23|UKR|DM|184|400|2029|right|185||17,1,0|56,53,60,61,65,60,70,63|67|0|-2.9|-1
Vitaliy Buyalskyi|1993-01-06|33|UKR|AM|184|2500|2026|right|175||33,7,11|74,76,84,74,42,51,66,66|76|0|-0.1|0
Taras Mykhavko|2005-05-30|21|UKR|CB|184|10000|2029|left|188||33,6,0|68,47,67,62,80,77,85,71|81|0|-7|0
Vladyslav Zakharchenko|2006-06-16|20|UKR|CB|184|700|2028|right|187||13,0,0|57,33,58,54,70,62,64,61|73|0|-9.2|0
Ruslan Neshcheret|2002-01-22|24|UKR|GK|184|3500|2026|right|190||36,0,0|77,77,77,70,74,69,66,53|77|0|-3|-3
Eduardo Guerrero|2000-02-21|26|PAN|ST|184|2500|2028|right|180||28,8,1|76,74,61,68,30,69,67,68|71|0|-0|0
Kristian Bilovar|2001-02-05|25|UKR|CB|184|1500|2027|right|191||24,0,0|54,37,53,57,71,77,78,70|69|0|0.2|0
Keasse Bah|2004-12-17|22|CIV|CM|184|900|2027||0|||64,60,67,72,60,59,68,72|70|1|-6.3|0
Vladyslav Dubinchak|1998-07-01|28|UKR|LB|184|2500|2027|left|173||20,0,1|77,51,71,73,68,58,67,77|71|0|-0.3|0
Gustavo Prado|2005-06-06|21|BRA|RW|184|900|2028|right|179|||68,66,61,69,31,46,56,65|72|1|-8.1|-1
Aliou Thiaré|2003-12-20|23|SEN|CB|184|1000|2028|left|194||11,1,0|58,36,58,49,70,72,72,63|72|0|-4.2|-1
Vyacheslav Surkis|2006-02-27|20|UKR|GK|184|100|2027|right|191||2,0,0|60,58,56,54,60,48,55,37|64|0|-5.1|1
Mykola Mykhaylenko|2001-05-22|25|UKR|DM|184|2000|2026|right|183||29,1,2|60,60,70,60,72,69,77,74|70|0|0.3|1
Tomasz Kędziora|1994-06-11|32|POL|RB|184|2000|2027|right|184||36,0,1|74,59,69,74,78,73,73,75|74|0|0.2|0
Pierre Mounguengue|2008-01-03|18|FRA|ST|184|500|2028|right|182||1,0,0|61,66,54,58,18,56,51,54|70|1|-7.8|3
Archie Brown|2002-05-28|24|ENG|LB|185|12000|2027|left|190||36,4,6|78,56,75,72,83,82,79,80|80|0|-3|-3
İsmail Yüksek|1999-01-26|27|TUR|DM|185|15000|2027|right|183||42,2,3|71,65,81,77,81,77,80,82|80|0|-2|-3
Mattéo Guendouzi|1999-04-14|27|FRA|CM|185|27000|2029|right|185||34,3,2|74,76,86,85,75,78,87,88|83|0|-2.7|-3
Kerem Aktürkoğlu|1998-10-21|28|TUR|LW|185|20000|2028|right|172||45,15,8|86,81,75,84,47,54,65,76|81|0|-2.7|-3
Mert Hakan Yandaş|1994-08-19|32|TUR|AM|185|500|2026|right|174|||67,63,72,69,36,45,58,66|67|0|1.7|2
Romelu Lukaku|1993-05-13|33|BEL|ST|185|6000|2026|left|190||10,2,1|63,86,74,76,38,85,94,70|80|0|1|1
Marco Asensio|1996-01-21|30|ESP|AM|185|15000|2027|left|182||34,11,13|78,79,86,82,50,68,71,74|81|0|-1|-1
Mason Greenwood|2001-10-01|25|ENG|RW|185|55000|2028|both|181||41,20,8|85,90,80,90,47,62,73,83|86|0|-3|-3
Tarık Çetin|1997-01-08|29|TUR|GK|185|600|2028|right|193||3,0,0|71,63,67,62,65,67,62,47|67|0|2|2
Yiğit Demir|2004-08-02|22|TUR|CB|185|6000|2028|right|194||20,0,0|64,43,63,57,75,86,85,73|81|0|-6.5|-5
Nathan Aké|1995-02-18|31|NED|CB|185|12000|2028|left|180||35,0,0|77,51,75,72,84,81,83,74|81|0|-2.2|-2
İrfan Kahveci|1995-07-15|31|TUR|RW|185|3000|2027|left|180||29,2,3|76,67,74,80,45,60,64,73|74|0|1.1|2
Mert Müldür|1999-04-03|27|TUR|RB|185|7000|2026|right|184||37,1,2|79,60,74,73,78,69,76,76|76|0|-1|-1
Vedat Muriqi|1994-04-24|32|KOS|ST|185|4500|2028|left|194||37,23,1|69,82,69,75,31,82,86,69|78|0|4.1|4
Kojo Peprah Oppong|2004-06-04|22|GHA|CB|185|10000|2028|right|185||38,1,0|74,47,65,66,82,82,80,73|82|0|-6.9|-3
Levent Mercan|2000-12-10|26|TUR|LB|185|5000|2027|left|176||25,0,4|82,55,73,75,71,63,65,79|74|0|-0.6|-1
Jayden Oosterwolde|2001-04-26|25|NED|CB|185|20000|2027|left|189||43,0,1|68,43,70,65,86,88,81,77|82|0|-3.1|-4
Nélson Semedo|1993-11-16|33|POR|RB|185|6000|2026|right|179||41,1,3|77,67,84,79,83,76,78,83|81|0|-3.6|-4
Bartuğ Elmaz|2003-02-19|23|TUR|DM|185|1500|2027|right|179||22,1,0|62,54,67,67,72,64,66,76|72|0|-3.7|0
Amara Diouf|2008-06-07|18|SEN|ST|185|1750|2027||0|||67,68,57,69,26,65,59,61|76|1|-10.5|-1
Ederson|1993-08-17|33|BRA|GK|185|10000|2027|left|188||34,0,0|88,84,86,81,82,84,77,61|85|0|-1.1|-1
Mert Günok|1989-03-01|37|TUR|GK|185|500|2027|right|196||18,0,0|72,78,73,66,75,71,70,54|73|0|-0.5|0
Milan Škriniar|1995-02-11|31|SVK|CB|185|10000|2028|right|187||36,2,1|71,50,74,72,82,84,87,76|81|0|-1|-1
Dorgeles Nene|2002-12-23|24|MLI|RW|185|20000|2029|right|174||39,11,9|87,74,80,83,45,49,64,81|83|0|-3.4|-4
Oğuz Aydın|2000-10-27|26|TUR|RW|185|7000|2027|right|183||33,0,3|79,70,74,80,40,58,67,73|76|0|-1|-1
Ognjen Mimović|2004-08-17|22|SRB|RB|185|2700|2026|right|179|||74,56,68,73,70,67,66,81|78|0|-6.7|-5
N'Golo Kanté|1991-03-29|35|FRA|DM|185|4000|2027|right|168||16,2,0|66,66,84,79,84,65,63,92|80|0|-1.1|-1
Ádám Varga|1999-02-12|27|HUN|GK|186|540|2026||0|||66,66,67,61,69,65,66,47|66|1|1|1
Mariano Gómez|1999-02-05|27|ARG|CB|186|540|2028|right|194||4,0,0|54,30,54,55,66,72,69,62|65|1|0.7|0
Nathan Zohoré|2000-11-17|26|FRA|CB|186|540|2027||0|||54,32,57,53,68,66,67,61|65|1|0.8|0
Ádám Nagy|1995-06-17|31|HUN|DM|186|1200|2028|right|178|||61,54,75,65,73,68,70,67|70|0|0.5|1
Veljko Birmančević|1998-03-05|28|SRB|LW|186|3500|2026|right|179||11,3,1|80,67,67,75,38,54,65,73|73|0|-0.7|-1
Naby Keïta|1995-02-10|31|GUI|CM|186|2000|2029|right|172|||64,64,79,74,68,52,65,77|73|0|0.1|0
Jonathan Levi|1996-01-23|30|SWE|ST|186|540|2027||0|||69,66,61,65,24,66,61,63|66|1|1.7|1
Bamidele Yusuf|2001-02-22|25|NGR|RW|186|700|2028|left|180||11,3,3|69,62,69,65,32,44,52,64|65|0|1.3|2
Attila Osváth|1995-12-10|31|HUN|RB|186|700|2028|right|177||2,0,0|72,49,67,72,66,55,61,70|68|0|1.5|1
Daniel Arzani|1999-01-04|27|AUS|RW|186|400|2028|right|171|||66,58,59,69,29,36,47,61|63|0|1.3|1
Kristoffer Zachariassen|1994-01-27|32|NOR|ST|186|540|2027||0|||64,70,63,66,24,68,73,62|68|1|0.8|1
Marius Corbu|2002-05-07|24|ROU|CM|186|540|2027||0|||62,56,68,63,61,53,65,69|67|1|-1.3|1
Franko Kovačević|1999-08-08|27|CRO|ST|186|540|2028|right|186|||66,65,53,65,20,64,64,61|64|1|1.3|1
Cadu|1997-08-08|29|BRA|RW|186|540|2027|right|177|||72,55,65,66,34,43,46,64|64|1|2.3|2
Endre Botka|1994-08-25|32|HUN|RB|186|300|2026|right|178|||63,46,66,67,66,57,61,67|65|0|1.9|2
Matúš Bero|1995-09-06|31|SVK|CM|186|1000|2028|right|181||1,1,0|61,57,76,73,67,62,67,69|70|0|0.7|0
Bence Ötvös|1998-03-13|28|HUN|DM|186|1000|2027|right|182||16,1,2|59,53,68,62,69,64,69,71|67|0|0.6|1
Toon Raemaekers|2000-09-09|26|BEL|CB|186|1500|2027|right|194|||56,37,58,50,71,75,80,65|69|0|-0.7|0
Gergő Szécsi|1989-02-07|37|HUN|GK|186|300|2026||0|||71,69,74,66,69,72,70,50|71|1|-1|-1
Callum O'Dowda|1995-04-23|31|IRL|CM|186|540|2029||0|||60,58,75,69,55,58,64,68|67|1|1.7|1
Olivér Nagy|2003-03-17|23|HUN|CB|186|540|2027||0|||56,39,56,50,68,67,67,61|68|1|-4.2|1
Lenny Joseph|2000-10-12|26|HAI|ST|186|500|2028|right|183|||68,63,58,65,27,62,66,57|64|0|1.3|1
Krisztián Lisztes|2005-05-06|21|HUN|AM|186|1700|2028|right|183|101||69,65,71,71,37,55,63,67|73|0|-7.9|-1
Barnabás Nagy|2000-09-05|26|HUN|CB|186|540|2027||0|||50,34,57,55,67,68,70,57|65|1|0.8|0
Habib Maïga|1996-01-01|30|CIV|DM|186|2500|2027|right|181|||60,61,72,68,76,69,77,75|73|0|-0.5|-1
Philippe Rommens|1997-08-20|29|BEL|CM|186|3500|2027|right|175|||70,68,76,76,66,60,61,79|73|0|-0|0
Dénes Dibusz|1990-11-16|36|HUN|GK|186|1500|2026|right|188||11,0,0|81,74,81,78,74,77,76,54|78|0|-3.1|-3
Tjark Ernst|2003-03-15|23|GER|GK|187|1500|2028|both|193|||72,74,72,63,72,65,65,46|74|0|-4.9|-3
Bart Nieuwkoop|1996-03-07|30|NED|RB|187|1500|2026|right|181||23,1,0|72,49,68,74,71,67,63,72|70|0|1.7|2
Thomas Beelen|2001-06-11|25|NED|CB|187|5000|2027|right|190|||64,39,66,63,75,81,82,72|75|0|-1.9|-2
Tsuyoshi Watanabe|1997-02-05|29|JPN|CB|187|10000|2028|right|184||41,5,0|75,51,72,66,81,77,84,74|79|0|-1.4|-2
Gijs Smal|1997-08-31|29|NED|LB|187|5500|2027|left|183||24,0,3|76,56,75,71,76,74,70,80|75|0|-0.1|0
Jerry St. Juste|1996-10-19|30|NED|CB|187|3000|2026|right|186||6,0,0|68,38,68,59,79,73,72,66|74|0|-0.1|0
Jakub Moder|1999-04-07|27|POL|CM|187|10000|2027|right|191||11,1,1|67,74,83,72,70,77,87,84|78|0|-2.1|-3
Gjivai Zechiël|2004-06-01|22|NED|CM|187|10000|2027|right|180||48,9,10|73,71,84,80,73,64,68,82|84|0|-6.6|-5
Luciano Valente|2003-10-04|23|NED|CM|187|18000|2029|right|189||43,3,9|70,72,86,83,74,81,84,82|83|0|-5.1|-3
Gonçalo Borges|2001-03-29|25|POR|RW|187|3000|2028|right|184||18,3,1|75,69,68,76,31,55,62,69|72|0|-0.5|0
Sem Steijn|2001-11-12|25|NED|AM|187|11000|2028|right|173||28,7,4|75,79,77,83,47,58,66,74|78|0|-1.8|-2
Jordan Bos|2002-10-29|24|AUS|LB|187|12000|2028|left|180||39,4,11|78,57,82,75,80,68,75,86|81|0|-3.6|-2
Javi López|2002-03-25|24|ESP|LB|187|5000|2026|left|183|48|26,0,1|76,51,70,77,75,68,76,79|78|0|-2.8|-5
Reiss Nelson|1999-12-10|27|ENG|LW|187|8000|2026|right|175||14,1,2|78,70,75,84,33,51,61,71|77|0|-1.9|-2
Nacho Ferri|2004-10-05|22|ESP|ST|187|6000|2029|right|192||36,11,4|77,74,69,72,34,83,84,73|81|0|-6.2|-4
Mats Deijl|1997-07-15|29|NED|RB|187|2000|2027|right|181||42,2,5|71,51,73,69,71,65,71,72|71|0|1.3|1
Tobias van den Elshout|2007-02-02|19|NED|AM|187|2000|2028|right|188||11,0,1|66,68,72,65,36,59,57,72|75|0|-10|2
Anis Hadj Moussa|2002-02-11|24|ALG|RW|187|23000|2029|left|176||46,14,9|85,81,78,85,47,61,66,79|83|0|-4|-3
Thijs Kraaijeveld|2007-05-03|19|NED|DM|187|5000|2027|right|190||16,0,0|56,56,69,69,78,71,70,78|81|0|-9.3|-2
Givairo Read|2006-06-02|20|NED|RB|187|25000|2028|right|175||20,2,3|84,59,82,80,81,68,67,85|90|0|-7.4|-7
Gaoussou Diarra|2002-11-21|24|MLI|LW|187|1700|2028|right|183||9,0,0|72,67,70,71,39,55,60,65|72|0|-2.1|-2
Oussama Targhalline|2002-05-20|24|MAR|DM|187|16000|2027|right|186||37,2,4|65,67,81,69,81,79,87,83|81|0|-3.2|-2
Tijme Wessels|2007-02-23|19|NED|CB|187|1375|2027||0|||59,32,60,57,70,68,66,60|76|1|-10.7|0
Florian Kastenmeier|1997-06-28|29|GER|GK|187|1000|2026|right|192|||72,68,70,61,68,68,65,50|69|0|1.2|1
Charles Vanhoutte|1998-09-16|28|BEL|DM|187|7000|2029|right|182||39,1,4|67,59,78,72,76,74,81,79|76|0|-1|-1
Mika Mármol|2001-07-02|25|ESP|CB|187|15000|2028|left|183|||69,46,78,71,84,79,79,70|80|0|-3.4|-4
Liam Bossin|1996-07-15|30|IRL|GK|187|350|2026|right|190|||68,65,65,60,68,64,62,47|66|0|2.6|2
Shaqueel van Persie|2006-11-16|20|NED|ST|187|1500|2027|left|186||7,2,2|75,68,55,64,27,69,67,63|77|0|-9.2|-4
Jerayno Schaken|2009-06-18|17|NED|RW|187|1375|2027|right|0|||68,59,68,64,26,40,43,60|76|1|-9.4|0
Agustín Rossi|1995-08-21|31|ARG|GK|188|10000|2026|right|193|||84,80,85,75,81,80,82,57|82|0|-1.6|-2
Guillermo Varela|1993-03-24|33|URU|RB|188|1000|2026|right|174||3,0,0|70,52,78,74,73,61,64,72|72|0|0.6|1
Léo Ortiz|1996-01-03|30|BRA|CB|188|12000|2027|right|185|||72,51,71,65,84,82,82,76|80|0|-2|-2
Léo Pereira|1996-01-31|30|BRA|CB|188|12000|2026|left|189|||71,46,72,67,82,82,87,76|80|0|-1.9|-2
Erick Pulgar|1994-01-15|32|CHI|DM|188|4500|2026|right|188|||56,63,77,68,78,83,87,82|77|0|-0.7|-1
Ayrton Lucas|1997-06-19|29|BRA|LB|188|4000|2026|left|180|||74,58,71,78,73,65,69,76|73|0|-0|0
Luiz Araújo|1996-06-02|30|BRA|RW|188|7000|2026|left|175|||82,78,67,80,44,54,62,78|77|0|-0.6|-1
Saúl Ñíguez|1994-11-21|32|SPA|CM|188|1000|2027|left|184|||59,64,76,70,65,63,76,73|70|0|1|1
Pedro|1997-06-20|29|BRA|ST|188|20000|2026|right|185|||84,81,70,82,33,77,83,83|81|0|-2.2|-3
Giorgian de Arrascaeta|1994-06-01|32|URU|AM|188|14000|2027|right|177|||77,80,86,88,53,61,71,73|83|0|-2.5|-3
Lucas Paquetá|1997-08-27|29|BRA|AM|188|32000|2029|left|183||22,5,2|85,84,84,83,49,70,71,76|83|0|-1.6|-2
Danilo|1991-07-15|35|BRA|CB|188|2000|2027|right|184||3,0,0|59,46,75,66,83,74,82,67|78|0|-3|-3
Anthony Valencia|2003-07-21|23|ECU|RW|188|1800|2026|left|173||23,4,2|76,65,66,73,35,45,50,63|75|0|-3.7|-2
Jorge Carrascal|1998-05-25|28|COL|AM|188|13000|2028|right|180|||80,75,82,80,49,62,70,76|79|0|-2.7|-3
Samuel Lino|1999-12-23|27|BRA|LW|188|15000|2028|right|177|||81,75,78,84,43,50,66,77|79|0|-2.8|-3
Nicolás de la Cruz|1997-06-01|29|URU|CM|188|8000|2027|right|167||3,0,0|78,68,80,82,67,54,65,85|77|0|-1.1|-1
Gonzalo Plata|2000-11-01|26|ECU|RW|188|9000|2028|left|178||3,1,0|81,77,71,80,35,57,68,74|77|0|-2.4|-2
Jorginho|1991-12-20|35|ITA|DM|188|4000|2027|right|180|||59,70,85,80,82,76,84,77|80|0|-3.6|-3
Emerson Royal|1999-01-14|27|BRA|RB|188|5000|2027|right|183|||73,55,74,76,75,70,65,81|74|0|-1.5|-1
Alex Sandro|1991-01-26|35|BRA|LB|188|1000|2027|left|180||1,0,0|68,56,80,79,76,67,74,71|74|0|-1.8|-2
Bruno Henrique|1990-12-30|35|BRA|ST|188|750|2026|right|184|||69,76,68,68,31,74,75,62|72|0|-1.2|-1
Joaquín Freitas|2006-12-02|20|ARG|ST|188|1000|2027|right|177|||74,69,59,68,27,51,57,60|75|0|-9.7|-2
Andrew|2001-07-01|25|BRA|GK|188|5000|2028|right|189||17,0,0|78,74,76,74,77,74,74,56|76|0|-1|-1
Vitão|2000-02-02|26|BRA|CB|188|10000|2028|right|185|||72,45,69,67,82,78,80,72|78|0|-3.1|-3
Dyogo Alves|2004-01-09|22|BRA|GK|188|400|2027|right|188|||66,66,66,60,63,61,62,44|68|0|-6.3|-1
Evertton Araújo|2003-02-28|23|BRA|DM|188|10000|2027|right|184|||66,66,81,76,75,80,81,83|79|0|-5.5|-2
João Victor|2007-01-01|19|BRA|CB|188|1250|2028||0|||63,36,57,52,68,68,70,62|75|1|-10.4|1
Fábio|1980-09-30|46|BRA|GK|189|75|2026|right|188||2,0,0|63,69,68,57,62,60,66,45|65|0|3.5|3
Samuel Xavier|1990-06-06|36|BRA|RB|189|200|2026|right|166||1,0,1|64,49,71,72,73,48,56,60|67|0|-0.2|0
Thiago Silva|1984-09-22|42|BRA|CB|189|500|2028|right|181||14,0,0|43,37,65,63,81,71,69,50|72|0|0.3|0
Ignácio|1996-12-01|30|BRA|CB|189|2000|2027|right|190||2,0,0|58,39,58,57,76,77,76,68|72|0|0.1|0
Renê|1992-09-14|34|BRA|LB|189|400|2026|left|174||1,0,0|67,54,72,70,71,59,63,67|69|0|0.1|0
Hulk|1986-07-25|40|BRA|ST|189|1000|2026|left|180|||62,81,74,76,36,72,76,55|75|0|-1.3|-2
Matheus Martinelli|2001-10-05|25|BRA|DM|189|16000|2029|right|176||1,1,0|72,64,81,77,82,71,80,81|79|0|-2.8|-2
John Kennedy|2002-05-18|24|BRA|ST|189|9000|2026|right|173|||84,78,65,80,36,66,77,73|79|0|-3.7|-2
Jefferson Savarino|1996-11-11|30|VEN|AM|189|8000|2028|right|168|||79,72,81,82,48,49,58,79|78|0|-1.1|-1
Guilherme Arana|1997-04-14|29|BRA|LB|189|6000|2028|left|176|||79,54,74,78,74,61,68,81|75|0|-0.8|-1
Germán Cano|1988-01-02|38|ARG|ST|189|500|2027|right|176||2,0,0|65,78,72,72,29,63,66,57|71|0|-0.9|0
Nonato|1998-03-03|28|BRA|CM|189|2000|2027|right|175||2,0,0|66,65,71,76,66,57,62,77|70|0|-0.5|0
Agustín Canobbio|1998-10-01|28|URU|RW|189|8000|2027|right|176||4,1,0|82,72,72,80,40,49,60,76|76|0|-2|-2
Rodrigo Castillo|1999-02-26|27|ARG|ST|189|6000|2029|right|187|||80,77,63,70,30,71,83,74|75|0|-1.9|-2
Igor Rabello|1995-04-28|31|BRA|CB|189|1400|2026|right|190|||55,35,63,60,76,70,78,69|72|0|0.5|0
Juan Pablo Freytes|2000-01-11|26|ARG|CB|189|5000|2027|left|182||1,0,0|69,41,75,61,79,68,76,68|75|0|-1.8|-2
Guga|1998-08-29|28|BRA|RB|189|2000|2028|right|173||2,0,0|75,54,64,73,70,56,61,76|70|0|-0.2|0
Alisson|1993-06-25|33|BRA|CM|189|800|2027|right|174|||61,65,82,74,64,56,63,65|71|0|0.2|1
Marcelo Pitaluga|2002-12-20|24|BRA|GK|189|200|2027|right|193|||60,62,66,54,63,60,55,38|63|0|-0.7|1
Riquelme|2007-03-13|19|BRA|RW|189|6000|2029|left|175|||85,67,68,73,37,50,57,70|81|0|-9.6|-1
Julián Millán|1998-03-27|28|COL|CB|189|3500|2028|left|187|||68,42,61,61,77,74,76,67|73|0|-1.6|-1
Yeferson Soteldo|1997-06-30|29|VEN|LW|189|3500|2027|right|160||1,0,0|82,70,65,74,34,37,49,78|73|0|0.1|0
Lucho Acosta|1994-05-31|32|ARG|AM|189|5000|2027|right|160|||80,75,77,85,43,45,60,74|78|0|-1.3|-2
Hércules|2000-10-20|26|BRA|CM|189|15000|2028|right|178||2,1,0|77,72,85,82,70,65,71,84|79|0|-2.8|-3
Jemmes|2000-04-09|26|BRA|CB|189|3000|2029|right|187|||62,38,66,59,77,72,73,69|72|0|-1.3|-1
Júlio Fidelis|2006-11-06|20|BRA|RB|189|300|2030|right|179|||64,42,57,62,60,55,58,62|69|0|-6.6|-2
Kevin Serna|1997-12-17|29|COL|RW|189|5000|2027|right|182|||79,74,73,74,43,54,68,72|74|0|-0.6|0
Otávio|1994-05-04|32|BRA|DM|189|1200|2026|right|173|||57,60,73,72,75,62,71,70|71|0|0.5|1
Vitor Eudes|1998-10-21|28|BRA|GK|189|400|2026|right|194|||67,64,62,60,70,66,60,46|65|0|1.3|1
Uğurcan Çakır|1996-04-05|30|TUR|GK|190|15000|2029|right|191||44,0,0|83,84,84,78,88,77,78,65|83|0|-2.2|-2
Chadaille Bitshiabu|2005-05-16|21|FRA|CB|190|18000|2028|left|196|106|14,0,0|64,50,65,63,81,91,87,73|84|0|-7.5|-3
Ismail Jakobs|1999-08-17|27|SEN|LB|190|8000|2026|left|184||43,0,2|77,53,76,73,79,73,73,79|76|0|-1|-1
Eyüp Aydın|2004-08-02|22|TUR|DM|190|800|2026|both|181||10,0,0|51,55,68,63,67,63,68,70|72|0|-6|-1
Davinson Sánchez|1996-06-12|30|COL|CB|190|16000|2028|right|188||44,2,0|71,49,76,65,85,86,85,79|82|0|-1.7|-2
Roland Sallai|1997-05-22|29|HUN|RB|190|14000|2027|right|183||42,1,5|83,62,77,79,80,75,76,85|80|0|-1.6|-2
Gabriel Sara|1999-06-26|27|BRA|CM|190|27000|2028|left|177||39,6,5|78,77,89,83,75,65,74,83|82|0|-2|-2
Leroy Sané|1996-01-11|30|GER|RW|190|20000|2027|left|183||41,8,7|85,78,82,86,45,63,72,82|83|0|-0.6|-1
Yunus Akgün|2000-07-07|26|TUR|RW|190|18000|2028|left|173||39,9,11|91,76,83,77,47,53,63,76|80|0|-2.2|-2
Eren Elmalı|2000-07-07|26|TUR|LB|190|5000|2027|left|181||37,3,0|75,59,70,66,80,71,73,79|75|0|-0.7|-1
Günay Güvenç|1991-06-25|35|TUR|GK|190|200|2027|right|187||10,0,0|70,64,72,66,69,69,66,48|69|0|0.3|0
İlkay Gündoğan|1990-10-24|36|GER|CM|190|2000|2026|right|180||33,2,5|61,68,91,78,71,65,76,72|78|0|0.1|0
Deniz Gül|2004-07-02|22|TUR|ST|190|5000|2028|right|192||41,6,2|77,71,67,75,32,82,82,71|80|0|-5.7|-3
Kaan Ayhan|1994-11-10|32|TUR|DM|190|1500|2027|right|185||24,2,0|54,61,74,71,74,68,81,71|72|0|1.2|2
Jankat Yılmaz|2004-08-16|22|TUR|GK|190|1500|2026|left|193||14,0,0|72,71,69,67,72,74,63,57|76|0|-6.2|-5
Rafael Leão|1999-06-10|27|POR|LW|190|50000|2027|right|188||34,11,3|96,84,73,84,43,69,84,84|85|0|-0.8|-1
Armando Güner|2008-01-07|18|ARG|RW|190|500|2029|left|178||1,0,0|65,59,54,63,24,35,43,59|69|0|-7.4|3
Lucas Torreira|1996-02-11|30|URU|DM|190|10000|2027|right|166||42,3,4|73,70,82,82,83,63,75,80|80|0|0.4|0
Abdülkerim Bardakcı|1994-09-07|32|TUR|CB|190|6500|2026|left|185||44,0,1|72,42,71,69,85,79,81,73|80|0|-1.2|-1
Victor Osimhen|1998-12-29|27|NGA|ST|190|75000|2028|right|186||38,26,10|92,88,80,80,36,87,90,81|87|0|0.2|0
Barış Yılmaz|2000-05-23|26|TUR|LW|190|30000|2027|right|186||45,10,15|83,75,85,89,48,64,76,86|83|0|-2.7|-2
Arda Yılmaz|2008-02-13|18|TUR|GK|190|2000|2027|right|188|||68,71,71,64,67,61,65,47|78|1|-11.1|0
Ada Yüzgeç|2009-04-03|17|TUR|ST|190|2000|2027||0||1,0,0|69,67,56,66,26,63,58,66|78|1|-10.2|0
Berat Luş|2007-04-20|19|TUR|LW|190|800|2028|right|178|||72,60,58,66,31,41,47,61|74|0|-9.2|-2
Renato Nhaga|2007-03-27|19|GNB|CM|190|6000|2029|right|172||21,3,0|74,68,78,78,69,47,64,70|83|0|-9.1|-4
Aleksey Batrakov|2005-06-09|21|RUS|AM|190|28000|2028|right|173||36,17,12|83,81,88,81,57,66,66,80|89|0|-6.9|-6
Kazımcan Karataş|2003-01-16|23|TUR|LB|190|2000|2026|left|182||19,0,3|69,53,72,69,70,69,69,75|74|0|-3.9|-2
Wilfried Singo|2000-12-25|26|CIV|RB|190|23000|2029|right|182||28,2,4|87,62,81,80,79,81,74,88|82|0|-2.7|-3
Arda Ünyay|2007-01-18|19|TUR|CB|190|1000|2027|right|187||9,0,0|60,35,58,53,70,63,64,60|72|0|-9.8|3
Mario Lemina|1993-09-01|33|GAB|DM|190|4500|2028|right|184||39,3,2|62,65,79,75,83,76,82,79|79|0|-2.9|-3
Ofir Marciano|1989-10-07|37|ISR|GK|191|400|2028|right|193|||72,71,74,67,76,72,67,46|72|0|-1.9|-1
Guy Mizrahi|2001-03-30|25|ISR|RB|191|1300|2027|right|0||4,0,0|69,51,68,68,67,58,64,77|68|0|0.2|0
Matan Baltaxa|1995-09-20|31|ISR|CB|191|600|2027|left|185||4,0,0|54,36,62,54,73,65,71,56|68|0|0.9|1
Miguel Vítor|1989-06-30|37|ISR|CB|191|400|2027|right|184|||51,49,69,63,77,69,71,55|71|0|-2.2|-2
Pedro Amador|1998-12-18|28|POR|LB|191|850|2028|left|181|||65,47,69,68,66,60,60,72|66|0|0.5|1
Eliel Peretz|1996-11-18|30|ISR|CM|191|1700|2026|right|189||3,0,0|61,62,74,71,69,69,72,76|71|0|0.2|0
Mohammed Kna'an|2000-01-14|26|ISR|CM|191|315|2028||0|||55,56,67,58,57,54,58,69|62|1|1.9|2
Zahi Ahmed|2001-08-12|25|ISR|ST|191|315|2028||0|||65,62,59,60,19,60,63,60|62|1|1.7|2
Dan Bitton|1995-07-20|31|ISR|RW|191|2000|2026|left|175||4,0,0|78,68,69,76,36,46,57,70|73|0|0|0
Amir Ganah|2004-07-09|22|ISR|LW|191|1600|2026|right|0||4,0,0|70,66,67,74,32,45,57,67|72|0|-6.3|1
Itay Rotman|2002-08-16|24|ISR|CB|191|315|2027||0|||54,33,52,47,66,64,66,54|63|1|-1.4|2
Ofir Davidzada|1991-05-05|35|ISR|LB|191|300|2028|left|178|||58,49,74,71,77,59,65,63|69|0|-1.3|-2
Yonas Malede|1999-11-14|27|ISR|ST|191|400|2026|right|188|||62,66,50,59,22,66,63,60|63|0|1.6|1
Idan Nachmias|1997-03-17|29|ISR|CB|191|700|2027|right|190||3,0,0|53,35,60,54,67,69,73,59|66|0|1.7|1
Amankwah Forson|2002-12-31|23|GHA|CM|191|315|2027|left|173|30||62,56,66,65,55,49,55,63|66|1|-3.4|-1
Amit Ohana|2006-11-13|20|ISR|ST|191|315|2028||0|||65,60,55,59,18,60,62,59|67|1|-6.7|3
Javon East|1995-03-22|31|JAM|ST|191|315|2029||0|||64,66,60,63,22,63,65,57|64|1|2.1|2
Lucas Ventura|1998-05-19|28|BRA|DM|191|500|2028|right|180|||56,47,64,61,66,58,67,67|64|0|1.2|1
Yoni Stoyanov|2001-05-22|25|BUL|CM|191|315|2027||0|||57,54,67,63,53,54,61,66|62|1|1.9|2
Niv Yehoshua|2005-01-28|21|ISR|CM|191|315|2027||0|||60,52,65,65,54,52,57,67|67|1|-6.6|0
Marco Wolff|1996-12-14|30|ARG|GK|191|315|2027||0|||65,64,69,59,65,62,62,46|65|1|1.9|2
Djibril Diop|1999-01-06|27|SEN|CB|191|315|2027|right|188|||52,28,52,47,68,61,63,60|62|1|1.3|2
Muhammad Abu Rumi|2004-03-01|22|ISR|ST|191|315|2026||0|||62,62,59,62,21,65,59,53|67|1|-5.8|-1
Igor Zlatanović|1998-02-10|28|SRB|ST|191|315|2026||0|||63,62,51,64,22,59,68,58|62|1|1.8|2
João Victor|2004-04-27|22|BRA|LW|191|315|2027|both|167|||69,58,63,62,29,32,43,60|67|1|-6.1|-1
Adrián Ugarriza|1997-01-01|29|PER|ST|191|1000|2026|right|185|||65,70,58,69,22,64,64,57|67|0|1.7|1
Beau Reus|2001-10-30|25|NED|GK|192|400|2029|left|198|||65,68,62,56,74,62,59,46|65|0|1.1|1
Christian Borchgrevink|1999-05-11|27|NOR|RB|192|450|2027|right|182||5,0,0|65,47,62,65,64,56,63,64|63|0|1.5|2
Stephen Kingsley|1994-07-23|32|SCO|LB|192|500|2026|left|178||16,1,0|66,53,64,69,71,59,58,72|67|0|1.2|2
Craig Halkett|1995-05-29|31|SCO|CB|192|500|2027|right|183||28,4,0|59,38,63,56,70,65,69,57|67|0|2.1|2
Jamie McCart|1997-06-20|29|SCO|CB|192|350|2028|left|186||18,0,0|59,34,55,51,67,62,63,53|63|0|2.7|3
Oisin McEntee|2001-01-05|25|IRL|DM|192|500|2027|right|190||28,2,3|52,57,68,56,63,67,69,65|64|0|1.9|2
Calvin Miller|1998-01-09|28|SCO|LW|192|600|2028|left|182||37,6,9|69,63,60,68,33,46,60,65|65|0|1.5|2
Eduardo Ageu|2002-02-20|24|BRA|CM|192|1300|2028|right|181||7,0,0|64,58,71,70,63,62,66,76|71|0|-1.8|-2
JJ Williams|1998-01-04|28|USA|ST|192|225|2028||0|||63,60,51,60,22,64,59,60|60|1|2.2|2
Cláudio Braga|1999-10-28|27|POR|ST|192|7000|2027|right|180||34,14,5|78,81,72,74,29,64,72,74|76|0|-1.3|-1
Pierre Landry Kaboré|2001-07-05|25|BFA|ST|192|300|2027|left|188||21,5,2|62,62,57,60,22,62,62,56|61|0|2.8|3
Tom Renaud|2000-11-19|26|FRA|CM|192|225|2028||0|||52,51,65,63,57,48,55,65|60|1|2.1|2
Elton Kabangu|1998-02-08|28|BEL|ST|192|500|2027|left|178||14,0,0|68,63,61,68,25,59,63,60|64|0|1.5|1
Josh McPake|2001-08-31|25|SCO|RW|192|125|2027|right|0|||63,54,50,61,24,35,45,58|57|0|3.1|4
Blair Spittal|1995-12-19|31|SCO|CM|192|600|2026|right|183||20,0,2|53,61,75,65,64,57,70,68|67|0|1.7|2
Stuart Findlay|1995-09-14|31|SCO|CB|192|700|2027|left|191||30,5,2|52,38,60,52,71,76,71,61|68|0|1.6|2
Harry Milne|1996-10-29|30|SCO|LB|192|550|2026|left|183||29,1,6|63,50,65,70,68,62,65,65|66|0|2.2|2
Sabri Guendouz|2000-02-09|26|FRA|ST|192|225|2027||0|||62,61,52,58,21,62,62,59|60|1|2.2|2
Leart Kabashi|2007-11-29|19|SUI|CM|192|100|2027||180|||55,50,58,55,47,45,47,60|64|0|-4.1|2
James Wilson|2007-03-06|19|SCO|ST|192|1200|2026|right|184||6,0,0|64,70,58,62,26,63,61,65|72|0|-9.7|1
Tómas Bent Magnússon|2002-08-14|24|ISL|CM|192|600|2027|right|193||31,5,0|55,61,64,68,61,68,67,71|68|0|-0.3|0
Jordi Altena|2003-12-04|23|NED|RB|192|600|2028|right|179||14,2,4|70,40,63,68,63,58,59,66|67|0|-3.3|3
Aron Benjaminsen|2007-11-02|19|FRO|ST|192|125|2029||0|||55,59,45,55,19,54,52,53|66|1|-4.8|2
Zander Clark|1992-06-26|34|SCO|GK|192|150|2026|right|191||4,0,0|68,61,73,61,62,66,64,48|66|0|0.2|1
Sabah Kerjota|2001-08-14|25|ALB|RW|192|400|2027|left|176||16,0,1|71,59,56,65,32,43,52,59|63|0|2|2
Ryan Fulton|1996-05-23|30|SCO|GK|192|50|2026|right|191|||56,62,57,48,55,58,53,33|57|0|4.1|4
Yan Dhanda|1998-12-14|28|ENG|AM|192|400|2026|right|173||27,2,0|66,56,65,67,35,42,50,63|63|0|2.3|2
Finlay Pollock|2004-06-27|22|SCO|AM|192|75|2026|right|181|||52,55,56,57,30,40,46,56|61|0|-1.7|1
Kieran Wright|1999-04-01|27|SCO|GK|192|50|2027|right|189|||58,51,60,51,53,50,52,32|55|0|3.9|4
Malachi Fagan-Walcott|2002-03-11|24|ENG|CB|192|225|2027|right|186|||53,30,56,50,61,65,63,57|63|1|-0.6|0
Rogers Mato|2003-10-10|23|UGA|LW|192|700|2028|right|182||7,3,0|68,65,66,66,32,48,56,60|69|0|-3.8|-1
Amadou Ba-Sy|2001-06-08|25|FRA|ST|192|300|2026||191|||62,62,57,56,19,66,66,59|61|0|2|2
Laurent Mendy|1997-03-26|29|FRA|CM|192|225|2027||0|||55,56,65,62,53,47,55,65|60|1|3.2|4
Gonzalo Luján|2001-04-27|25|ARG|CB|193|2000|2026|right|182|||64,42,62,62,75,67,72,68|70|0|-0.7|0
Sergio Reguilón|1996-12-16|30|ESP|LB|193|3500|2026|left|178|||78,57,71,76,72,70,70,79|74|0|-0.1|0
Facundo Mura|1999-03-23|27|ARG|RB|193|2000|2028|right|170|||75,50,69,69,72,56,55,75|70|0|-0.6|0
Casemiro|1992-02-23|34|BRA|DM|193|6000|2027|right|185||38,9,2|52,70,85,72,87,90,82,74|81|0|0.8|1
Rodrigo De Paul|1994-05-24|32|ARG|CM|193|14000|2028|right|178||2,0,1|68,75,83,93,80,68,80,84|82|0|-2.2|-2
Telasco Segovia|2003-04-02|23|VEN|CM|193|6000|2028|right|180|||74,63,78,76,73,68,76,81|80|0|-5.2|-5
Luis Suárez|1987-01-24|39|URU|ST|193|1500|2028|right|182|||54,86,74,79,38,79,76,61|77|0|-0.6|-1
Lionel Messi|1987-06-24|39|ARG|RW|193|15000|2027|left|170||3,6,0|73,87,94,97,50,59,63,71|86|0|-1.3|-1
Riquelme Fillipi|2006-09-15|20|BRA|LW|193|1000|2028|right|176|||72,56,68,69,36,42,49,64|72|0|-9.6|1
Luis Barraza|1996-11-08|30|USA|GK|193|300|2026||188|||70,65,64,57,61,62,65,46|65|0|2.7|2
Fricio Caicedo|2008-04-17|18|ECU|CB|193|500|2026||0|||58,31,55,46,63,60,64,53|71|1|-7.8|1
Micael|2000-08-12|26|BRA|CB|193|4000|2029|left|183|205|1,0,0|66,41,66,63,78,74,75,66|74|0|-1.8|-2
Ian Fray|2002-08-31|24|JAM|CB|193|800|2028|right|183|||58,38,64,54,71,61,69,61|67|0|-2|0
Germán Berterame|1998-11-13|28|MEX|ST|193|12000|2028|right|175|||83,82,68,82,34,68,71,73|79|0|-2.9|-3
Santiago Morales|2007-02-09|19|USA|CM|193|125|2026|right|170|||57,47,58,64,47,36,42,58|63|0|-4.3|3
Tadeo Allende|1999-02-20|27|ARG|RW|193|4000|2029|right|183|||77,70,74,75,40,54,62,70|73|0|-1.4|-1
David Ayala|2002-07-26|24|ARG|DM|193|2500|2026|left|175|||66,57,70,75,75,61,72,69|72|0|-2.6|-1
Mateo Silvetti|2006-01-14|20|ARG|LW|193|6000|2028|right|175|||79,67,71,79,37,51,53,71|82|0|-8.8|-3
Tyler Hall|2006-02-05|20|USA|CB|193|100|2026|right|178|||52,22,54,49,62,50,47,57|64|0|-4.1|2
Rocco Ríos Novo|2002-06-04|24|ARG|GK|193|500|2028|right|178|||68,67,67,64,58,64,64,42|69|0|-1.3|-4
Maximiliano Falcón|1997-05-01|29|URU|CB|193|1800|2027|right|179|||67,35,66,55,76,63,70,62|70|0|0.4|0
Yannick Bright|2001-09-03|25|ITA|DM|193|2000|2027|right|183|||61,54,68,69,70,72,78,77|70|0|-0.5|0
Dániel Pintér|2007-06-06|19|USA|LW|193|200|2027||181|||60,55,56,59,24,41,49,59|65|0|-5.6|4
Preston Plambeck|2005-12-20|21|USA|LW|193|150|2026||0|||63,53,57,59,27,44,44,58|65|0|-4.3|-1
Israel Boatwright|2005-06-02|21|DOM|RB|193|25|2027|right|180|||55,34,49,49,56,45,49,58|59|0|-1.5|3
Matías Galarza|2002-02-11|24|PRY|CM|193|3000|2027|left|175|212|2,1,0|72,62,77,76,64,53,66,76|73|0|-2.8|-1
Alexander Shaw|2008-04-03|18|USA|CM|193|100|2028||180|||49,45,57,57,46,45,48,58|65|0|-4|3
Dayne St. Clair|1997-05-09|29|CAN|GK|193|3500|2028|left|191|||73,77,78,67,75,73,70,56|75|0|-0.4|-1
Novak Mićović|2001-10-25|25|SRB|GK|194|500|2027|left|194|||65,66,68,62,68,64,60,48|66|0|0.9|1
Lucas Calegari|2002-02-27|24|BRA|RB|194|2500|2026|right|171||22,1,3|77,43,73,71,72,55,59,71|75|0|-2|-2
Julián Aude|2003-03-24|23|ARG|LB|194|2000|2026|left|180|||72,54,65,71,70,61,67,77|73|0|-4.2|-1
Maya Yoshida|1988-08-24|38|JPN|CB|194|100|2029|right|189|||37,35,62,48,71,63,68,49|64|0|0.6|1
Jakob Glesnes|1994-03-25|32|NOR|CB|194|2000|2028|right|188|||59,43,70,62,79,74,74,66|74|0|-0.9|-1
Sergi Roberto|1992-02-07|34|ESP|CM|194|1400|2027|right|178||24,1,0|64,64,83,77,68,62,70,75|75|0|-1.4|-2
Kyōgo Furuhashi|1995-01-20|31|JPN|ST|194|2000|2027|right|170||3,2,0|74,77,63,79,27,60,64,67|73|0|0.2|0
Lucas Sanabria|2003-12-26|23|URU|DM|194|3500|2028|right|180|||64,56,70,72,74,69,78,81|76|0|-4.9|-1
Riqui Puig|1999-08-13|27|ESP|CM|194|10000|2026|right|169|||76,67,85,81,72,52,66,79|78|0|-2.6|-3
Hirving Lozano|1995-07-30|31|MEX|LW|194|3500|2027|right|175|||77,71,77,78,41,51,61,71|75|0|-0.3|0
JT Marcinkowski|1997-05-09|29|USA|GK|194|400|2027|right|185|||68,63,70,55,56,67,65,40|65|0|2.3|2
John Nelson|1998-07-11|28|USA|LB|194|800|2027|left|175|||67,51,67,69,64,56,66,71|66|0|0.5|1
Justin Haak|2001-09-12|25|USA|CB|194|2500|2028||184|||66,36,57,58,78,72,68,63|71|0|-1|-1
Isaiah Parente|2000-03-16|26|USA|CM|194|350|2028|right|175|||58,55,64,62,61,47,56,71|62|0|1.8|2
Pablo Ruiz|1998-12-20|28|ARG|CM|194|1000|2026|left|172|||61,60,71,71,61,51,59,72|67|0|0.5|0
Marco Reus|1989-05-31|37|GER|AM|194|1500|2026|right|180|||66,76,82,80,44,61,66,61|76|0|-1.3|-1
Chris Rindov|2001-10-08|25|USA|CB|194|150|2028||188|||51,34,49,46,63,58,62,54|59|0|2.3|2
Robert Taylor|1994-10-21|32|FIN|LW|194|1000|2028|right|182|||69,68,70,75,37,53,57,66|70|0|0.6|1
Elijah Wynder|2003-03-10|23|USA|CM|194|1200|2026||183|||62,65,70,66,66,62,71,73|72|0|-4.3|-1
Carlos Garcés|2001-10-11|25|COL|CB|194|800|2027|right|186|||61,32,66,52,67,67,71,63|66|0|0.4|1
Harbor Miller|2007-06-21|19|USA|RB|194|800|2026|right|0|||66,43,59,67,64,54,53,72|73|0|-9|-1
Erik Thommy|1994-08-20|32|GER|AM|194|1200|2026|right|175|||68,70,72,76,43,46,61,70|71|0|0.1|0
Joseph Paintsil|1998-02-01|28|GHA|LW|194|6000|2026|right|169|||82,73,70,77,41,42,54,73|75|0|-1.6|-2
Brady Scott|1999-06-30|27|USA|GK|194|125|2028|right|187|||63,57,59,54,62,55,60,39|59|0|2.9|3
Riley Dalgado|2006-08-13|20|USA|LB|194|540|2026|left|175|||72,48,56,60,63,49,52,70|69|1|-8.1|3
Troy Elgersma|2004-05-17|22|USA|LW|194|100|2027||194|||58,50,59,59,26,50,56,57|63|0|-2.7|1
João Klauss|1997-03-01|29|BRA|ST|194|2500|2029|right|190|||68,74,61,67,26,78,74,69|71|0|0.2|1
Hugo Lloris|1986-12-26|40|FRA|GK|195|1000|2028|left|188|||75,79,78,71,76,76,71,58|76|0|-1.6|-1
Eddie Segura|1997-02-02|29|COL|CB|195|2000|2026|right|178|||63,39,64,61,76,67,69,71|71|0|0.3|0
Ryan Porteous|1999-03-25|27|SCO|CB|195|3000|2027|right|188|||64,36,65,56,76,76,73,68|73|0|-1.5|-2
Igor Jesus|2003-03-07|23|BRA|DM|195|3000|2027|right|179|||63,58,74,70,71,67,76,80|77|0|-4.9|-4
Son Heung-min|1992-07-08|34|KOR|LW|195|15000|2026|both|183||3,0,0|90,84,89,83,42,68,72,77|85|0|-2.1|-2
Mark Delgado|1995-05-16|31|USA|CM|195|2500|2027||175|||66,68,79,79,66,55,64,78|74|0|-0.2|0
Armindo Sieb|2003-02-17|23|GER|AM|195|2500|2029|both|175||26,2,0|73,71,68,78,44,52,57,67|75|0|-3.9|0
Timothy Tillman|1999-01-04|27|USA|CM|195|3000|2027|right|183|||63,63,74,74,67,63,77,79|72|0|-0.7|-1
Thomas Hasal|1999-07-09|27|CAN|GK|195|200|2028|right|188|||64,60,64,55,57,65,58,42|62|0|2.1|2
Sergi Palencia|1996-03-23|30|ESP|RB|195|2500|2027|right|172|||74,55,72,74,74,61,63,76|73|0|-0.1|0
Jeremy Ebobisse|1997-02-14|29|USA|ST|195|800|2026||184|||68,68,58,67,23,64,64,60|66|0|1.5|2
Jacob Shaffelburg|1999-11-26|27|CAN|LW|195|2500|2027|left|181||3,0,1|73,72,73,71,33,50,63,67|71|0|-0.7|0
Tyler Boyd|1994-12-30|31|USA|LW|195|500|2027|right|183|||69,61,63,72,29,54,52,58|66|0|2|2
Ryan Raposo|1999-03-05|27|CAN|LW|195|500|2027|both|170|||71,58,61,66,29,37,47,64|64|0|1.4|1
Jude Terry|2008-10-08|18|USA|CM|195|75|2026|right|181|||49,50,55,54,46,39,44,54|63|0|-3.2|2
Yevhen Cheberko|1998-01-23|28|UKR|CB|195|1200|2027|left|184|||65,32,57,59,73,67,68,64|68|0|-0.3|0
Ryan Hollingshead|1991-04-16|35|USA|LB|195|400|2026|right|186|||59,57,77,70,73,70,70,73|70|0|-1.2|-1
Cabral Carter|2004-07-05|22|USA|GK|195|75|2026||188|||57,61,56,53,55,56,54,41|62|0|-2.8|1
Aaron Long|1992-10-12|34|USA|CB|195|600|2026|right|186|||55,40,68,56,77,71,70,67|71|0|-1.6|-1
Christian Díaz|2006-03-30|20|USA|CB|195|540|2026|right|0|||56,33,54,51,68,64,65,58|69|1|-8.8|1
Kenny Nielsen|2002-02-13|24|USA|CB|195|75|2028||178|||49,27,48,50,62,49,55,45|58|0|0.3|1
Mathieu Choinière|1999-02-07|27|CAN|CM|195|800|2027|right|173||1,0,0|67,54,68,69,66,50,58,71|66|0|0.8|1
Leo Walta|2003-06-24|23|FIN|AM|195|3000|2027|right|170|26||77,68,72,79,47,42,53,67|74|0|-4.9|1
Nkosi Tafari|1997-03-23|29|USA|CB|195|2000|2027||193|||57,38,66,51,72,77,76,64|71|0|0.2|0
Denis Bouanga|1994-11-11|32|GAB|LW|195|8000|2027|right|180|||80,74,80,85,43,59,66,83|80|0|-2|-2
Lukas Jungwirth|2004-04-30|22|AUT|GK|196|3000|2028|right|193|||77,73,71,70,78,72,70,51|79|0|-6.7|-6
George Bello|2002-01-22|24|USA|LB|196|3000|2026|left|170|||75,55,69,73,74,57,62,76|73|0|-2.9|0
Miguel Freckleton|2003-08-06|23|JAM|CB|196|200|2028|left|193||36,4,1|52,30,54,48,61,69,62,53|63|0|-2.9|3
Xavier Mbuyamba|2001-12-31|24|NED|CB|196|1500|2027|right|195||18,1,0|56,41,57,53,71,77,75,60|71|0|-1.9|0
Art Smakaj|2003-02-04|23|KOS|DM|196|600|2027|right|184|||58,51,65,57,65,64,69,72|69|0|-3.9|-2
Melayro Bogarde|2002-05-28|24|SUR|DM|196|4000|2027|right|186|||62,59,73,70,73,75,83,78|75|0|-3.3|-2
Samuel Adeniran|1998-09-30|28|USA|ST|196|3000|2027|left|193|||68,73,66,69,31,80,79,63|72|0|-1|-1
Moses Usor|2002-02-05|24|NGA|ST|196|6000|2027|left|181|||74,76,66,81,31,73,72,72|76|0|-3.3|-2
Kryštof Daněk|2003-01-05|23|CZE|AM|196|2000|2028|left|182|||66,66,76,72,38,57,62,64|74|0|-4.6|0
Robert Ljubičić|1999-07-14|27|CRO|CM|196|3000|2028|left|178|160|24,4,4|65,70,77,72,65,60,71,76|72|0|-0.4|0
Saša Kalajdžić|1997-07-07|29|AUT|ST|196|4000|2026|right|200||4,1,0|70,71,69,69,29,87,87,71|73|0|-0.2|0
Mohamed Sanogo|2003-11-02|23|MLI|CM|196|100|2027|right|182|||54,49,63,52,55,50,54,59|62|0|-1.6|2
Andrés Andrade|1998-10-16|28|PAN|CB|196|2500|2027|left|187||3,0,0|62,40,70,64,76,70,68,68|72|0|-1|-1
Alessandro Schöpf|1994-02-07|32|AUT|CM|196|800|2027|right|178||4,0,0|58,64,76,73,62,57,69,70|70|0|0.7|0
Kasper Jørgensen|1999-11-07|27|DEN|RB|196|4000|2027|right|188|||75,55,69,71,76,74,73,73|73|0|-1.1|-1
Manoël Verhaeghe|2008-03-25|18|COD|CB|196|500|2026||0|||58,30,58,51,64,61,58,58|72|1|-8.2|1
Ramiz Harakaté|2002-07-13|24|FRA|ST|196|1500|2028|left|180|||73,71,60,71,27,61,64,67|70|0|-2.2|0
Daniel Elfadli|1997-04-06|29|LBY|CB|196|3000|2027|right|188|103|23,0,0|60,43,63,61,77,70,79,67|72|0|0.3|1
Yvan Dibango|2002-03-10|24|CMR|LB|196|1300|2028|left|184||19,0,3|68,53,69,63,73,60,67,68|70|0|-1.7|1
Christoph Lang|2002-01-07|24|AUT|AM|196|800|2026|both|183|||61,63,69,68,34,47,56,68|67|0|-1.5|2
Florian Flecker|1995-10-29|31|AUT|RW|196|500|2026|right|177|||66,59,68,73,37,43,55,64|66|0|1.9|2
Sascha Horvath|1996-08-22|30|AUT|CM|196|2000|2027|right|168|||72,66,76,79,65,50,54,74|72|0|0|0
Tobias Schützenauer|1997-05-19|29|AUT|GK|196|250|2026|both|183|||60,64,67,61,60,62,62,45|63|0|2.9|3
Alemão|2002-11-06|24|BRA|CB|196|2500|2028|right|194|||66,33,62,60,73,78,75,68|76|0|-3.3|-5
Fabian Schillinger|2007-05-24|19|AUT|GK|196|500|2027|right|191|||68,60,63,58,63,65,57,44|70|1|-9.1|2
Cheikne Kébé|2005-11-26|21|MLI|CB|196|250|2026||0|||51,29,56,50,63,63,63,55|67|0|-6.3|0
Mateusz Lis|1997-02-27|29|POL|GK|197|2500|2028|right|192||34,0,0|76,74,72,69,77,74,74,51|74|0|0.3|0
Joel Pereira|1996-09-28|30|POR|RB|197|2000|2026|right|178||4,1,2|76,51,71,70,71,61,64,78|72|0|0.3|0
Alex Douglas|2001-08-17|25|SWE|CB|197|800|2026|right|190||4,0,0|57,32,63,51,67,71,70,61|66|0|0.7|1
João Moutinho|1998-01-12|28|POR|LB|197|600|2026|left|183||5,0,1|67,45,61,67,64,66,64,69|65|0|1|1
Gustav Berggren|1997-09-07|29|SWE|DM|197|2500|2027|right|187|||57,59,71,66,71,76,78,75|71|0|0.6|1
Yannick Agnero|2003-02-20|23|CIV|ST|197|1500|2029|left|185|||67,71,64,71,30,65,69,70|71|0|-4.5|0
Ali Gholizadeh|1996-03-10|30|IRN|RW|197|2000|2026|left|175||2,0,0|76,64,71,76,38,49,56,73|72|0|0.2|0
Mikael Ishak|1993-03-31|33|SWE|ST|197|600|2026|both|185||5,6,1|67,73,65,71,35,63,74,56|70|0|0.7|0
Patrik Wålemark|2001-10-14|25|SWE|AM|197|2500|2028|left|184|||69,74,72,72,38,57,60,69|71|0|-0.8|-1
Daniel Håkans|2000-10-26|26|FIN|LW|197|1500|2027|right|178|||68,66,70,74,37,43,51,66|69|0|-0.2|0
Leo Bengtsson|1998-05-26|28|SWE|LW|197|2000|2027|right|179||5,2,0|74,67,71,71,35,47,57,68|70|0|-0.2|0
Michał Gurgul|2006-01-30|20|POL|LB|197|4500|2027|left|182||4,0,1|76,55,74,67,72,69,71,78|81|0|-8.9|-3
Allahyar Sayyadmanesh|2001-06-29|25|IRN|RW|197|3500|2028|right|182||30,7,5|75,73,71,74,45,47,62,77|73|0|-0.5|-1
Robert Gumny|1998-06-04|28|POL|RB|197|800|2026|right|182||3,0,0|65,50,66,63,67,61,68,71|66|0|0.8|1
Pablo Rodríguez|2001-08-04|25|ESP|AM|197|2000|2028|right|178||3,0,0|74,67,71,74,38,52,59,67|70|0|-0.5|0
Radosław Murawski|1994-04-22|32|POL|DM|197|350|2027|right|173|||57,55,68,65,68,60,69,62|66|0|1.6|1
Filip Jagiełło|1997-08-08|29|POL|AM|197|1000|2026|right|179||3,2,0|72,66,68,68,38,49,53,65|67|0|1.6|2
Wojciech Mońka|2007-01-18|19|POL|CB|197|10000|2028|right|188||3,0,0|63,39,65,60,81,79,75,71|83|0|-9.5|-2
Karl-Johan Johnsson|1990-01-28|36|SWE|GK|197|200|2028|right|188||2,0,0|73,71,67,65,66,68,61,50|69|0|-0.8|-1
Mateusz Pruchniewski|2007-02-15|19|POL|GK|197|200|2029||184|||61,60,62,57,49,63,56,43|67|0|-7|1
Antoni Kozubal|2004-08-18|22|POL|DM|197|6000|2027|right|177||6,0,1|68,66,77,75,77,66,72,80|80|0|-6.8|-3
Kamil Jakóbczyk|2007-10-23|19|POL|ST|197|250|2027||183|||61,60,52,58,22,58,52,55|67|0|-6.1|1
Wojciech Szymczak|2008-01-05|18|POL|ST|197|375|2027|right|185|||63,59,49,57,24,61,58,61|71|1|-6.8|-1
Terry Yegbe|2001-01-25|25|GHA|CB|197|3000|2029|left|195||24,0,1|62,36,61,54,74,78,79,64|72|0|-0.4|0
Mateusz Skrzypczak|2000-08-22|26|POL|CB|197|600|2028|right|191||6,0,0|55,38,58,52,69,66,67,61|65|0|0.7|1
Luis Palma|2000-01-17|26|HON|LW|197|4000|2028|right|178||5,0,0|77,69,71,76,36,53,58,73|73|0|-0.9|-1
Hubert Janyszka|2009-03-18|17|POL|CB|197|50|2027|left|192|||43,20,47,33,51,51,48,46|62|0|-2.5|3
Elías Ólafsson|2000-03-11|26|ISL|GK|198|3000|2028|right|201||36,0,0|78,74,71,66,82,71,70,54|74|0|-0.6|0
Andreas Maxsø|1994-03-18|32|DEN|CB|198|1200|2027|both|190|||58,41,65,60,72,78,80,64|72|0|-0|0
Magnus Jensen|1996-10-27|30|DEN|CB|198|700|2028|right|196||24,3,0|53,40,59,54,67,72,80,64|67|0|2|2
Ousmane Diao|2004-06-08|22|SEN|CB|198|8000|2028|right|187||27,3,2|69,45,68,66,81,78,77,72|82|0|-6.5|-4
Rasmus Kristensen|1997-07-11|29|DEN|RB|198|10000|2030|right|187||28,3,0|78,56,72,73,81,73,79,85|78|0|-0.7|-1
Martin Erlić|1998-01-24|28|CRO|CB|198|4000|2029|right|192||26,5,1|58,49,64,58,75,80,82,68|74|0|-0.8|-1
Philip Billing|1996-06-11|30|DEN|CM|198|6000|2029|left|193||29,3,4|65,70,82,73,71,79,87,82|77|0|-0.3|-1
Mileta Rajović|1999-07-17|27|DEN|ST|198|1000|2028|both|196||4,2,0|66,68,58,61,26,74,76,65|67|0|0.4|1
Cho Gue-sung|1998-01-25|28|KOR|ST|198|2500|2027|right|188||34,7,0|71,71,58,71,31,74,77,68|71|0|0.6|0
Mikael Uhre|1994-09-30|32|DEN|ST|198|2500|2028|right|188||7,0,0|71,77,71,70,33,80,79,71|75|0|-0.6|-1
Pedro Bravo|2004-11-26|22|COL|CM|198|3500|2029|right|190||40,0,0|69,62,77,75,66,72,77,74|75|0|-5.4|0
Hong Hyun-seok|1999-06-16|27|KOR|AM|198|2500|2027|left|177|108|24,1,1|76,68,71,75,46,51,57,71|71|0|-0.1|0
Denil Castillo|2004-03-24|22|ECU|CM|198|7000|2030|right|189||39,6,7|65,66,81,75,66,70,80,87|82|0|-5.6|-3
Mads Bech Sørensen|1999-01-07|27|DEN|CB|198|6000|2026|left|189||41,4,4|68,46,67,66,80,77,77,73|76|0|-1.7|-2
Nordin Bakker|1997-10-31|29|NED|GK|198|350|2028|right|196||2,0,0|66,61,64,62,68,60,65,43|64|0|2.9|3
Sofus Johannesen|2007-05-04|19|DEN|CM|198|550|2029||0||15,4,1|62,61,64,66,54,51,50,69|70|0|-8.1|1
Kjell Wätjen|2006-02-16|20|GER|CM|198|3500|2027|right|184|||67,64,76,74,65,65,70,73|78|0|-9|0
Ovie Ejeheri|2003-04-23|23|ENG|GK|198|150|2028|right|195||2,0,0|56,61,64,57,66,55,53,41|65|0|-3|0
Alamara Djabi|2006-09-28|20|GNB|CM|198|200|2028|right|172||1,0,0|57,50,62,66,54,46,47,59|64|0|-5.7|2
Abdou Aziz Ndiaye|2005-11-18|21|SEN|RB|198|1125|2030|right|180|||63,45,67,69,71,63,60,68|72|1|-7.9|-1
Julius Emefile|2007-04-02|19|DEN|RW|198|625|2029|right|188||1,0,0|66,58,61,65,32,52,54,62|71|1|-8.4|0
Mikel Gogorza|2006-09-27|20|DEN|LW|198|3000|2028|right|186||26,5,3|78,69,75,66,35,59,61,72|79|0|-8.6|-1
Victor Bak|2003-10-03|23|DEN|LB|198|4000|2029|left|179||37,3,3|80,57,72,78,70,66,69,73|78|0|-3.8|-3
Mark Ugboh|2004-01-03|22|NGA|GK|198|100|2029|right|191|||58,62,58,54,60,57,50,39|61|0|-4|2
Júnior Brumado|1999-05-15|27|BRA|ST|198|800|2028|right|190||36,16,2|63,69,58,61,25,69,70,67|66|0|1.6|2
Friday Etim|2002-05-21|24|NGA|ST|198|600|2028|right|186||8,1,0|64,66,56,65,29,64,69,64|66|0|-1.3|0
David Martínez|2006-02-07|20|VEN|RW|198|5000|2026|left|178|||80,69,72,74,38,51,56,70|78|0|-9|1
Gonzalo Crettaz|2000-02-28|26|ESP|GK|199|4000|2027|right|184||32,0,0|80,73,80,66,69,74,72,57|76|0|-1.1|-1
Philippe Sandler|1997-02-10|29|NED|CB|199|2000|2028|right|190||29,1,3|57,35,66,58,72,76,74,65|70|0|1.2|2
Perr Schuurs|1999-11-26|27|NED|CB|199|25000|2029|right|191|||75,49,76,68,82,88,88,72|82|0|-3.4|-3
Mitchel Bakker|2000-06-20|26|NED|LW|199|2500|2026|left|189||1,0,0|75,69,73,71,36,55,64,66|71|0|-0.7|-1
Darko Nejašmić|1999-01-25|27|CRO|DM|199|4000|2026|right|185||32,4,1|61,61,76,65,73,72,82,78|74|0|-0.7|-1
Isak Hansen-Aarøen|2004-08-22|22|NOR|AM|199|600|2026|right|173||4,0,0|65,62,65,69,36,43,47,63|71|0|-5.8|-3
Tjaronn Chery|1988-06-04|38|SUR|AM|199|400|2027|left|171||37,10,7|58,73,77,74,40,50,55,56|71|0|-0.3|0
Dušan Tadić|1988-11-20|38|SER|RW|199|2000|2027|left|181|||74,78,83,81,46,59,66,63|78|0|-2.7|-3
Willum Þór Willumsson|1998-10-23|28|ISL|AM|199|1500|2027|left|194||8,0,1|65,65,71,72,40,69,67,62|69|0|0.3|0
Nikolas Polster|2002-07-07|24|AUT|GK|199|2000|2026|right|189||3,0,0|75,69,74,60,75,73,65,55|73|0|-2.7|-2
Kaj Sierhuis|1998-04-27|28|NED|ST|199|1800|2028|right|180||32,13,2|70,75,62,66,24,64,67,67|70|0|0.4|0
Bram Nuytinck|1990-05-04|36|NED|CB|199|200|2026|left|191||8,0,0|46,35,63,51,70,75,72,55|67|0|-0.6|0
Dennis Geiger|1998-06-10|28|GER|CM|199|1000|2026|right|173||8,1,0|65,59,67,73,67,50,56,74|67|0|0.5|1
Noé Lebreton|2004-04-22|22|FRA|AM|199|4000|2028|right|178||27,7,6|70,74,73,77,39,53,67,72|78|0|-6|-3
Tobias Storm|2004-07-04|22|DEN|CB|199|900|2026|right|191|||59,38,55,51,67,75,75,64|70|0|-6.7|1
Ahmetcan Kaplan|2003-01-16|23|TUR|CB|199|7000|2026|left|189||30,2,0|67,39,71,58,79,80,78,73|80|0|-4.8|-5
Deveron Fonville|2003-05-16|23|CUW|CB|199|1500|2028|left|188||37,0,3|61,35,62,53,71,74,71,64|72|0|-3.4|0
Bryan Linssen|1990-10-08|36|NED|ST|199|300|2027|right|170||36,12,8|61,76,69,76,30,55,58,58|69|0|0.2|0
Jamiro Monteiro|1993-11-23|33|CPV|CM|199|650|2029|right|175||26,2,3|62,65,74,75,66,51,65,69|70|0|1.6|1
Freek Entius|2006-05-26|20|NED|GK|199|810|2026|right|197|||63,71,66,64,73,66,62,46|75|1|-9.9|-2
Yassin Moslih|2007-07-24|19|NED|CB|199|450|2026||0|||53,28,50,48,66,65,62,55|72|1|-8.2|-2
Almugera Kabar|2006-06-06|20|GER|LB|199|3000|2027|left|186|99|1,0,0|74,54,69,72,71,67,65,74|77|0|-9.4|-2
Gabriel Brás|2004-03-25|22|POR|CB|199|1000|2027|right|186|||63,34,66,55,70,67,67,62|72|0|-6.7|-2
Ayodele Thomas|2007-07-23|19|NED|LW|199|1000|2030|right|177|||73,60,60,67,29,39,47,66|73|0|-9.8|0
Clement Bischoff|2005-12-16|21|DEN|LW|199|3000|2028|right|180|209|17,1,3|76,65,72,74,37,48,60,72|78|0|-7.5|-1
Nico Cavallo|2001-12-27|24|USA|LB|200|600|2029||185|||67,45,61,65,66,68,61,67|66|0|-1.5|3
Matt Miazga|1995-07-19|31|USA|CB|200|1800|2028|right|193|||56,36,68,53,75,78,77,65|72|0|0.2|1
Kai Trewin|2001-05-18|25|AUS|DM|200|1800|2028|right|183|||60,58,71,70,70,66,73,70|69|0|-0.1|0
James Sands|2000-07-06|26|USA|DM|200|5000|2029|right|186||28,1,1|67,58,76,63,76,76,78,77|74|0|-0.7|0
Nicolás Fernández Mercau|2000-01-11|26|ARG|ST|200|8500|2028|left|172|||80,80,76,77,32,68,69,72|77|0|-2.4|-2
Andres Perea|2000-11-14|26|USA|DM|200|2500|2027|right|184|||60,56,74,67,70,70,77,76|71|0|-0.8|-1
Bénie Traoré|2002-11-30|24|CIV|LW|200|8000|2027|right|172||6,0,1|81,74,68,82,38,46,58,76|80|0|-3.6|-4
Maxi Moralez|1987-02-27|39|ARG|AM|200|100|2028|right|159|||53,62,73,68,34,35,44,48|64|0|1.2|1
Talles Magno|2002-06-26|24|BRA|LW|200|3500|2026|right|186|||79,72,71,71,38,59,64,71|74|0|-3|-1
Thiago Martins|1995-03-17|31|BRA|CB|200|2500|2027|right|185|||61,43,61,61,82,71,75,69|74|0|-0.5|0
Alonso Martínez|1998-10-15|28|CRC|ST|200|5000|2026|right|177|||78,76,64,71,30,73,73,71|74|0|-1.3|-1
Hannes Wolf|1999-04-16|27|AUT|RW|200|5000|2026|left|179|||81,70,73,76,41,52,59,71|74|0|-1.7|-1
Greg Ranjitsingh|1993-07-18|33|TRI|GK|200|75|2027||188|||63,62,66,53,58,61,61,41|62|0|3.3|3
Luighi|2006-04-30|20|BRA|ST|200|4000|2028|right|182|205||76,74,66,70,28,69,69,69|80|0|-9.1|-3
Aiden O'Neill|1998-07-04|28|AUS|DM|200|3000|2027|right|180||3,0,0|62,61,73,64,75,71,72,74|72|0|-0.8|-1
Kevin O'Toole|1998-12-14|28|IRL|LB|200|1200|2026|left|178|||73,51,63,70,69,57,59,69|68|0|0.2|0
Max Murray|2002-04-08|24|USA|CB|200|900|2029|right|196|||54,35,59,49,68,74,73,65|70|1|-2.1|-1
Tayvon Gray|2002-08-19|24|JAM|RB|200|3000|2028|right|180|||74,51,76,69,73,66,66,74|75|0|-3.1|-1
Agustin Ojeda|2004-06-19|22|ARG|LW|200|5000|2027|right|169|||80,68,75,77,37,49,52,76|80|0|-6.9|-3
Cooper Flax|2004-01-21|22|USA|AM|200|900|2027||180|||69,66,68,67,34,50,60,61|73|1|-6.1|-1
Máximo Carrizo|2008-02-28|18|USA|CM|200|400|2026|left|168|||60,51,58,66,59,41,45,69|70|0|-7.2|2
Tomás Romero|2000-12-19|26|SLV|GK|200|150|2028|right|184|||63,61,65,54,51,58,62,36|61|0|2.3|2
Mac Learned|2002-08-05|24|USA|GK|200|900|2026||0|||71,66,68,63,73,66,66,49|70|1|-1.9|-2
Jonathan Shore|2007-04-13|19|USA|CM|200|1000|2026||173|||68,58,66,72,57,50,52,72|73|0|-9.7|1
Raul Gustavo|1999-04-24|27|BRA|CB|200|1500|2026|left|189|||60,35,58,52,73,74,71,61|69|0|-0.5|0
Drew Baiera|2007-02-28|19|USA|RB|200|200|2026||175|||64,37,54,60,58,47,48,57|67|0|-5.7|0
Kamran Acito|2004-03-05|22|USA|CB|200|900|2029|right|188|||58,35,62,56,69,68,71,60|71|1|-6.6|1
Jacob Arroyave|2007-11-12|19|USA|CM|200|500|2026||173|||59,53,66,64,55,40,49,71|69|1|-7.9|2
Matt Freese|1998-09-02|28|USA|GK|200|2000|2029|right|191||2,0,0|71,71,76,67,73,74,67,48|72|0|-0.8|0
Keaton Parks|1997-08-06|29|USA|DM|200|3000|2027|right|193|||58,57,66,65,75,84,82,76|72|0|0.2|0
Arnau Farnós|2003-01-18|23|ESP|AM|200|150|2027|right|175|||61,54,61,61,33,37,45,58|62|0|-2.7|1
Malachi Jones|2003-09-23|23|SLE|LW|200|400|2028|left|178|||72,56,58,65,31,42,48,57|65|0|-3.4|3
Stefan Ortega|1992-11-06|34|GER|GK|201|4000|2027|right|185||10,0,0|83,80,84,75,79,79,72,56|81|0|-4.2|-4
Manolis Saliakas|1996-09-12|30|GRE|RB|201|2000|2027|right|177||20,1,4|74,52,71,68,74,61,63,75|72|0|1.3|1
Zinedin Smajlović|2003-12-20|23|BIH|CB|201|3000|2027|both|191|||62,39,64,58,76,75,75,69|75|0|-5.2|-3
Lorenzo Pirola|2002-02-20|24|ITA|CB|201|11000|2027|left|188||27,1,1|71,44,70,66,79,83,85,73|79|0|-3.7|-1
David Carmo|1999-07-19|27|ANG|CB|201|5000|2028|left|196||24,1,0|59,39,68,62,75,84,81,72|75|0|-1.4|-2
Kostas Fortounis|1992-10-16|34|GRE|AM|201|1500|2027|both|183|||60,75,83,76,40,61,68,66|75|0|-1.9|-2
Gustavo Sá|2004-11-11|22|POR|AM|201|25000|2028|right|189||32,4,2|77,80,82,85,50,73,77,83|87|0|-5.8|-4
Ayoub El Kaabi|1993-06-25|33|MAR|ST|201|4500|2027|left|182||42,23,3|73,86,69,78,33,75,80,67|79|0|-0.9|-1
Gelson Martins|1995-05-11|31|POR|RW|201|2500|2027|right|173||31,5,2|80,69,69,77,37,45,56,70|74|0|1.4|1
Roman Yaremchuk|1995-11-27|31|UKR|ST|201|3500|2027|right|191||28,8,2|73,76,72,72,32,77,83,64|75|0|0.9|1
Gustavo Puerta|2003-07-23|23|COL|CM|201|10000|2028|right|173||4,0,1|75,72,85,78,71,58,67,78|81|0|-5.3|-2
Lorenzo Scipioni|2004-11-24|22|ARG|DM|201|3500|2028|right|182||24,0,0|62,58,74,72,75,70,72,75|76|0|-6.1|0
Leon Bailey|1997-08-09|29|JAM|RW|201|14000|2026|left|178||30,1,3|83,75,80,81,38,58,60,76|79|0|-0.9|-1
Remo Freuler|1992-04-15|34|CHE|CM|201|3000|2027|right|181||43,1,3|69,70,87,80,72,72,76,78|79|0|1.3|1
Jota Silva|1999-08-01|27|POR|LW|201|10000|2026|right|179||19,5,1|79,68,78,85,41,52,69,75|78|0|-2.1|-2
Theofanis Bakoulas|2005-01-04|21|GRE|DM|201|900|2027|right|175||3,0,0|63,52,69,65,67,61,61,69|74|0|-8|-4
Chiquinho|1995-07-19|31|POR|AM|201|5000|2028|right|175||36,6,6|72,72,80,81,43,59,66,77|77|0|0.5|0
Marcus Pedersen|2000-07-16|26|NOR|RB|201|3500|2026|right|184||34,2,4|71,58,70,71,76,69,69,76|73|0|0|0
Balša Popović|2000-06-10|26|MNE|GK|201|1200|2029|right|194|||72,69,69,66,71,67,70,53|70|0|0.1|0
Santiago Hezze|2001-10-22|25|ARG|DM|201|14000|2027|right|178||32,1,1|70,63,78,77,82,74,79,84|79|0|-1.9|-2
Armando González|2003-04-20|23|MEX|ST|201|15000|2028|right|182||1,0,0|82,82,76,79,33,70,78,75|82|0|-5.6|-3
Panagiotis Retsos|1998-08-09|28|GRE|CB|201|7000|2027|right|186||31,3,0|66,45,65,66,79,78,83,68|76|0|-1.4|-1
Bruno Onyemaechi|1999-04-03|27|NGA|LB|201|2500|2027|left|184||28,0,1|71,53,65,71,74,64,71,78|71|0|-0|0
Nair Tiknizyan|1999-05-12|27|ARM|LB|201|7000|2027|left|181||16,0,0|81,58,68,77,75,71,72,82|76|0|-1.3|-2
Joel Roca|2005-06-07|21|ESP|LW|201|6000|2028|right|176||33,3,1|78,72,71,78,37,49,58,70|79|0|-6.7|-1
Clayton|1999-01-11|27|BRA|ST|201|6000|2028|right|184||25,10,4|80,76,71,72,37,71,76,72|75|0|-1|-1
Dimitrios Stournaras|2001-05-30|25|GRE|GK|201|2025|2028||0|||75,74,71,67,70,71,69,54|72|1|-0.7|0
Yusuf Yazıcı|1997-01-29|29|TUR|AM|201|3500|2026|left|183||25,6,6|68,74,79,70,40,59,65,68|73|0|0.6|0
Marius Mouandilmadji|1998-01-22|28|CHA|ST|201|7000|2027|right|190||36,10,4|77,76,65,75,32,82,79,72|76|0|-1.2|-1
Thomas Kaminski|1992-10-23|34|BEL|GK|202|3000|2029||190|||81,81,78,77,82,78,71,53|80|0|-3.3|-3
Fotis Kitsos|2003-03-31|23|GRE|LB|202|600|2026|left|178|||65,48,64,63,68,58,56,68|67|0|-4|2
Senou Coulibaly|1994-09-04|32|MLI|CB|202|600|2026|right|193|||53,39,56,50,72,72,77,64|69|0|0.4|0
Carel Eiting|1998-02-11|28|NED|CM|202|1400|2026|left|179|||64,57,75,67,66,53,64,73|69|0|-0|0
Jaden Montnor|2002-08-09|24|SUR|ST|202|540|2026||0|||65,67,55,62,25,65,62,59|66|1|-1.4|2
David Akintola|1996-01-13|30|NGA|RW|202|1200|2026|right|178|||71,65,67,73,32,45,59,74|69|0|0.7|1
Andronikos Kakoullis|2001-05-03|25|CYP|ST|202|750|2027|right|180||4,2,1|63,70,58,66,23,60,65,60|66|0|0.9|1
Ewandro|1996-03-15|30|BRA|ST|202|650|2028|left|176|||69,70,65,68,25,55,56,67|66|0|1.5|2
Mateo Marić|1998-03-18|28|BIH|CM|202|540|2029||0|||60,57,66,69,61,54,56,69|64|1|1.2|1
Florin Tănase|1994-12-30|31|ROM|AM|202|1800|2026|right|185||11,1,0|69,71,70,77,44,63,70,70|72|0|0.7|1
Luuk Brouwers|1998-05-03|28|NED|AM|202|1500|2026|right|183||34,5,7|67,62,74,72,34,56,59,66|69|0|0.7|1
Mihlali Mayambela|1996-08-25|30|RSA|ST|202|540|2028||0|||65,69,59,64,29,63,67,59|66|1|1.3|1
Muamer Tanković|1995-02-22|31|SWE|LW|202|1200|2028|right|181|||70,65,75,74,35,53,56,69|70|0|0.5|1
Stefan Simić|1995-01-20|31|CZE|CB|202|400|2028|right|189|||53,38,55,51,71,67,67,57|66|0|1.6|1
Moses Odubajo|1993-07-28|33|ENG|RB|202|500|2026|right|177||5,0,0|63,54,71,70,72,55,63,73|69|0|0.9|1
Jure Balkovec|1994-09-09|32|SLO|LB|202|1200|2026|left|185||17,0,0|67,52,72,68,75,70,67,76|71|0|0.5|1
Ľubomír Šatka|1995-12-02|31|SVK|CB|202|1500|2028|right|188||29,1,1|61,43,68,61,73,76,76,69|72|0|0.6|0
Fabiano|1988-02-29|38|CYP|GK|202|50|2026|right|197||6,0,0|65,61,64,57,67,58,60,44|63|0|1.2|1
Panagiotis Andreou|2006-04-29|20|CYP|CM|202|540|2027||0|||64,53,69,64,59,46,57,63|71|1|-8.1|-1
Loïc Négo|1991-01-15|35|HUN|RB|202|500|2027|right|181||30,0,0|68,49,72,71,76,62,65,68|71|0|-0.7|-1
Jean-Kévin Duverne|1997-07-12|29|HAI|CB|202|2000|2026|right|184||24,1,2|61,36,62,58,75,69,73,66|70|0|1.1|1
Loïs Diony|1992-12-20|34|FRA|ST|202|1500|2029|right|183|||65,79,73,77,31,75,73,66|75|0|-2.2|-2
Jiří Pavlenka|1992-04-14|34|CZE|GK|203|700|2026|right|196||24,0,0|73,72,76,67,77,70,67,53|73|0|-0.4|0
Mady Camara|1997-02-28|29|GUI|CM|203|5000|2026|right|182||40,2,1|73,67,77,75,69,63,75,80|74|0|0.7|1
Jonjoe Kenny|1997-03-15|29|ENG|RB|203|2500|2027|right|176||39,0,3|74,50,66,75,75,59,63,75|72|0|0.8|1
Pantelis Chatzidiakos|1997-01-18|29|GRE|CB|203|3000|2027|right|185||37,2,1|68,47,65,60,77,71,78,68|73|0|-0.1|0
Giannis Michailidis|2000-02-18|26|GRE|CB|203|4000|2026|left|188||36,1,1|67,45,68,58,77,76,76,72|74|0|-1.1|-1
Aritz Elustondo|1994-03-28|32|ESP|CB|203|1500|2027|right|180||20,0,1|64,45,69,64,77,69,75,65|73|0|0.3|0
Baptiste Santamaria|1995-03-09|31|FRA|DM|203|2500|2026|right|183||22,1,2|59,59,78,74,72,73,78,75|74|0|1|1
Soualiho Meïté|1994-03-17|32|FRA|DM|203|1600|2026|right|187||38,3,1|56,59,73,68,76,75,80,75|73|0|0.4|1
Fyodor Chalov|1998-04-10|28|RUS|ST|203|4000|2026|right|181||38,5,2|79,74,64,75,32,67,70,73|73|0|-0.1|0
Dimitrios Pelkas|1993-10-26|33|GRE|AM|203|1200|2026|right|175||19,5,1|69,74,78,73,47,52,62,65|73|0|0.4|0
Taison|1988-01-13|38|BRA|LW|203|250|2026|right|172||43,6,9|68,66,75,72,36,46,52,53|69|0|0.6|0
Dimitris Giannoulis|1995-10-17|31|GRE|LB|203|3000|2027|left|178||29,2,5|75,59,76,75,75,66,63,78|74|0|1|1
Andrija Živković|1996-07-11|30|SRB|RW|203|8000|2026|left|169||39,6,17|83,70,83,82,44,50,57,77|79|0|-0.9|-1
Ognjen Ugrešić|2006-07-15|20|SRB|CM|203|10000|2029|right|188||6,2,0|70,70,81,78,70,74,78,77|82|0|-8.5|-2
Kristijan Jakić|1997-05-14|29|CRO|DM|203|6000|2027|right|181|96|28,2,1|65,61,76,70,76,79,80,76|75|0|0.2|0
Diego Costa|1999-07-21|27|BRA|CB|203|12000|2028|right|184||36,3,0|68,49,70,70,84,77,84,74|79|0|-2.7|-2
Christos Zafeiris|2003-02-23|23|GRE|CM|203|11000|2028|right|173||23,0,0|74,74,83,79,73,56,68,82|83|0|-4.9|-4
Abdul Rahman Baba|1994-07-02|32|GHA|LB|203|2000|2026|left|179||42,3,2|74,59,74,74,75,70,76,76|74|0|0.3|1
Taha Ali|1998-07-01|28|SWE|LW|203|1500|2027|right|174||13,4,2|76,61,64,74,29,40,56,69|69|0|0.1|0
Tom Louchet|2003-05-04|23|FRA|RW|203|7000|2026|both|178||36,3,2|83,69,71,80,42,50,63,77|78|0|-4.3|-1
Simon Banza|1996-08-13|30|COD|ST|203|11000|2027|right|189||2,0,0|75,81,77,79,41,83,80,74|79|0|-1.6|-1
Cherif Ndiaye|1996-01-23|30|SEN|ST|203|5000|2028|right|190||33,11,5|71,77,71,77,33,80,77,73|76|0|0.2|0
Greg Taylor|1997-11-05|29|SCO|LB|203|4000|2027|left|171||18,0,1|79,53,69,76,73,57,65,78|73|0|0.3|1
Dimitrios Monastirlis|2004-03-22|22|GRE|GK|203|250|2026|right|192||1,0,0|65,63,62,58,62,60,56,36|69|0|-6.1|-4
Shola Shoretire|2004-02-02|22|ENG|LW|203|2000|2027|both|179||27,6,1|77,68,68,70,40,51,56,68|75|0|-5.8|-3
Dimitris Chatsidis|2006-06-14|20|GRE|RW|203|1200|2027|left|184||20,4,4|71,63,67,67,38,48,53,68|73|0|-8.9|1
Konstantinos Balomenos|2002-03-11|24|GRE|GK|203|250|2028|right|187|||67,60,62,60,61,62,61,42|66|0|-0.8|-2
Anestis Mythou|2007-05-22|19|GRE|ST|203|1500|2027|both|188||21,5,1|70,67,55,67,23,68,64,63|73|0|-9.8|2
Kiril Despodov|1996-11-11|30|BUL|RW|203|5000|2026|right|180||30,5,4|77,71,76,81,41,56,65,69|76|0|0|0
Antonis Tsiftsis|1999-07-21|27|GRE|GK|203|1200|2027|both|191||26,0,0|68,76,69,67,67,69,62,57|70|0|0.8|1
Nick Olij|1995-08-01|31|NED|GK|204|2000|2028|right|184||1,0,0|78,73,78,69,67,74,73,52|75|0|0.6|0
Lutsharel Geertruida|2000-07-18|26|NED|RB|204|20000|2028|right|184|106|30,0,0|82,61,71,83,82,81,78,88|81|0|-2.3|-3
Yarek Gasiorowski|2005-01-12|21|ESP|CB|204|18000|2029|left|191||38,3,2|71,43,70,70,83,82,87,82|87|0|-7.7|-7
Armando Obispo|1999-03-05|27|CUW|CB|204|4000|2026|left|185||30,2,0|65,41,64,64,77,78,75,70|74|0|-1.1|-1
Ivan Perišić|1989-02-02|37|CRO|LW|204|1200|2026|both|186||46,10,17|65,73,87,83,44,63,66,66|76|0|-1.4|-1
Ryan Flamingo|2002-12-31|23|NED|CB|204|14000|2028|right|187||42,3,1|67,47,71,64,81,83,87,77|82|0|-4.8|-4
Ruben van Bommel|2004-08-03|22|NED|LW|204|10000|2029|right|192||8,4,0|80,74,73,81,42,65,75,75|83|0|-6.6|-5
Sergiño Dest|2000-11-03|26|USA|RB|204|18000|2027|right|173||41,2,9|84,59,83,80,82,63,73,81|81|0|-2.6|-3
Ricardo Pepi|2003-01-09|23|USA|ST|204|30000|2029|right|185||37,19,2|82,87,72,78,41,81,81,76|87|0|-4.1|-5
Paul Wanner|2005-12-23|21|AUT|CM|204|22000|2029|left|185||35,5,4|81,75,82,78,79,69,83,86|85|0|-6.5|-2
Sami Ouaissa|2004-10-02|22|NED|RW|204|8000|2027|left|186||37,8,7|76,73,76,82,43,64,72,80|80|0|-6.5|-3
Alassane Pléa|1993-03-10|33|FRA|ST|204|2500|2027|right|181||3,0,1|75,78,67,79,31,79,76,62|76|0|-0.8|0
Mauro Júnior|1999-05-06|27|BRA|LB|204|18000|2028|left|171||37,1,11|86,60,83,81,80,68,73,83|81|0|-3|-3
Filip Kostić|1992-11-01|34|SRB|LW|204|2000|2029|left|184||24,3,1|72,76,79,80,42,58,62,74|76|0|-2.1|-2
Esmir Bajraktarević|2005-03-10|21|BIH|RW|204|8000|2028|left|175||39,7,5|82,76,74,75,39,52,60,78|82|0|-6.9|-2
Guus Til|1997-12-22|29|NED|AM|204|15000|2027|right|188||41,17,8|76,84,81,79,43,72,77,78|80|0|-1.4|-1
Sven Mijnans|2000-03-09|26|NED|AM|204|15000|2030|left|190||39,15,9|77,80,81,82,44,67,76,76|80|0|-2.4|-3
Jerdy Schouten|1997-01-12|29|NED|DM|204|20000|2029|right|185||40,1,2|71,73,78,81,81,85,87,88|81|0|-1.6|-1
Mikkel Bro Hansen|2009-01-25|17|DEN|ST|204|800|2026|right|188||1,0,0|64,63,51,57,21,67,55,59|73|0|-8.3|2
Kodai Sano|2003-09-25|23|JPN|CM|204|12000|2027|right|180||39,3,8|75,70,81,79,78,66,74,88|82|0|-5.1|-5
Kiliann Sildillia|2002-05-16|24|FRA|RB|204|7000|2029|right|186||26,2,5|76,55,79,80,73,72,78,76|78|0|-2.6|-3
Dennis Man|1998-08-26|28|ROU|RW|204|15000|2028|left|183||35,11,7|85,80,78,77,45,57,70,80|79|0|-1.8|-2
Sam Lammers|1997-04-30|29|NED|ST|204|4000|2026|both|191||29,7,8|73,73,71,73,30,76,75,69|73|0|0.7|1
Noah Fernandez|2008-01-09|18|BEL|CM|204|4000|2029|left|170||13,1,1|70,67,73,72,69,52,50,72|79|0|-9.9|-1
Matěj Kovář|2000-05-17|26|CZE|GK|204|8000|2029|right|196||47,0,0|79,77,78,76,86,82,76,58|79|0|-2|-2
Ayoni Santos|2005-07-18|21|CPV|AM|204|2000|2028|right|183||29,2,1|76,67,66,74,39,60,61,71|76|0|-7.1|0
Amir Bouhamdi|2008-06-17|18|MAR|ST|204|2000|2027||0|||71,69,52,63,26,68,63,68|76|1|-10.8|2
Fabian Merién|2008-09-26|18|NED|CB|204|2000|2027|right|191||2,0,0|58,33,59,51,69,75,67,64|77|1|-11.2|0
Adamo Nagalo|2002-09-22|24|BFA|CB|204|2800|2028|right|188||10,0,0|64,44,58,56,78,72,75,65|73|0|-3.1|0
Tijn Smolenaars|2005-02-23|21|NED|GK|204|100|2027|right|197|||58,57,58,50,67,56,56,37|64|0|-4.7|-1
Carlos Miguel|1998-10-09|28|BRA|GK|205|7000|2029|left|204|||78,79,76,74,83,74,72,55|78|0|-2|-2
Alexander Barboza|1995-03-16|31|ARG|CB|205|5000|2027|left|193|||67,43,73,59,79,80,82,70|77|0|-0.6|-1
Bruno Fuchs|1999-04-01|27|BRA|CB|205|4000|2028|right|190||1,0,0|65,40,65,58,76,75,81,71|74|0|-1.7|-2
Agustín Giay|2004-01-16|22|ARG|RB|205|10000|2029|right|180||1,0,0|79,58,73,73,79,67,73,90|84|0|-6.9|-5
Jefté|2003-12-21|23|BRA|LB|205|4000|2029|left|183||4,0,0|73,54,74,73,73,70,75,78|78|0|-4.8|-3
Felipe Anderson|1993-04-15|33|BRA|LW|205|1500|2026|right|175|||76,73,74,75,38,48,58,69|74|0|0.2|0
Andreas Pereira|1996-01-01|30|BRA|CM|205|14000|2027|right|178|||74,74,85,84,69,69,76,88|80|0|-1.6|-1
Vitor Roque|2005-02-28|21|BRA|ST|205|38000|2028|right|174||1,0,0|87,86,75,87,38,71,79,83|90|0|-6.7|-4
Paulinho|2000-07-15|26|BRA|AM|205|9000|2028|right|177||1,0,0|80,74,78,80,48,58,64,73|77|0|-2|-2
Jhon Arias|1997-09-21|29|COL|RW|205|15000|2028|right|168||31,2,1|87,76,76,81,43,47,56,79|79|0|-1.4|-1
Khellven|2001-02-25|25|BRA|RB|205|6000|2029|right|176||1,0,0|81,58,71,74,76,60,66,81|75|0|-1.8|-2
Marcelo Lomba|1986-12-18|40|BRA|GK|205|75|2027|right|189|||65,65,66,62,65,62,63,46|65|0|1.9|2
Gustavo Gómez|1993-05-06|33|PAR|CB|205|3500|2026|right|185||3,0,0|65,43,73,64,85,75,75,69|78|0|-1.3|-1
Marlon Freitas|1995-03-27|31|BRA|DM|205|6000|2027|right|185|||62,62,79,72,82,72,84,76|78|0|-0.9|-1
Maurício|2001-06-22|25|PAR|AM|205|15000|2027|left|175||3,1,0|82,76,80,85,47,54,70,76|80|0|-3.2|-3
Ramón Sosa|1999-08-31|27|PAR|AM|205|10000|2029|right|178||1,0,0|75,74,81,81,50,59,63,74|78|0|-2.4|-3
Bruno Bertinato|1998-05-31|28|BRA|GK|205|200|2029|left|194|||60,61,64,61,65,56,56,41|62|0|2.3|2
Joaquín Piquerez|1998-08-24|28|URU|LB|205|12000|2029|left|185|||81,64,74,74,81,77,80,80|78|0|-2.7|-2
Murilo|1997-03-27|29|BRA|CB|205|5000|2026|right|188|||67,42,65,62,80,72,77,69|75|0|-0.9|-1
Lucas Evangelista|1995-02-06|31|BRA|CM|205|4000|2026|left|181|||64,67,81,76,72,63,72,83|76|0|-0.1|0
Emiliano Martínez|1999-08-17|27|URU|DM|205|6500|2028|right|184||1,0,0|64,61,75,68,78,75,79,80|75|0|-1.8|-1
José Manuel López|2000-12-06|26|ARG|ST|205|25000|2028|left|190||2,0,0|79,82,73,81,34,89,88,76|82|0|-3.2|-3
Luiz Benedetti|2006-06-07|20|BRA|CB|205|4000|2028|left|197|||63,38,65,56,74,82,74,65|80|0|-9.6|-3
Larson|2005-07-10|21|BRA|CM|205|400|2029|right|183|||57,55,65,65,59,51,70,63|70|0|-7|-1
Arthur Gabriel|2005-09-04|21|BRA|LB|205|3000|2028|left|177|||77,48,71,73,70,63,63,77|78|0|-8.2|-1
Iñaki Peña|1999-03-02|27|ESP|GK|206|4000|2028|right|184||16,0,0|79,73,79,70,70,71,72,53|75|0|-1.2|-1
Davide Calabria|1996-12-06|30|ITA|RB|206|4500|2027|right|176||33,3,5|77,55,78,79,76,67,68,73|75|0|0.3|1
Giorgos Katris|2005-10-14|21|GRE|CB|206|500|2029|right|0||23,0,0|54,30,56,55,66,64,71,62|70|0|-7.9|-1
Pedro Chirivella|1997-05-23|29|ESP|DM|206|5000|2026|right|178||34,0,2|68,58,76,70,77,71,74,75|74|0|0.5|1
Anass Salah-Eddine|2002-01-18|24|MAR|LB|206|12000|2027|left|181|79|31,0,2|81,60,75,78,79,69,74,85|81|0|-3.3|-5
Stefan de Vrij|1992-02-05|34|NED|CB|206|3000|2026|right|189||17,0,0|60,40,69,62,80,86,86,62|78|0|0.9|1
Andrews Tetteh|2001-05-25|25|GRE|ST|206|4000|2028|right|188||33,12,8|73,76,64,67,33,78,75,68|73|0|-0.3|0
Adriano Jagušić|2005-09-06|21|CRO|AM|206|5000|2029|left|178||4,0,0|75,72,75,77,38,54,64,70|82|0|-7.9|-4
Cyriel Dessers|1994-12-08|32|NGA|ST|206|3000|2027|right|185||15,4,2|71,80,68,77,33,74,72,70|76|0|-0.4|-1
Santino Andino|2005-10-25|21|ARG|LW|206|6000|2029|right|174||13,1,1|77,68,73,81,35,46,56,72|82|0|-7.5|-5
Lucas Chaves|1995-08-09|31|ARG|GK|206|900|2026|right|182||16,0,1|72,73,73,68,63,70,65,54|71|0|1.8|2
Erik Palmer-Brown|1997-04-24|29|USA|CB|206|1500|2026|right|186||28,1,0|59,40,60,59,75,66,70,67|69|0|1.5|2
Sverrir Ingi Ingason|1993-08-05|33|ISL|CB|206|1800|2027|right|188||28,0,0|67,39,65,62,76,80,83,63|75|0|-0|0
Pavlos Pantelidis|2002-09-16|24|GRE|RW|206|1000|2028|right|0||23,7,3|69,65,66,69,35,44,57,66|70|0|-1|0
Sotiris Kontouris|2005-02-24|21|GRE|CM|206|1500|2028|right|183||21,2,0|59,59,72,71,68,61,68,71|75|0|-7.6|-2
Triantafyllos Tsapras|2001-10-22|25|GRE|RB|206|1500|2029|right|186||31,1,9|74,50,69,71,65,66,70,71|69|0|0.8|1
Vicente Taborda|2001-06-14|25|ARG|AM|206|4000|2028|right|178||22,6,3|73,74,74,77,39,55,62,68|74|0|-0.9|-1
Azzedine Ounahi|2000-04-19|26|MAR|CM|206|10000|2029|right|182||30,5,5|69,72,87,74,68,70,77,81|78|0|-1.8|-2
Etienne Camara|2003-03-30|23|FRA|DM|206|4000|2029|left|190||40,2,3|62,58,71,69,76,76,83,77|76|0|-4.3|-2
Imrân Louza|1999-05-01|27|MAR|CM|206|7000|2027|left|178|||76,68,82,76,69,64,71,78|76|0|-2|-2
Facundo Pellistri|2001-12-20|25|URU|RW|206|5000|2027|right|174||15,0,2|83,66,67,79,37,49,55,74|74|0|-1|-1
Victor Kristiansen|2002-12-16|24|DEN|LB|206|9000|2027|left|181||1,0,0|80,60,72,81,76,70,72,82|79|0|-3.6|-4
Giannis Bokos|2007-02-03|19|GRE|RW|206|300|2026||0||7,0,0|63,59,59,59,25,37,46,60|66|0|-6.6|3
Kings Kangwa|1999-04-06|27|ZAM|CM|206|1500|2027|right|170|||68,60,73,73,59,50,62,76|69|0|0|0
Rick van Drongelen|1998-12-20|28|NED|CB|206|6000|2027|left|188||34,2,2|68,46,71,64,77,84,78,68|76|0|-2|-2
Konstantinos Kotsaris|1996-07-25|30|GRE|GK|206|450|2026|right|185||7,0,0|68,70,68,62,56,69,63,44|67|0|2.6|2
Elmin Rastoder|2001-10-07|25|MKD|ST|206|4000|2029|right|191|||75,74,63,73,30,72,81,69|73|0|-1.5|-1
Giorgos Kyriakopoulos|1996-02-05|30|GRE|LB|206|2000|2028|left|186||37,2,3|75,56,67,69,72,73,73,79|72|0|1.1|1
Levi García|1997-11-20|29|TRI|ST|206|7000|2027|left|181||31,7,5|82,78,70,75,34,68,73,70|76|0|-0.2|0
Jakub Kiwior|2000-02-15|26|POL|CB|207|35000|2029|left|189||34,0,2|81,48,80,69,86,82,91,78|84|0|-4.2|-4
Jan Bednarek|1996-04-12|30|POL|CB|207|11000|2028|right|189||44,2,0|66,52,71,65,83,86,85,83|81|0|-1.2|-2
Chris Smalling|1989-11-22|37|ENG|CB|207|1000|2027|right|194|||47,44,70,60,77,83,83,56|75|0|-1.7|-2
William Gomes|2006-03-15|20|BRA|RW|207|25000|2028|left|171||40,12,1|93,79,73,79,48,50,60,80|89|0|-6.8|-5
Victor Froholdt|2006-02-25|20|DEN|CM|207|50000|2029|right|187||47,7,7|82,75,89,84,76,79,85,89|95|0|-6|-7
Samu Aghehowa|2004-05-05|22|ESP|ST|207|45000|2028|right|193||28,16,1|76,92,74,75,37,84,90,80|90|0|-3.2|-6
Gabri Veiga|2002-05-27|24|ESP|AM|207|30000|2029|right|185||42,6,10|78,85,89,78,47,68,81,81|85|0|-3.4|-5
Pepê|1997-02-24|29|BRA|RW|207|17000|2027|right|175||42,3,6|86,71,79,86,43,51,65,79|80|0|-1.5|-1
Zaidu Sanusi|1997-06-13|29|NGA|LB|207|3000|2026|left|182||28,1,2|73,50,73,72,72,68,68,76|72|0|0.9|1
Pablo Rosario|1997-01-07|29|DOM|DM|207|8000|2028|right|188||36,2,2|59,62,73,72,80,79,85,79|76|0|0|0
Cláudio Ramos|1991-11-16|35|POR|GK|207|800|2026|right|183||3,0,0|76,75,79,66,70,75,70,55|75|0|-1.4|-1
Vasco Sousa|2003-04-03|23|POR|CM|207|2000|2029|right|169||9,1,0|74,62,72,79,59,57,58,76|72|0|-4.1|1
Hwang In-beom|1996-09-20|30|KOR|DM|207|7000|2027|both|177||27,2,6|69,66,82,75,76,69,79,83|78|0|-0|-1
Borja Sainz|2001-02-21|25|ESP|LW|207|20000|2029|right|174||43,6,6|87,73,77,86,43,57,60,79|81|0|-2.4|-3
Nehuén Pérez|2000-06-24|26|ARG|CB|207|12000|2028|right|186||6,1,0|65,45,67,68,82,82,83,77|79|0|-2.8|-3
André Silva|1995-11-06|31|POR|ST|207|3000|2026|right|186||32,10,0|72,79,64,73,31,76,73,68|75|0|1.1|1
Alberto Costa|2003-09-29|23|POR|RB|207|18000|2029|right|186||42,1,9|77,63,80,80,84,79,82,82|82|0|-5.1|-4
Dominik Prpić|2004-05-19|22|CRO|CB|207|4000|2029|left|188||9,0,0|66,42,63,63,76,77,76,69|80|0|-6.5|-3
Alan Varela|2001-07-04|25|ARG|DM|207|32000|2029|right|177||40,2,0|72,69,84,81,85,74,79,89|83|0|-1.7|-2
João Costa|1996-02-02|30|POR|GK|207|500|2029|right|186||1,0,0|72,70,66,60,61,65,60,43|67|0|2.4|3
Santiago Giménez|2001-04-18|25|MEX|ST|207|18000|2028|left|180|75|20,1,3|87,81,71,82,34,76,75,75|80|0|-3.3|-3
Gabriel Mec|2008-04-11|18|BRA|AM|207|16000|2026|both|173|||73,76,75,83,43,55,55,76|87|0|-9|-3
Seko Fofana|1995-05-07|31|CIV|CM|207|8000|2028|right|185|142|34,4,1|67,73,84,80,73,71,82,83|79|0|0.2|0
Martim Fernandes|2006-01-18|20|POR|RB|207|12000|2029|right|181||30,1,2|84,60,78,76,73,69,74,83|83|0|-7.8|-2
Francisco Moura|1999-08-16|27|POR|LB|207|9000|2028|left|181||28,3,2|81,60,70,76,80,68,74,81|77|0|-1.7|-1
Oskar Pietuszewski|2008-05-20|18|POL|LW|207|25000|2030|right|179||22,3,4|81,75,75,83,41,58,58,76|88|0|-7.5|-4
Diogo Costa|1999-09-19|27|POR|GK|207|40000|2029|right|188||48,0,0|86,86,93,80,80,84,84,63|86|0|-1.4|-1
Shakhruddin Magomedaliyev|1994-06-12|32|AZE|GK|208|700|2027|right|185|||72,73,73,62,66,72,62,49|71|0|0.3|0
Matheus Silva|1997-10-03|29|BRA|RB|208|500|2027|right|182|||67,38,66,61,63,61,60,67|64|0|2.4|2
Bence Várkonyi|2002-03-18|24|HUN|CB|208|450|2028||0|||58,30,54,48,65,69,69,59|67|1|-1.5|1
Bruno Langa|1997-10-31|29|MOZ|LB|208|1000|2028|left|178||22,0,0|66,48,64,70,68,62,62,72|67|0|2.3|2
Jaly Mouaddib|2000-11-18|26|FRA|LW|208|450|2027|both|181|||69,58,58,67,32,44,55,62|63|1|1.4|2
Marko Janković|1995-07-09|31|MNE|CM|208|800|2026|left|172||13,3,2|60,64,74,74,64,51,59,68|69|0|1.3|1
Zakaria Sawo|2000-01-11|26|SWE|ST|208|450|2029|right|185|||64,65,56,62,24,62,65,61|63|1|1.4|2
Joni Montiel|1998-09-03|28|ESP|AM|208|700|2026|left|173|||66,66,63,70,38,46,55,65|65|0|0.8|1
Reda Khadra|2001-07-04|25|LBN|AM|208|1200|2026|right|175||8,0,0|68,61,69,73,35,48,56,70|68|0|0.6|0
Behlul Mustafazade|1997-02-27|29|AZE|CB|208|1000|2026|right|190||15,1,1|58,36,62,55,70,70,71,64|68|0|1.3|1
Taofeek Ismaheel|2000-07-16|26|NGA|RW|208|1500|2026|right|172|||77,61,67,71,35,41,53,68|69|0|0|0
Kady Borges|1996-05-02|30|BRA|RW|208|2500|2026|left|173|||77,68,74,74,38,43,62,70|72|0|-0.2|0
Oleksiy Kashchuk|2000-06-29|26|UKR|RW|208|1800|2027|left|180|||71,65,67,75,34,47,61,70|70|0|-0.4|-1
Musa Qurbanlı|2002-04-13|24|AZE|ST|208|700|2026|right|183||11,1,0|70,67,60,63,25,62,63,60|66|0|-1.2|1
Martin Zlomislić|1998-08-16|28|BIH|GK|208|2000|2028|right|189||6,0,0|73,74,74,65,70,70,68,50|72|0|-0.6|0
Čebrails Makreckis|2000-05-10|26|LAT|CB|208|450|2029||0|||56,38,59,49,67,66,65,54|64|1|0.9|1
Renaldo Cephas|1999-12-18|27|JAM|LW|208|900|2028|right|179||29,1,3|71,58,63,72,37,51,54,66|66|0|1.4|2
Diego Rosa|2002-10-12|24|BRA|DM|208|2000|2027|right|182|||64,55,70,64,71,66,79,75|74|0|-2.7|-2
Pedro Bicalho|2001-04-23|25|BRA|DM|208|1000|2027|right|178|||66,52,71,62,66,63,63,75|67|0|0.3|0
Elvin Cafarguliyev|2000-10-26|26|AZE|LB|208|1500|2026|left|180||16,2,2|71,53,70,67,70,59,61,73|69|0|0.2|0
Badavi Guseynov|1991-07-11|35|AZE|CB|208|125|2026|right|185||2,0,0|44,40,66,51,69,67,65,51|65|0|-0.1|0
Samuel Lobato|2001-10-19|25|POR|CM|208|450|2027|right|184|||62,57,65,64,59,57,64,70|63|1|1.3|2
Christian Früchtl|2000-01-28|26|GER|GK|209|1000|2026|left|193||1,0,0|69,70,70,67,71,63,67,47|69|0|0.1|0
John Mellberg|2006-07-30|20|SWE|CB|209|2000|2028|left|191|||60,42,60,53,74,69,73,65|75|0|-9.9|1
Soumaïla Diabaté|2004-11-22|22|MLI|DM|209|8000|2026|right|168||10,0,1|72,63,81,70,77,60,75,82|81|0|-6.4|-2
Umut Tohumcu|2004-08-11|22|GER|CM|209|5000|2027|right|175|104|8,0,0|70,67,80,80,65,60,70,74|77|0|-6.4|0
Sōta Kitano|2004-08-13|22|JPN|RW|209|6000|2028|right|172||9,0,2|80,71,73,79,42,44,58,77|80|0|-6.8|-2
Haris Tabaković|1994-06-20|32|BIH|ST|209|3500|2028|right|196||35,15,3|68,79,69,72,31,87,82,65|76|0|0|0
Yorbe Vertessen|2001-01-08|25|BEL|ST|209|5000|2028|right|174||11,4,0|81,77,61,78,32,64,67,71|74|0|-1.3|-1
Frans Krätzig|2003-01-14|23|GER|LB|209|2800|2028|left|177||7,1,0|73,54,70,74,73,62,63,73|74|0|-4.3|-1
Bartosz Mazurek|2007-01-03|19|POL|AM|209|4500|2030|right|180||3,0,0|75,70,74,72,38,55,59,71|79|0|-9.7|0
Nikolas Veratschnig|2003-01-24|23|AUT|RW|209|2500|2027|right|180||23,0,1|77,69,72,70,38,51,60,68|76|0|-3.9|-4
Karim Konaté|2004-03-21|22|CIV|ST|209|12000|2027|right|178||4,0,1|79,82,65,79,39,78,71,76|82|0|-6.9|-3
Edmund Baidoo|2006-01-30|20|GHA|ST|209|8000|2028|right|174||12,2,0|81,78,61,81,31,65,67,76|82|0|-8.6|-3
Tim Drexler|2005-03-06|21|GER|CB|209|3000|2027|right|186|||65,36,66,55,76,71,73,68|77|0|-8.3|-1
Stefan Lainer|1992-08-27|34|AUT|RB|209|800|2026|right|175||10,0,2|71,51,74,74,75,54,64,72|72|0|-0.7|-1
Damir Redzic|2003-03-23|23|HUN|RW|209|4000|2029|left|179|||79,71,73,73,36,54,58,72|75|0|-4.9|0
Johannes Moser|2008-01-16|18|AUT|CM|209|750|2027||0|||61,54,66,64,58,49,54,68|71|1|-8.7|2
Filip Matijašević|2008-03-04|18|SRB|AM|209|4000|2030|right|182|||72,68,70,74,42,53,55,64|78|0|-10.2|2
Gaoussou Diakité|2005-09-26|21|MLI|ST|209|3000|2027|right|182||6,2,0|71,78,61,66,32,65,70,66|77|0|-7.8|-3
Dominik Schmid|1998-03-10|28|SWI|LB|209|3000|2029|left|183||9,0,0|74,49,71,71,71,69,70,80|72|0|-0.8|-1
Abubakr Barry|2000-07-02|26|GAM|CM|209|3000|2028|right|190||4,0,0|65,67,74,69,70,71,81,77|72|0|-0.8|-1
Aboubacar Camara|2001-01-05|25|BFA|CB|209|250|2027|right|190|||52,33,55,42,65,62,63,56|61|0|1.8|2
Jesper Lindstrøm|2000-02-29|26|DEN|RW|209|4000|2027|right|182|77|13,0,0|81,69,67,75,35,53,61,72|73|0|-0.7|-1
Justin Omoregie|2003-09-21|23|AUT|CM|209|400|2026|left|191|||59,58,67,62,56,65,65,66|65|0|-3.6|2
Leandro Morgalla|2004-09-13|22|GER|RB|209|1350|2027|right|186|||69,53,66,63,71,64,71,72|72|1|-6.4|-1
Nikola Šarčević|2006-12-27|19|AUT|GK|209|750|2028|right|191|||64,70,65,61,65,67,62,44|76|1|-10.3|-3
Enrique Aguilar|2007-01-27|19|SUI|ST|209|1500|2026|right|186||2,0,0|68,69,56,64,23,67,67,62|76|0|-10.5|-2
Kévin Boma|2002-11-20|24|TOG|CB|209|6000|2030|right|193||21,1,1|64,40,68,66,76,80,84,64|78|0|-3.1|-4
Valentin Zabransky|2007-02-02|19|AUT|CB|209|750|2028|both|193|||54,31,53,52,66,70,67,64|72|1|-9.4|2
Christian Zawieschitzky|2007-05-02|19|AUT|GK|209|1000|2029|left|192||1,0,0|68,70,67,59,66,65,63,45|74|0|-11.1|-2
Anrie Chase|2004-03-24|22|JPN|CB|209|2000|2029|right|188|||64,30,61,61,75,68,74,66|77|0|-7|-3
Ivor Pandur|2000-03-25|26|CRO|GK|210|4500|2026|right|187|||76,81,73,75,72,76,72,56|76|0|-1.5|-2
Ross McCrorie|1998-03-18|28|SCO|DM|210|1800|2027|right|187|||57,55,73,63,70,70,77,70|70|0|-0.4|-1
Ben Godfrey|1998-01-15|28|ENG|CB|210|5000|2028|right|184|64|4,0,0|68,41,67,64,78,74,77,71|75|0|-1.7|-2
John Souttar|1996-09-25|30|SCO|CB|210|2000|2026|right|186||35,0,0|64,45,68,61,74,74,77,69|72|0|0.7|1
Dan Neil|2001-12-13|25|ENG|CM|210|1800|2028|left|185||5,0,0|62,63,73,70,66,64,70,76|70|1|-0.3|0
Lawrence Shankland|1995-08-10|31|SCO|ST|210|3000|2027|right|185||27,14,4|69,76,70,75,34,77,80,69|75|0|0.8|0
Youssef Chermiti|2004-05-24|22|POR|ST|210|15000|2028|right|192||34,11,3|78,82,69,74,38,84,81,73|83|0|-5.9|-2
Kim Min-su|2006-01-19|20|KOR|LW|210|2000|2028|right|177|||74,68,66,70,33,47,54,66|75|0|-9.4|-1
Cammy Devlin|1998-06-07|28|AUS|CM|210|2000|2027|right|170||25,1,0|63,63,73,77,64,49,63,76|70|0|0.3|0
José Cifuentes|1999-03-12|27|ECU|CM|210|4000|2027|right|178|||72,68,76,75,69,63,70,76|73|0|-1.2|-1
Daisuke Yokota|2000-06-15|26|JPN|RW|210|1700|2028|left|181|||73,67,65,72,40,49,62,69|69|0|-0.1|0
Kosta Nedeljković|2005-12-16|21|SRB|RB|210|6000|2028|right|184|1|6,0,0|77,55,72,74,75,72,74,78|80|0|-7.7|-2
Kevin Kelsy|2004-07-27|22|VEN|ST|210|4000|2027|left|193|||68,77,65,70,32,76,81,65|76|0|-6.9|-1
Ryan Naderi|2003-07-10|23|CZE|ST|210|4500|2028|right|194||10,3,3|69,76,68,68,29,80,84,70|78|0|-4.8|-2
Dujon Sterling|1999-10-24|27|ENG|RB|210|2500|2026|right|186||13,1,1|72,47,67,71,73,69,70,75|71|0|-0.3|0
Vanja Dragojević|2006-01-11|20|SRB|DM|210|8000|2029|right|184||5,0,0|68,63,78,72,76,75,79,75|84|0|-8.9|-5
Djeidi Gassama|2003-09-10|23|MTN|LW|210|6000|2028|right|177||49,8,6|84,72,69,78,38,52,56,72|78|0|-4.5|0
Olwethu Makhanya|2004-04-30|22|RSA|CB|210|2000|2026|right|185|||63,37,61,60,74,70,76,66|74|0|-7|-2
Tuur Rommens|2003-03-26|23|BEL|LB|210|7000|2028|left|185||23,1,1|74,55,72,75,80,73,75,79|79|0|-4.6|-1
Badredine Bouanani|2004-12-08|22|ALG|RW|210|10000|2029|left|177|113|32,2,2|81,67,73,85,47,54,64,82|82|0|-5.9|-3
Bojan Miovski|1999-06-24|27|MKD|ST|210|2500|2028|left|189||37,12,1|75,74,61,63,34,71,74,65|71|0|0.4|1
James Penrice|1998-12-22|28|SCO|LB|210|2500|2027|left|181|160|24,0,1|73,48,68,74,71,67,68,77|71|0|-0.2|0
Liam Kelly|1996-01-23|30|SCO|GK|210|800|2027|right|184||2,0,0|69,74,69,65,66,69,62,50|69|0|1.6|2
Emmanuel Fernandez|2001-11-20|25|NGA|CB|210|18000|2028|right|198||27,5,0|66,52,73,67,78,90,92,74|80|0|-2.2|-2
Tochi Chukwuani|2003-03-24|23|DEN|DM|210|5000|2028|right|187||20,3,0|62,65,72,72,73,79,86,80|78|0|-4.4|-4
Nicolas Raskin|2001-02-23|25|BEL|DM|210|12000|2027|right|178||49,5,10|72,72,80,77,80,76,80,82|79|0|-2.4|-2
Ross McCausland|2003-05-12|23|NIR|RW|210|750|2027|right|183||2,0,0|69,62,64,67,36,49,57,66|67|0|-3.6|3
Findlay Curtis|2006-06-09|20|SCO|LW|210|2000|2028|right|180||30,3,3|73,66,68,70,31,53,56,67|76|0|-8.4|0
Matheus|1992-03-29|34|BRA|GK|211|2000|2027|right|190||16,0,0|82,74,80,71,79,76,75,60|78|0|-2.1|-2
Yūta Nakayama|1997-02-16|29|JPN|CB|211|1500|2027|left|181|||64,37,62,59,75,66,67,63|69|0|0.6|1
Mirko Ivanić|1993-09-13|33|MNE|AM|211|3000|2026|right|184||12,3,4|68,75,85,75,46,68,68,73|77|0|-0.7|-1
Mahmudu Bajo|2004-08-15|22|GAM|DM|211|2000|2028|right|185||4,0,0|57,54,70,66,72,70,74,76|77|0|-6.6|-4
Marko Arnautović|1989-04-19|37|AUT|ST|211|2000|2026|both|192||16,4,1|63,83,70,77,34,87,80,65|78|0|-2.5|-3
Kristiyan Balov|2006-07-26|20|BUL|CM|211|990|2027||0|||62,59,72,66,60,56,59,68|75|1|-9.7|-4
Bamba Dieng|2000-03-23|26|SEN|ST|211|15000|2026|right|178||23,10,1|83,84,69,78,32,68,74,74|79|0|-2.1|-2
Aleksandar Katai|1991-02-06|35|SRB|AM|211|700|2026|right|182||14,1,2|61,69,79,76,40,63,66,62|72|0|-1.4|-1
Miloš Veljković|1995-09-26|31|SRB|CB|211|2500|2027|right|188||15,0,1|58,41,65,63,78,77,76,67|74|0|0.4|0
Osman Bukari|1998-12-13|28|GHA|RW|211|2500|2029|both|170|||74,64,67,78,41,40,55,70|71|0|-0.5|-1
Mohammad Abu Fani|1998-04-27|28|ISR|CM|211|3000|2026|right|164||4,0,1|73,65,75,82,64,49,57,75|72|0|-0.9|-1
Kim Ye-geon|2008-08-07|18|KOR|AM|211|550|2028||170|||64,52,63,68,30,36,40,60|70|1|-7.9|1
Tomás Händel|2000-11-27|26|POR|DM|211|6000|2028|left|180||12,0,1|66,61,79,71,73,73,84,78|75|0|-1.6|-1
Timi Max Elšnik|1998-04-29|28|SVN|CM|211|6000|2027|left|182||15,0,3|69,68,82,77,68,61,70,78|75|0|-1.5|-1
Vasilije Kostov|2008-05-11|18|SRB|AM|211|25000|2027|right|176||8,2,0|82,76,83,78,42,58,56,72|89|0|-7.6|-3
Mihailo Ristić|1995-10-31|31|SRB|LB|211|800|2026|left|180||14,0,0|65,52,66,73,71,61,62,73|68|0|2|2
Matej Strika|2009-08-20|17|SRB|LB|211|550|2026|left|184|||63,40,57,60,60,60,49,61|71|1|-7.4|2
Franklin Tebo Uchenna|2000-01-15|26|NGA|CB|211|3000|2027|right|192||7,1,1|64,40,68,60,73,77,77,64|72|0|-1.1|-1
Derrick Luckassen|1995-07-03|31|GHA|CB|211|1200|2028|right|186|||63,43,60,60,75,72,73,63|71|0|0.5|0
Rade Krunić|1993-10-07|33|BIH|DM|211|3500|2026|right|184||13,2,0|63,68,79,75,80,77,82,75|78|0|-0.9|-1
Vladimir Lučić|2002-06-28|24|SRB|LW|211|1800|2026|right|185||6,0,0|76,68,67,70,37,54,55,61|72|0|-2.1|-1
Stefan Gudelj|2006-05-18|20|SRB|CB|211|1000|2028|right|194|||57,40,56,54,69,71,69,59|73|0|-10.1|-1
Savo Radanović|2009-02-28|17|SRB|GK|211|700|2027|right|195|||64,61,62,57,64,62,56,43|75|0|-9|0
Dimitrije Šarić|2008-11-04|18|SRB|RW|211|300|2027|left|185|||66,50,61,57,30,49,48,59|66|0|-6.6|3
Matej Gashtarov|2006-11-15|20|MKD|DM|211|990|2028|right|189|||55,53,68,57,64,69,71,74|73|1|-9.6|-1
Andrej Sibinović|2009-10-07|17|SRB|CM|211|550|2028||0|||57,58,65,63,49,51,43,62|72|1|-7.4|2
Muhammed Cham|2000-09-26|26|AUT|AM|211|3500|2026|left|180|222|7,0,0|73,71,72,77,45,50,65,72|73|0|-0.9|-1
Adem Avdić|2007-09-24|19|SRB|LB|211|10000|2029|left|173||3,0,0|81,59,76,78,72,60,62,82|82|0|-9.1|0
Loizos Loizou|2003-07-18|23|CYP|RW|211|2200|2027|left|169||6,2,3|79,64,72,72,36,38,49,66|72|0|-4.5|0
Ivan Guteša|2002-04-04|24|SRB|GK|211|800|2026|left|189|||72,72,66,58,63,67,61,46|69|0|-1.8|1
Tobías Ramírez|2006-11-11|20|ARG|CB|212|3500|2028|right|185|||66,37,64,62,76,71,73,64|80|0|-9.5|-4
Francisco Ortega|1999-03-19|27|ARG|LB|212|7000|2027|left|177||29,1,3|82,56,77,78,72,67,71,79|76|0|-1.1|-1
Juan Carlos Portillo|2000-05-18|26|ARG|CB|212|3200|2027|right|182|||71,45,64,61,77,71,72,65|73|0|-1.3|-2
Aníbal Moreno|1999-05-13|27|ARG|DM|212|8000|2026|right|177||1,0,0|70,66,72,72,83,70,78,77|76|0|-2.1|-2
Mauro Arambarri|1995-09-30|31|URU|CM|212|8000|2027|right|175||37,6,2|72,71,82,87,80,62,70,80|80|0|-0.7|-1
Sebastián Driussi|1996-02-09|30|ARG|ST|212|4500|2027|both|179|||76,79,65,75,33,72,71,74|75|0|-0.6|0
Ángel Correa|1995-03-09|31|ARG|AM|212|8000|2029|right|171|||76,76,82,82,50,59,63,79|79|0|-1.1|-1
Lautaro Rivero|2003-11-01|23|ARG|CB|212|7000|2028|left|185|||73,44,69,62,79,79,77,73|80|0|-5.8|-3
Fausto Vera|2000-03-26|26|ARG|DM|212|4500|2026|right|180|||65,59,72,73,77,68,76,77|74|0|-1.4|-2
Lucas Beltrán|2001-03-29|25|ARG|ST|212|8000|2026|right|176|68|30,3,2|79,79,66,82,37,67,69,73|76|0|-1.1|-1
Rafael Santos Borré|1995-09-15|31|COL|ST|212|3500|2028|right|174|||78,80,65,77,33,65,68,70|75|0|-0.3|0
Giovanni González|1994-09-20|32|URU|RB|212|2000|2026|right|173||34,0,4|73,53,74,76,76,59,67,76|74|0|0.8|0
Marcos Acuña|1991-10-28|35|ARG|LB|212|1000|2026|left|172|||71,56,76,73,80,60,63,73|74|0|-1.9|-2
Thiago Almada|2001-04-26|25|ARG|LW|212|15000|2029|right|171||43,4,2|88,72,73,85,43,46,58,77|80|0|-2.1|-3
Juan Cruz Meza|2008-03-14|18|ARG|AM|212|1800|2027|right|183|||68,68,66,68,33,54,54,60|77|0|-10.5|0
Lautaro Pereyra|2008-03-28|18|ARG|CM|212|1125|2027||0|||59,59,67,69,60,53,54,68|74|1|-9.7|0
Tomás Galván|2000-04-11|26|ARG|AM|212|4000|2027|right|172|||76,71,73,80,39,45,55,68|73|0|-1.4|-1
Lucas Martínez Quarta|1996-05-10|30|ARG|CB|212|4500|2027|right|183|||68,40,69,63,82,72,73,66|76|0|-0.7|-1
Gonzalo Montiel|1997-01-01|29|ARG|RB|212|4500|2027|right|175||1,0,0|82,54,71,76,72,64,65,76|74|0|-0.4|0
Nicolás Otamendi|1988-02-12|38|ARG|CB|212|1000|2026|right|182||50,3,4|56,46,72,68,82,71,77,56|75|0|-1.4|-1
Facundo González|2006-04-03|20|ARG|CB|212|2025|2027|left|180|||67,42,66,55,74,66,67,66|76|1|-9.7|-1
Agustín Ruberto|2006-01-14|20|ARG|ST|212|1700|2026|right|183|||73,70,64,64,30,68,64,63|77|0|-9.5|-2
Ezequiel Centurión|1997-05-20|29|ARG|GK|212|1500|2028|right|184|||75,74,69,65,63,71,69,54|71|0|0.9|1
Santiago Beltrán|2004-10-04|22|ARG|GK|212|9000|2026|left|191|||80,81,80,76,77,73,78,57|85|0|-7.1|-7
Lucas Silva|2007-02-26|19|ARG|DM|212|300|2029|right|179|||57,44,62,56,62,48,55,63|67|0|-6.8|2
Tobías Andrada|2007-02-02|19|ARG|CM|212|9000|2028|right|179|||76,69,79,76,70,64,70,77|85|0|-9.4|-5
Amin Ramazanov|2003-01-20|23|AZE|GK|213|225|2027||0|||66,62,61,52,64,62,60,45|64|1|-3.6|1
Steve Solvet|1996-03-20|30|GLP|CB|213|225|2027||0|||51,32,56,52,63,68,66,60|62|1|2|2
Aden McCarthy|2003-12-04|23|RSA|CB|213|225|2027||0|||51,27,56,46,64,60,66,52|62|1|-3.8|3
Rahman Dashdamirov|1999-10-20|27|AZE|CB|213|500|2026|left|187||5,0,0|62,36,56,52,68,61,68,63|64|0|0.9|1
Abdulakh Khaybulayev|2001-08-19|25|AZE|CM|213|400|2026|both|178||6,0,0|55,53,69,67,55,47,61,65|63|0|1.8|2
Umarali Rakhmonaliev|2003-08-18|23|UZB|DM|213|600|2027||170|||60,52,65,64,70,49,57,67|70|0|-3.7|-3
Christian Nwachukwu|2005-12-27|20|NGR|ST|213|225|2027||0|||67,57,55,59,18,60,56,54|68|1|-6|0
Khayal Aliyev|2004-02-18|22|AZE|LW|213|600|2026|both|178||5,0,0|69,65,62,65,29,44,52,60|69|0|-6|-1
Aleksey Isayev|1995-11-09|31|AZE|CM|213|800|2026|right|177|||65,60,75,69,65,58,67,68|69|0|0.7|0
Kaheem Parris|2000-01-06|26|JAM|RW|213|650|2027|left|184|||68,61,62,68,34,53,59,61|65|0|1.1|1
Ivan Lepinjica|1999-07-09|27|CRO|CM|213|225|2027||0|||61,50,63,62,55,51,58,66|60|1|2.3|2
Rauf Rustamli|2003-11-01|23|AZE|CM|213|200|2029|right|178|||56,58,65,59,51,49,59,63|63|0|-3.3|2
Tellur Mutallimov|1995-04-08|31|AZE|CB|213|225|2027||0|||54,35,57,51,66,65,63,59|63|1|2.4|2
Carlos Eduardo|2002-08-10|24|BRA|ST|213|500|2027|left|192||15,2,0|61,63,56,62,25,73,70,62|66|0|-0.6|2
Joy-Lance Mickels|1994-03-29|32|RWA|ST|213|225|2028||0|||56,67,55,67,25,63,70,56|64|1|1.6|1
Veljko Simić|1995-02-17|31|SRB|LW|213|750|2028|right|178|||70,64,68,72,31,43,57,67|68|0|1|1
Zinédine Ould Khaled|2000-01-14|26|FRA|DM|213|400|2026|right|195|||47,48,63,54,61,71,77,67|63|0|1.7|1
Younes Lachaab|2005-01-06|21|FRA|LW|213|50|2026|right|176|||56,50,50,55,23,35,42,55|61|0|-1.4|2
Tymoteusz Puchacz|1999-01-23|27|POL|LB|213|1500|2026|left|183|||78,47,65,66,67,64,63,73|69|0|-0.1|0
Erivaldo Almeida|2000-01-15|26|BRA|CB|213|500|2027|left|189|||59,37,60,52,66,66,66,63|64|0|0.9|1
Xander Severina|2001-04-12|25|CUW|RW|213|600|2027|left|185||8,0,0|70,61,60,67,31,50,53,61|65|0|1.4|1
Du Queiroz|2000-01-07|26|BRA|CM|213|1500|2027|right|171||29,2,4|65,59,74,71,61,51,61,76|69|0|0.9|1
Akim Zedadka|1995-05-30|31|ALG|RB|213|800|2026|right|174|||71,47,72,71,67,57,66,69|69|0|0.8|0
Rodrigo Fernandes|2001-03-23|25|POR|DM|213|450|2027|left|184|||50,48,66,59,64,64,68,64|63|0|1.5|2
Stas Pokatilov|1992-12-08|34|KAZ|GK|213|500|2028|right|190||6,0,0|70,77,73,69,70,67,70,50|72|0|-1.2|-1
Orphé Mbina|2000-11-02|26|GAB|ST|213|225|2026||0|||61,61,49,62,22,63,59,54|60|1|2.2|2
Diógenes|2001-01-06|25|BRA|GK|214|200|2027|right|190|||63,60,63,61,60,61,61,38|62|0|2.1|2
Vinicius Lira|2007-10-12|19|BRA|LB|214|4000|2026|left|187|||70,50,68,67,76,70,68,75|81|0|-9.9|-4
Lucas Veríssimo|1995-07-02|31|BRA|CB|214|4500|2027|right|188|||61,48,70,62,80,78,83,71|77|0|-0.8|-1
João Schmidt|1993-05-19|33|BRA|DM|214|700|2026|left|183|||50,55,74,68,72,73,75,68|70|0|0.6|1
Arthur|1996-08-12|30|BRA|CM|214|4000|2028|right|172|||68,69,79,82,70,52,61,78|75|0|-0.5|-1
Everton Cebolinha|1996-03-22|30|BRA|LW|214|7000|2028|right|174|||79,74,76,82,41,45,59,75|77|0|-1|-1
Gabriel Bontempo|2005-01-16|21|BRA|CM|214|9000|2029|right|181|||72,73,81,76,70,67,68,83|81|0|-7.9|-2
Gabriel Barbosa|1996-08-30|30|BRA|ST|214|3000|2027|left|178|||77,76,66,74,29,69,69,65|74|0|-0.2|-1
Neymar|1992-02-05|34|BRA|AM|214|8000|2026|right|175||1,0,0|68,76,95,85,49,65,69,74|83|0|-5.9|-6
Philippe Coutinho|1992-06-12|34|BRA|AM|214|7500|2029|right|172|||76,80,87,87,52,58,67,74|82|0|-10.4|-10
Luan Peres|1994-07-19|32|BRA|CB|214|700|2026|left|190|||54,38,61,56,73,72,74,60|69|0|0.7|1
Willian Arão|1992-03-12|34|BRA|DM|214|800|2028|right|181|||53,61,75,71,73,70,77,72|72|0|-1.1|-1
Thaciano|1995-05-12|31|BRA|AM|214|1000|2027|right|182|||67,69,71,74,40,54,60,62|70|0|1.1|1
Gustavo Caballero|2001-09-21|25|PAR|LW|214|1350|2027|right|189|||72,66,65,70,35,58,69,65|68|1|0|0
Igor Vinícius|1997-04-01|29|BRA|RB|214|2000|2027|right|174|||76,52,71,73,67,55,62,75|70|0|0.6|1
Pepê Fermino|2007-02-12|19|BRA|AM|214|750|2029|right|0|||64,57,66,67,33,47,53,63|71|1|-8.7|2
Moisés|1996-09-02|30|BRA|LW|214|2000|2027|right|177|||77,66,70,74,37,48,57,73|72|0|0.5|0
Álvaro Barreal|2000-08-17|26|ARG|LW|214|7000|2027|left|172|||85,74,69,77,42,47,58,77|76|0|-2.2|-2
Rodinei|1992-01-29|34|BRA|RB|214|800|2026|right|175||30,1,6|72,56,79,74,71,60,66,71|72|0|-0.1|0
Gabriel Menino|2000-09-29|26|BRA|CM|214|7000|2026|right|176|||72,69,80,80,70,61,76,76|76|0|-2|-2
João Ananias|2007-02-12|19|BRA|CB|214|500|2029|left|188|||55,27,53,47,66,65,61,57|70|0|-8.3|1
Davizinho|2008-07-27|18|BRA|CB|214|750|2028||0|||56,30,61,52,65,65,59,58|71|1|-8.8|4
Christian Oliva|1996-06-01|30|URU|DM|214|1400|2027|right|178|||58,60,68,75,72,67,71,72|70|0|1|1
Miguel Terceros|2004-04-25|22|BOL|AM|214|5000|2028|left|177|||82,70,74,78,42,54,65,72|79|0|-6.7|-3
Gonzalo Escobar|1997-03-16|29|ARG|LB|214|800|2029|left|171|||71,47,64,67,65,47,55,74|66|0|1.8|2
Benjamín Rollheiser|2000-03-24|26|ARG|RW|214|9000|2027|left|172|||86,72,74,78,45,48,60,74|77|0|-2.2|-2
Rony|1995-05-11|31|BRA|ST|214|4500|2028|right|167|||83,78,65,84,33,64,68,70|76|0|-0.5|0
João Paulo|1995-06-29|31|BRA|GK|214|2000|2026|right|188|||81,71,77,64,72,68,71,58|75|0|0.3|0
Rafael Gonzaga|2008-02-07|18|BRA|CB|214|750|2029||0|||52,29,58,54,66,64,62,58|74|1|-8.9|0
João Alencar|2007-06-25|19|BRA|CB|214|750|2029|right|187|||60,33,54,54,67,67,63,60|73|1|-9.4|0
Lima|1996-06-11|30|BRA|AM|214|2000|2027|right|181|189|2,0,0|74,70,72,74,40,55,63,71|72|0|0.4|0
Gustavo Henrique|2005-04-07|21|BRA|CM|214|1350|2029||0|||62,66,70,69,62,52,64,76|75|1|-8|-2
Nadson|2009-01-24|17|BRA|ST|214|750|2026||0|||67,63,51,58,22,57,51,60|70|1|-7.7|3
Rodrigo Falcão|2005-03-23|21|BRA|GK|214|1350|2028|right|191|||72,66,73,58,73,71,63,48|76|1|-8.4|-4
Gabriel Brazão|2000-10-05|26|BRA|GK|214|12000|2027|right|192|||80,83,79,73,84,78,76,60|80|0|-2.7|-3
João Pedro|2008-03-18|18|BRA|GK|214|750|2028||0|||65,62,66,63,65,63,62,43|73|1|-10|1
Samuel Pierri|2008-01-30|18|BRA|CM|214|750|2026||0|||62,56,62,71,57,55,55,64|73|1|-8.4|2
Lassina Traoré|2001-01-12|25|BFA|ST|215|7000|2030|right|183||19,8,6|75,81,75,69,32,68,79,70|76|0|-1.5|-2
Marlon Santos|1995-09-07|31|BRA|CB|215|2500|2027|right|182||14,0,2|63,43,71,66,80,71,72,69|74|0|0.2|0
Valeriy Bondar|1999-02-27|27|UKR|CB|215|8000|2026|right|185||37,4,1|69,43,67,72,83,76,77,75|78|0|-2.3|-3
Marlon Gomes|2003-12-14|23|BRA|CM|215|12000|2027|right|184||27,1,2|73,70,84,77,73,69,80,83|83|0|-4.9|-6
Eguinaldo|2004-08-09|22|BRA|LW|215|5000|2027|right|175||19,8,2|81,78,67,74,40,52,57,69|81|0|-6.2|-5
Dmytro Kryskiv|2000-10-06|26|UKR|CM|215|4000|2029|right|180||14,1,0|74,66,72,81,66,61,74,81|73|0|-0.9|-1
Kauã Elias|2006-03-28|20|BRA|ST|215|15000|2028|right|181||26,9,4|77,83,70,80,35,71,72,72|86|0|-7.8|-3
Pedrinho|1998-04-13|28|BRA|RW|215|10000|2028|left|172||30,7,9|81,73,77,81,42,46,61,75|77|0|-1.5|-1
Newerton|2005-06-03|21|BRA|LW|215|7000|2027|right|165||32,6,2|84,69,73,78,41,42,53,76|80|0|-7.2|0
Pedro Henrique|2002-07-11|24|BRA|LB|215|8000|2029|left|177||31,0,5|78,59,71,79,76,70,75,83|77|0|-2.7|-1
Isaque|2007-02-24|19|BRA|AM|215|11000|2029|right|172||26,5,6|77,73,78,79,41,51,55,75|85|0|-8.4|-3
Irakli Azarovi|2002-02-21|24|GEO|LB|215|2500|2027|left|179||16,0,2|76,52,69,70,71,65,67,74|74|0|-2.2|-1
Vinicius Tobias|2004-02-23|22|BRA|RB|215|6000|2028|right|177||28,2,2|80,56,73,79,73,64,69,79|81|0|-5.9|-5
Alaa Ghram|2001-07-24|25|TUN|CB|215|1500|2028|right|190||11,1,0|58,39,63,57,71,71,75,64|69|0|0.1|0
Oleksandr Karavayev|1992-06-02|34|UKR|RB|215|1000|2027|right|175||28,4,5|74,64,82,71,74,63,62,67|73|0|-0.2|0
Mykola Matviyenko|1996-05-02|30|UKR|CB|215|12000|2026|left|182||35,0,1|74,47,72,72,84,80,82,79|80|0|-1.3|-1
Kiril Fesyun|2002-08-07|24|UKR|GK|215|1500|2028|right|191||4,0,0|76,69,72,61,70,67,66,48|75|0|-2.5|-5
Viktor Tsukanov|2006-02-04|20|UKR|CM|215|500|2027|right|170||3,0,0|62,57,65,69,56,45,50,68|70|0|-7.9|0
Gabriel Carvalho|2007-08-17|19|BRA|RW|215|12000|2027|right|170|168||84,72,71,79,42,45,52,74|84|0|-9|-3
Oleh Ocheretko|2003-05-25|23|UKR|AM|215|7000|2029|left|181||36,3,3|73,73,78,79,47,60,64,73|79|0|-4|-3
Alan Matturro|2004-10-11|22|URU|CB|215|4000|2027|left|189||21,1,1|65,44,64,63,78,73,77,68|78|0|-6.5|-1
Yehor Nazaryna|1997-07-10|29|UKR|CM|215|2500|2026|right|183||24,1,0|66,61,77,75,61,61,70,74|71|0|1.2|1
Alisson|2005-09-21|21|BRA|RW|215|9000|2028|left|183||20,4,10|77,73,80,78,39,61,60,78|81|0|-7.2|-2
Dmytro Riznyk|1999-01-30|27|UKR|GK|215|8000|2026|right|191||33,0,1|78,82,80,70,81,78,74,54|79|0|-2|-2
Lucas Ferreira|2006-04-28|20|BRA|RW|215|7000|2029|left|187||20,2,2|79,72,72,76,41,58,65,74|82|0|-8.2|-3
Denys Tvardovskyi|2003-06-13|23|UKR|GK|215|400|2027|right|206||2,0,0|62,68,66,56,71,62,65,42|67|0|-3.7|1
Luca Meirelles|2007-03-15|19|BRA|ST|215|10000|2029|right|185||22,8,2|76,78,66,77,31,74,69,75|84|0|-8.7|-3
Prosper Obah|2003-11-24|23|NGA|RW|215|4000|2029|both|180||28,11,4|76,73,70,76,36,53,63,68|76|0|-4.2|0
Ryan Roberto|2008-03-05|18|BRA|ST|215|1750|2027||0|||69,67,53,69,21,66,62,60|76|1|-10.5|-1
Gleiker Mendoza|2001-12-08|25|VEN|LW|215|3000|2030|right|184||28,11,12|77,69,73,72,36,54,64,68|72|0|-0.2|0
Bruninho|2008-08-16|18|BRA|RW|215|7000|2029|left|175|||79,69,74,72,38,44,50,70|81|0|-9.7|2
Ondřej Kolář|1994-10-17|32|CZE|GK|216|50|2026|right|193|||60,58,62,50,59,54,56,40|59|0|4.2|4
Štěpán Chaloupek|2003-03-08|23|CZE|CB|216|10000|2029|right|188||9,1,1|73,46,67,63,79,82,84,75|82|0|-5.5|-5
Tomáš Holeš|1993-03-31|33|CZE|CB|216|1000|2027|right|180||6,0,1|59,41,64,60,78,72,74,60|72|0|-0|0
David Zima|2000-11-08|26|CZE|CB|216|7000|2027|right|190||9,0,0|65,43,68,63,78,82,82,67|76|0|-2.2|-2
Igoh Ogbu|2000-02-08|26|NGA|CB|216|7000|2026|right|187||5,0,0|67,39,64,64,80,76,82,70|76|0|-2.1|-2
Ange N'Guessan|2003-09-01|23|FRA|CB|216|4500|2030|right|187|||63,41,65,62,77,74,82,70|77|0|-5.2|-1
Oskar Kubiak|2006-09-25|20|POL|LW|216|1500|2029|left|173|||75,63,66,69,35,41,47,64|76|0|-9.4|-3
Danijel Šturm|1999-01-04|27|SVN|LW|216|2500|2029|right|182||8,1,2|74,69,65,75,37,55,63,68|71|0|-0.3|0
Mojmír Chytil|1999-04-29|27|CZE|ST|216|4000|2028|right|187||7,0,0|73,74,71,71,28,74,79,69|73|0|-1.2|-1
Samuel Isife|2004-07-13|22|NGA|RB|216|3500|2028||174|||80,55,73,70,71,61,63,79|78|0|-6.8|-2
Mubarak Suleiman|2007-04-13|19|NGA|CM|216|1800|2028|right|175|||64,58,72,69,61,57,60,73|76|0|-10.2|-1
David Moses|2004-01-20|22|NGA|CM|216|10000|2028||171||5,0,0|79,72,82,80,71,56,65,83|82|0|-6.9|-4
Lukáš Provod|1996-10-23|30|CZE|LW|216|8000|2030|left|191||11,0,2|81,72,79,81,44,69,76,73|78|0|-1.3|-1
Adonija Ouanda|2005-04-30|21|CAN|RW|216|600|2029|right|180|||71,62,58,66,29,44,54,63|70|0|-8.3|1
Emmanuel Ayaosi|2004-10-28|22|NGA|LW|216|2000|2029|right|0|||76,70,65,70,37,50,61,70|73|0|-6.4|-1
Toumani Diakité|2006-01-19|20|CIV|CM|216|3000|2030|right|180||2,0,0|67,62,78,72,63,62,63,74|76|0|-9.2|2
Michal Sadílek|1999-05-31|27|CZE|CM|216|8000|2027|left|169||11,1,0|78,71,80,74,72,52,69,84|76|0|-1.6|-1
Ivan Schranz|1993-09-13|33|SVK|RW|216|600|2026|right|185||3,0,0|69,66,70,74,31,55,64,64|70|0|1|1
Tomáš Vlček|2001-02-28|25|CZE|CB|216|4000|2026|right|182||5,0,0|65,42,71,61,80,70,70,70|74|0|-1.7|-2
Nazar Domchak|2007-04-06|19|UKR|GK|216|4000|2030|right|190||29,0,0|76,70,75,67,73,75,72,55|84|0|-9.5|-7
Wiktor Nowak|2004-09-20|22|POL|AM|216|1500|2029|right|187|||65,71,69,71,41,57,63,63|75|0|-6.3|-4
Pavel Kačor|2006-09-12|20|CZE|RW|216|2000|2029|right|181|||76,67,66,69,34,51,54,68|78|0|-9.5|-1
Jakub Markovič|2001-07-13|25|CZE|GK|216|3500|2028||190||2,0,0|78,72,78,65,74,68,67,54|75|0|-1.2|-2
David Jurásek|2000-08-07|26|CZE|LB|216|5000|2028|left|183||16,0,0|80,54,69,76,73,72,70,78|74|0|-1|-1
Mikuláš Konečný|2006-06-02|20|CZE|CB|216|2500|2027||189|||65,39,61,55,73,72,75,63|77|0|-9.6|0
Eliáš Piták|2006-03-28|20|CZE|RB|216|1575|2026|right|176|||75,47,68,69,67,54,57,69|74|1|-9.5|2
Aleksandar Popović|1999-09-27|27|SRB|GK|217|540|2028||0|||69,66,64,60,69,68,65,44|66|1|0.8|1
Samuel Kozlovský|1999-11-19|27|SVK|LB|217|600|2028|left|182|||66,43,65,61,64,59,71,71|65|0|0.9|1
Peter Pokorný|2001-08-08|25|SVK|DM|217|540|2028|right|183|||55,47,62,58,66,62,70,71|64|1|1.3|1
Rahim Ibrahim|2001-06-10|25|GHA|CM|217|540|2027||0|||63,56,70,66,56,55,59,67|64|1|1.1|1
Kevin Wimmer|1992-11-15|34|AUT|CB|217|500|2026|left|187|||56,40,67,57,71,75,75,62|70|0|-1|-1
Artur Gajdoš|2004-01-20|22|SVK|CM|217|540|2027||0|||62,56,68,70,55,56,61,67|70|1|-6.2|-1
Mykola Kukharevych|2001-07-01|25|UKR|ST|217|1500|2028|right|193|||66,69,60,66,28,76,77,66|69|0|-0|0
Nino Marcelli|2005-05-29|21|SVK|ST|217|540|2026||0|||66,63,57,63,23,68,66,60|72|1|-8|-3
Tigran Barseghyan|1993-09-22|33|ARM|RW|217|1000|2026|left|179||6,1,2|74,68,73,75,38,50,59,68|72|0|-0.1|0
Kenan Bajrić|1994-12-20|32|SVN|CB|217|540|2027|right|190||6,0,0|59,34,62,53,70,69,74,65|68|1|0.8|1
Roman Čerepkai|2002-04-06|24|SVK|ST|217|540|2026|right|190|||63,66,58,61,22,69,65,61|68|1|-1.4|-1
Alasana Yirajang|2004-11-12|22|GAM|ST|217|540|2026||0|||62,64,59,67,24,66,71,60|68|1|-6.5|1
Svetozar Marković|2000-03-23|26|SRB|CB|217|3500|2029|right|186||7,1,0|59,37,66,57,79,71,76,67|73|0|-1.4|-1
Jurij Medveděv|1996-06-18|30|CZE|RB|217|400|2026|right|180|||65,48,60,65,65,63,61,70|64|0|1.9|2
Manasse Kianga|2002-03-18|24|RSA|ST|217|540|2029||0|||66,65,56,62,29,66,67,60|65|1|-1.3|2
Alen Mustafić|1999-07-05|27|BIH|AM|217|300|2026|right|185|||60,60,64,64,40,48,52,57|62|0|1.8|1
Suleiman Camara|2001-12-07|25|GAM|ST|217|540|2029||0|||64,64,57,67,26,62,66,63|64|1|1.5|1
César Blackman|1998-04-02|28|PAN|RB|217|2500|2027|right|174||8,0,0|76,50,70,70,73,58,60,74|71|0|-0.6|0
Matúš Macík|1993-05-19|33|SVK|GK|217|300|2028||0|||66,70,73,61,68,69,68,48|69|1|0.9|0
Sahmkou Camara|2003-06-10|23|GUI|CB|217|1200|2027|right|193|216||56,35,61,54,71,71,72,61|71|0|-4.4|1
Sandro Cruz|2001-05-12|25|ANG|LB|217|1200|2028|left|182|||72,45,67,69,67,61,63,69|68|0|0.3|0
Cristian Martínez|1997-02-06|29|PAN|DM|217|800|2026|right|170||3,0,0|63,51,66,68,69,56,56,72|66|0|2.1|2
Dominik Takáč|1999-01-12|27|SVK|GK|217|2800|2026|left|195||6,0,0|73,71,77,66,76,75,70,53|74|0|-0.8|-1
Danylo Ihnatenko|1997-03-13|29|UKR|CM|217|1500|2028|right|190|||66,63,73,66,61,73,78,73|69|0|1|1
Daiki Matsuoka|2001-06-01|25|JPN|CM|217|540|2026||0|||58,61,68,65,58,54,62,68|64|1|1.3|1
Andraž Šporar|1994-02-27|32|SLO|ST|217|1500|2027|right|186||2,0,0|69,76,64,70,30,74,73,66|72|0|-0.4|0
Martin Suchomel|2002-09-11|24|CZE|LW|218|900|2029||183||3,0,0|69,60,64,72,34,48,55,68|68|0|-1.7|0
Pavel Kadeřábek|1992-04-25|34|CZE|RW|218|1000|2026|right|182||4,0,1|67,73,75,79,44,53,63,68|73|0|-1.3|-1
Jakub Martinec|1998-03-13|28|CZE|CB|218|850|2028||185|||60,32,60,56,70,69,66,65|67|0|0.1|0
Santiago Eneme|2000-09-29|26|EQG|AM|218|2300|2028|right|183||8,0,0|69,66,77,71,39,56,60,68|71|0|-0.3|-1
Tobias Guddal|2002-07-25|24|NOR|CB|218|3500|2027|right|201|||58,44,65,58,74,80,82,65|76|0|-3.4|-1
Josimar Alcócer|2004-07-07|22|CRC|LW|218|3000|2029|right|185||35,3,4|79,68,71,71,35,54,63,76|76|0|-5.6|-3
Magnus Kofod Andersen|1999-05-10|27|DEN|CM|218|1300|2027|right|170||4,0,0|70,63,71,73,62,50,59,70|68|0|0.3|0
Adam Karabec|2003-07-02|23|CZE|AM|218|7000|2027|left|187||30,3,3|77,72,77,78,45,69,70,76|77|0|-4.3|0
Matěj Ryneš|2001-05-30|25|CZE|LW|218|4000|2026|left|186||6,1,2|76,69,74,74,43,56,65,79|73|0|-0.9|-1
Jonatan Braut Brunes|2000-08-07|26|NOR|ST|218|8000|2027|left|188||4,2,0|80,75,69,73,32,80,85,78|77|0|-2.1|-3
Viktor Vitályos|2007-07-18|19|HUN|CB|218|750|2028||0|||59,35,56,45,70,65,58,58|73|1|-9.4|1
Emmanuel Uchenna|2003-12-04|23|NGA|CB|218|4500|2028||187||6,0,0|66,46,70,61,77,75,76,70|78|0|-5.1|-3
John Mercado|2002-06-03|24|ECU|LW|218|4000|2028|left|186||2,0,0|81,69,74,71,39,61,66,75|77|0|-3.1|-3
Andy Irving|2000-05-13|26|SCO|CM|218|4500|2028|left|190||7,0,0|63,68,78,75,68,72,84,75|74|0|-1.2|-1
Adam Ševínský|2004-06-19|22|CZE|CB|218|4500|2028||187||3,0,0|66,42,66,67,77,78,75,67|77|0|-7.1|-2
Sivert Mannsverk|2002-05-08|24|NOR|DM|218|3500|2027|right|185||1,0,0|65,55,77,70,72,73,78,71|74|0|-2.9|-1
Joao Grimaldo|2003-02-20|23|PER|LW|218|850|2028|right|175||6,0,4|75,60,61,69,35,40,48,66|68|0|-3.8|0
Loïc Mbe Soh|2001-06-13|25|FRA|CB|218|2000|2028|right|187||14,2,0|61,42,59,54,75,71,75,68|71|0|-0.5|-1
Ki-Jana Hoever|2002-01-18|24|NED|RB|218|3500|2026|right|183||9,0,0|71,51,68,74,76,68,68,78|74|0|-2.6|0
Patrik Vydra|2003-06-20|23|CZE|DM|218|7000|2029||190||4,1,0|57,64,75,67,79,83,83,77|81|0|-5.1|-5
Ebrima Singhateh|2003-09-10|23|GAM|ST|218|700|2029|right|186|||64,70,52,64,24,61,64,63|70|0|-3.7|-1
Roman Macek|1997-04-18|29|CZE|CM|218|500|2027|right|188|||51,57,69,63,58,58,67,69|64|0|2.6|2
Matyáš Vojta|2004-02-26|22|CZE|ST|218|3000|2026||193|||73,74,63,64,30,72,84,72|78|0|-6.7|-4
Jaroslav Zelený|1992-08-20|34|CZE|CB|218|600|2026|left|190||5,0,0|54,39,69,58,73,75,77,63|71|0|-1.1|-1
Matěj Jurásek|2003-08-30|23|CZE|RW|218|1350|2029|left|181|30||72,68,66,69,40,51,58,69|71|1|-4.3|1
Hugo Sochůrek|2008-06-07|18|CZE|CM|218|3500|2027|right|183|||67,66,73,69,63,56,64,74|79|0|-10.4|-1
Jakub Surovčík|2002-06-28|24|SVK|GK|218|1800|2026|left|198|||71,76,71,61,78,67,68,57|73|0|-2.7|-3
Krisztián Hegyi|2002-09-24|24|HUN|GK|218|250|2027|right|196|||64,63,60,60,67,59,50,41|64|0|-0.6|1
Ondřej Penxa|2007-03-23|19|CZE|LW|218|500|2028|right|187|||69,55,58,64,31,47,56,59|69|0|-8|3
Rui Silva|1994-02-07|32|POR|GK|219|7000|2027|left|191||45,0,0|82,81,85,78,82,79,78,65|82|0|-1.2|-1
Silas Andersen|2004-06-13|22|DEN|DM|219|2000|2028|right|190||7,1,0|59,59,68,64,71,76,82,71|76|0|-6.2|-3
Sergi Altimira|2001-08-25|25|ESP|CM|219|20000|2030|right|188||40,2,3|78,70,83,83,72,84,88,86|80|0|-2|-2
Zeno Debast|2003-10-24|23|BEL|CB|219|28000|2028|right|191||22,0,2|75,45,77,63,85,83,89,76|87|0|-5.1|-4
Fotis Ioannidis|2000-01-10|26|GRE|ST|219|16000|2029|both|187||25,4,2|81,82,69,76,31,77,85,80|80|0|-2.3|-3
João Simões|2007-01-06|19|POR|CM|219|15000|2029|left|178||29,0,2|79,67,82,79,70,64,71,81|85|0|-8|-3
Rafael Nel|2005-04-03|21|POR|ST|219|4000|2028|right|182||10,3,1|81,71,62,74,26,70,73,69|77|0|-7.4|0
Geny Catamo|2001-01-26|25|MOZ|RW|219|25000|2027|left|172||45,9,6|91,82,79,81,49,54,64,74|82|0|-2.5|-2
Nuno Santos|1995-02-13|31|POR|LB|219|3000|2026|left|177||6,0,1|75,57,77,79,73,64,66,79|75|0|0.5|0
Georgios Vagiannidis|2001-09-12|25|GRE|RB|219|8000|2029|right|182||29,0,7|80,59,78,74,77,72,72,77|77|0|-1.4|-2
Rodrigo Zalazar|1999-08-12|27|URU|AM|219|30000|2030|right|175||45,23,8|89,85,86,80,54,59,70,86|83|0|-2.8|-2
Moncef Zekri|2008-09-20|18|MAR|LB|219|4000|2027|left|172||16,0,0|78,50,65,75,67,53,57,74|78|0|-9.6|2
Nestory Irankunda|2006-02-09|20|AUS|RW|219|8000|2029|right|175||5,1,0|79,71,75,79,39,49,55,72|83|0|-8.7|-4
Maximiliano Araújo|2000-02-15|26|URU|LB|219|35000|2028|left|176||45,9,6|90,64,85,81,83,75,75,87|84|0|-2.9|-3
Pedro Lima|2003-03-27|23|BRA|CM|219|3000|2030|left|184||26,4,2|67,63,75,73,64,65,71,82|74|0|-3.8|0
Iván Fresneda|2004-09-28|22|ESP|RB|219|15000|2027|right|183||35,1,1|84,61,77,77,78,71,75,87|83|0|-6|-2
Gonçalo Inácio|2001-08-25|25|POR|CB|219|40000|2029|left|185||41,3,3|73,50,78,66,90,82,90,78|85|0|-2.9|-3
Jesse Derry|2007-06-30|19|ENG|LW|219|3000|2031||0|5|3,0,0|76,69,62,72,36,49,54,69|77|1|-10|-1
Kaique Pereira|2003-04-16|23|BRA|GK|219|2000|2029|right|193||28,0,0|74,75,72,67,68,72,65,50|77|0|-4|-6
Luis Guilherme|2006-02-09|20|BRA|RW|219|12000|2029|left|175||20,1,0|84,70,71,82,45,52,56,75|84|0|-7.8|-3
Diego Callai|2004-07-18|22|BRA|GK|219|1200|2029|right|192|||74,66,69,65,71,70,64,53|73|0|-6.5|-2
Rodrigo Dias|2005-07-12|21|POR|RB|219|5400|2027|left|179|||76,54,72,74,77,63,64,79|79|1|-8.1|-1
Ibrahima Ba|2005-05-26|21|SEN|CB|219|12000|2029|right|190||21,1,1|70,43,65,67,80,82,85,73|85|0|-7.5|-5
Flávio Gonçalves|2007-05-30|19|POR|AM|219|3000|2029|right|175||5,0,1|78,62,70,77,38,47,52,64|80|1|-9.8|-3
Eduardo Quaresma|2002-03-02|24|POR|CB|219|17000|2027|right|185||25,2,2|72,41,77,70,85,78,81,74|83|0|-4.4|-4
Eduardo Felicíssimo|2007-01-08|19|POR|DM|219|3000|2029|right|186||1,0,0|66,54,71,67,68,72,73,75|79|1|-9.9|0
Issa Doumbia|2003-10-16|23|ITA|CM|219|5400|2028|right|187|||68,72,79,75,66,74,79,76|79|1|-4.9|-3
Luis Suárez|1997-12-02|29|COL|ST|219|30000|2029|right|179||49,34,9|77,93,72,82,36,72,76,77|83|0|-1.5|-1
Francisco Silva|2005-11-20|21|POR|GK|219|300|2028|right|190|||66,65,60,58,64,62,60,44|69|0|-7.7|-1
Adam Stejskal|2002-03-28|24|CZE|GK|220|700|2029|right|189|||68,68,72,62,60,67,66,47|71|0|-1.9|-2
Joshua Quarshie|2004-07-26|22|GER|CB|220|800|2026|both|196|23||53,37,61,52,66,76,71,61|71|0|-6.5|-1
Jon Gorenc Stanković|1996-01-14|30|SLO|DM|220|2500|2026|right|190||10,0,1|59,60,72,62,74,81,80,75|72|0|0.4|1
Albert Vallçi|1995-07-02|31|AUT|CB|220|800|2026|right|191|||56,38,60,53,72,73,71,63|69|0|1.3|1
Filip Rózga|2006-08-07|20|POL|AM|220|2800|2028|left|176||7,0,1|70,66,72,76,40,44,54,69|78|0|-8.9|-2
Leon Grgić|2006-01-22|20|CRO|ST|220|2500|2026|both|189||6,0,1|68,69,70,69,25,76,72,68|77|0|-9|-1
Otar Kiteishvili|1996-03-26|30|GEO|AM|220|5500|2026|both|173||9,3,0|79,70,80,81,42,56,60,73|77|0|-1.2|-2
Axel Kayombo|2006-02-25|20|DRC|ST|220|1500|2028|right|186||6,0,0|69,72,57,65,26,64,64,67|74|0|-9.4|-1
Oumar Diakité|2003-12-20|23|CIV|ST|220|5000|2027|right|182|149|29,7,2|78,80,62,71,37,68,65,68|79|0|-4.2|-5
Gizo Mamageishvili|2003-01-15|23|GEO|AM|220|1200|2028|right|180||2,0,0|72,63,70,71,38,53,54,63|71|0|-4.1|0
Szymon Włodarczyk|2003-01-05|23|POL|ST|220|750|2026|right|192||23,3,1|62,65,60,69,21,68,75,58|69|0|-3.3|-1
Emran Soglo|2005-07-11|21|ENG|LB|220|700|2027|left|178||18,0,3|64,45,63,66,67,56,56,71|73|0|-7.6|-1
Simon Seidl|2002-09-04|24|AUT|CM|220|1000|2027|right|182|||62,62,69,72,59,58,68,71|70|0|-1.7|-1
Seedy Jatta|2003-03-18|23|NOR|ST|220|1000|2026|right|182||10,1,0|74,67,57,69,26,64,62,66|68|0|-3.8|1
Petar Petrović|2005-07-13|21|SRB|CB|220|1700|2026|both|191|||58,38,60,57,73,71,75,64|74|0|-8.7|-1
Ammar Helać|1998-06-13|28|AUT|GK|220|200|2028|right|190|||64,59,64,61,57,62,58,41|62|0|2.1|2
Arjan Malić|2005-08-28|21|BIH|RB|220|1800|2029|right|186||8,0,0|68,48,67,66,71,67,71,76|77|0|-7.8|-4
Belmin Beganović|2004-09-09|22|AUT|ST|220|1000|2027|left|183||6,0,0|70,70,59,67,27,64,60,58|72|0|-6.2|-1
Luis Balbo|2006-03-28|20|VEN|LB|220|3000|2027|left|177||7,0,0|77,51,67,72,69,61,69,74|79|0|-8.9|-2
Jürgen Heil|1997-04-04|29|AUT|RW|220|800|2027||176|||72,63,64,68,31,39,49,63|66|0|1.6|2
Paul Koller|2002-02-22|24|AUT|CB|220|1500|2026|left|186|||59,37,59,60,73,69,73,65|70|0|-2.5|1
Niklas Geyrhofer|2000-02-11|26|AUT|CB|220|700|2027|right|188||4,0,0|58,33,58,54,68,66,72,61|66|0|0.6|0
Luca Weinhandl|2009-01-11|17|AUT|CM|220|5000|2027|right|190||2,0,0|61,60,76,68,63,68,62,77|80|0|-10.4|2
Elias Lorenz|2006-03-27|20|AUT|GK|220|175|2026|right|194|||61,59,61,55,64,53,59,40|68|0|-6.6|-1
Jacob Hödl|2007-01-31|19|AUT|RW|220|5000|2028|left|175||9,0,0|82,70,64,73,35,50,50,70|80|0|-9.4|0
Nelson Weiper|2005-03-17|21|GER|ST|220|7000|2028|right|192|108|26,1,0|73,75,65,75,33,85,80,71|81|0|-7.2|-2
Daniil Khudyakov|2004-01-09|22|RUS|GK|220|1800|2027|right|194||2,0,0|70,73,72,66,75,74,75,52|78|0|-6.6|-6
Valmir Matoshi|2003-07-04|23|KOS|LW|220|1500|2026|right|184|||73,64,64,72,39,49,61,71|72|0|-4.1|-1
Niklas Steffen|2001-01-19|25|SUI|GK|221|2500|2027|right|187|||71,73,77,71,71,73,67,53|73|0|-0.8|-1
Olivier Mambwa|2008-12-05|18|SUI|LB|221|1000|2027||187|227||71,49,64,63,60,63,54,65|73|0|-9.1|0
Genís Montolio|1996-07-23|30|ESP|CB|221|800|2027|right|183|||60,35,65,55,73,63,69,64|68|0|0.4|0
Nicolas Bürgy|1995-08-07|31|SUI|CB|221|800|2027|right|185||23,2,0|61,39,60,55,73,72,68,64|69|0|1.2|1
Fabio Saiz|2001-03-01|25|SUI|CM|221|270|2027||0|||56,55,64,61,60,50,60,65|61|1|1.9|2
Furkan Dursun|2005-03-14|21|AUT|ST|221|500|2028||190|||63,65,53,60,24,66,66,57|70|0|-7.4|0
Nassim Zoukit|2001-04-30|25|SUI|CM|221|270|2029||0|||58,53,64,65,54,49,62,65|61|1|2.1|2
Mattias Käit|1998-06-29|28|EST|CM|221|1500|2026|right|187|||61,61,74,67,65,67,70,72|69|0|0|0
Patrik Kristal|2007-11-12|19|EST|CM|221|200|2027|right|171|105||52,53,62,62,50,42,46,63|65|0|-5.9|3
Justin Roth|2000-10-29|26|SUI|DM|221|700|2027|right|183|||52,57,67,66,66,63,71,65|66|0|0.7|0
Ashvin Balaruban|2001-08-08|25|SUI|LB|221|125|2026|left|180|||60,41,57,62,54,52,56,61|57|0|3.2|4
Tom Strannegård|2002-04-29|24|SWE|LW|221|600|2029|left|177|||68,63,60,68,29,39,49,64|66|0|-1.3|0
Jan Bamert|1998-03-09|28|SUI|CB|221|1000|2026|right|184|||60,39,62,55,72,69,63,62|67|0|0|0
Riccardo Braschi|2006-08-24|20|ITA|ST|221|2000|2026|right|190||2,0,0|67,73,57,63,29,71,73,64|75|0|-9.3|1
Dorian Derbaci|2006-03-25|20|SUI|CM|221|270|2026||0|||56,57,63,65,53,49,52,62|66|1|-6.4|2
Marco Bürki|1993-07-10|33|SUI|CB|221|150|2027|left|185|||47,32,61,54,68,66,65,53|64|0|1.3|1
Mats Seiler|2005-08-04|21|SUI|CB|221|100|2026|left|190|||48,27,43,50,59,59,60,52|62|0|-3.5|3
Tim Spycher|2004-04-13|22|SUI|GK|221|300|2027|left|187|||67,64,64,59,57,60,62,47|69|0|-6.1|-1
Noah Christoffersson|1999-05-11|27|SWE|ST|221|800|2026|right|190|||65,70,58,62,26,63,69,61|66|0|0.6|1
Nico Maier|2000-07-02|26|SUI|AM|221|400|2027|left|173|||64,57,65,70,33,39,46,58|63|0|1.2|1
Marc Gutbub|2003-02-04|23|SUI|ST|221|250|2027|right|184|||59,64,56,56,24,59,62,57|63|0|-3.1|4
Lucien Dähler|2001-03-22|25|SUI|RB|221|500|2027|right|178|||67,43,60,66,64,55,58,67|64|0|1.5|1
Fabio Fehr|2000-01-15|26|SUI|RB|221|1500|2026|right|179|||75,53,65,69,67,57,63,75|69|0|0|0
Adam Ilić|2008-05-03|18|SUI|CM|221|150|2028||183|||52,47,57,58,50,44,47,65|63|0|-5.1|4
Nils Reichmuth|2002-02-22|24|CHI|RW|221|1000|2027|left|175|||75,57,67,69,28,44,54,65|68|0|-1.6|0
Brighton Labeau|1996-01-01|30|MTQ|ST|221|500|2026|right|183|||66,66,56,65,22,67,65,63|65|0|1.7|2
Ahmet Doğan Yıldırım|2006-11-01|20|TUR|GK|222|200|2028|right|194||1,0,0|60,56,62,57,68,61,57,35|68|0|-6.9|0
Batista Mendy|2000-01-12|26|FRA|DM|222|7500|2026|right|191||30,1,0|63,63,75,76,76,82,81,81|76|0|-1.2|-1
Samet Akaydin|1994-03-13|32|TUR|CB|222|1200|2027|right|190||29,3,1|57,45,67,59,74,74,78,65|72|0|1|1
Okay Yokuşlu|1994-03-09|32|TUR|DM|222|1200|2026|right|190||22,1,0|54,57,71,66,73,78,80,72|71|0|1.2|2
Fabinho|1993-10-23|33|BRA|DM|222|12000|2028|right|188||2,0,0|63,70,82,81,87,87,89,83|83|0|-4.3|-4
Ernest Muçi|2001-03-19|25|ALB|AM|222|11000|2028|both|180||32,11,4|78,82,76,79,47,60,70,77|78|0|-1.5|-2
Benjamin Bouchouari|2001-11-13|25|MAR|CM|222|4500|2027|right|165||17,0,0|73,72,76,77,70,52,63,78|74|0|-0.9|-1
Franculino|2004-06-28|22|GNB|ST|222|22000|2028|left|186||30,21,3|80,86,71,78,35,79,79,73|86|0|-6.1|-4
Mohamed Salah|1992-06-15|34|EGY|RW|222|22000|2026|left|175||50,17,13|95,86,89,87,48,62,71,76|88|0|-0.8|-1
Ozan Tufan|1995-03-23|31|TUR|CM|222|1500|2026|right|179||25,1,2|66,64,74,74,70,61,64,76|71|0|1.7|2
Umut Nayir|1993-06-28|33|TUR|ST|222|600|2026|right|191||32,9,4|64,72,60,69,29,74,74,62|70|0|2.1|2
Stefan Savić|1991-01-08|35|MNE|CB|222|400|2026|right|187||22,1,1|52,37,67,55,75,72,73,55|70|0|-0.6|0
Ruslan Malinovskyi|1993-05-04|33|UKR|CM|222|2500|2028|left|181||35,6,3|64,71,83,81,68,64,74,75|76|0|0.3|0
Mustafa Eskihellaç|1997-05-05|29|TUR|LB|222|4000|2026|right|175||29,0,5|82,49,70,70,73,62,72,75|73|0|0.6|1
Wagner Pina|2002-11-03|24|CPV|RB|222|11000|2028|right|180||32,0,7|81,62,77,78,78,72,74,80|79|0|-3.2|-1
André Onana|1996-04-02|30|CMR|GK|222|10000|2026|right|190|15|30,0,1|85,80,80,75,82,77,78,57|81|0|-0.8|-1
Onuralp Çevikkan|2006-01-02|20|TUR|GK|222|1000|2027|right|192||1,0,0|66,68,69,65,69,69,68,46|73|0|-9.7|-2
Tim Jabol-Folcarelli|1999-12-06|27|FRA|CM|222|7000|2028|right|187||27,0,3|70,69,81,77,67,69,79,81|76|0|-1.4|-1
Chibuike Nwaiwu|2003-07-23|23|NGR|CB|222|10000|2029|right|193||19,4,1|64,52,68,59,81,83,81,71|81|0|-5|-3
Paul Onuachu|1994-05-28|32|NGA|ST|222|6000|2027|right|201||35,23,2|71,82,70,72,38,91,84,70|79|0|-0.4|-1
Cenk Özkacar|2000-10-06|26|TUR|CB|222|4000|2027|left|190||27,0,0|63,42,62,60,79,73,76,68|74|0|-0.8|-1
Arseniy Batahov|2002-03-05|24|UKR|CB|222|11000|2027|left|185||24,0,2|69,43,73,63,84,74,79,76|80|0|-3.7|-2
Sidny Lopes Cabral|2002-09-18|24|CPV|LB|222|4000|2030|both|176||28,6,6|78,62,76,73,69,65,65,80|76|0|-2.2|-2
Melih Kabasakal|1996-02-18|30|TUR|DM|222|600|2027|right|178||27,1,1|61,50,67,69,66,59,72,69|66|0|2.7|3
Aral Şimşir|2002-06-19|24|TUR|LW|222|10000|2029|right|175||41,11,18|83,76,75,78,37,50,67,80|80|0|-3|-2
Cihan Çanak|2005-01-24|21|TUR|RW|222|2000|2026|left|175||18,0,0|76,68,67,70,36,44,53,64|77|0|-7.3|-2
Noah Saviolo|2004-03-07|22|POR|LW|222|10000|2030|right|181||33,2,6|83,68,76,83,47,57,65,74|81|0|-6.1|-1
Metehan Mimaroğlu|1994-07-07|32|TUR|LW|222|400|2026|right|178||32,6,4|65,64,68,71,34,44,56,63|67|0|2.7|2
Erol Can Çolak|2006-01-02|20|TUR|GK|222|1800|2027|left|190|||75,71,71,63,64,67,70,49|78|1|-9.5|-3
Lars Unnerstall|1990-07-20|36|GER|GK|223|1000|2026|right|198||35,0,0|73,81,77,75,84,74,70,54|77|0|-2.3|-2
Michał Rosiak|2005-10-12|21|POL|RB|223|250|2026|right|180|||62,44,60,59,61,50,57,62|65|0|-5.6|3
Robin Pröpper|1993-09-23|33|NED|CB|223|1200|2028|right|190||31,0,0|58,39,69,62,74,80,77,63|73|0|0.6|1
Ruud Nijstad|2008-01-17|18|NED|CB|223|10000|2028|left|195||24,1,1|60,36,69,62,76,81,76,70|84|0|-8.9|-2
Ramiz Zerrouki|1998-05-26|28|ALG|DM|223|6500|2026|right|183||41,3,6|64,60,76,74,77,72,82,83|76|0|-1.6|-1
Marko Pjaca|1995-05-06|31|CRO|LW|223|1500|2026|right|186||29,2,2|72,66,72,74,32,56,73,74|71|0|1.7|2
Daouda Weidmann|2003-05-04|23|FRA|CM|223|750|2029|right|180||19,1,2|61,62,69,65,61,55,65,70|70|0|-3.3|-1
Wout Weghorst|1992-08-07|34|NED|ST|223|2000|2027|right|197||32,9,4|65,79,70,74,34,84,86,67|76|0|-1.3|-1
Younes Taha|2002-11-27|24|MAR|RW|223|4000|2026|left|176||34,6,10|74,73,77,74,38,50,57,71|77|0|-2.2|-2
Daan Rots|2001-07-25|25|NED|RW|223|5000|2026|left|179||37,10,4|79,73,68,76,43,55,62,77|74|0|-0.4|0
Kristian Hlynsson|2004-01-23|22|ISL|AM|223|6000|2028|right|179||37,12,4|77,78,76,76,49,57,65,74|81|0|-6.2|-5
Joël Drommel|1996-11-16|30|NED|GK|223|4000|2026|right|192||34,0,0|77,81,75,72,80,79,75,55|77|0|-0.4|0
Filip Thorvaldsen|2006-04-15|20|NOR|LW|223|2000|2027|right|174|||77,60,66,72,35,44,53,68|75|0|-9.1|-1
Thomas van den Belt|2001-06-18|25|NED|DM|223|4500|2028|right|181||36,6,3|62,61,74,73,78,73,74,71|74|0|-0.4|-1
Remko Pasveer|1983-11-08|43|NED|GK|223|100|2026|right|188||18,0,0|64,69,72,58,60,65,66,41|66|0|2.5|3
Stav Lemkin|2003-04-02|23|ISR|CB|223|6000|2027|right|186||29,0,1|70,43,70,65,80,72,77,66|79|0|-4.7|-1
Krzysztof Kurowski|2006-08-29|20|POL|LB|223|675|2026|left|18|||70,47,62,69,63,45,48,68|70|1|-8.7|3
Lucas Vennegoor of Hesselink|2006-03-14|20|NED|ST|223|250|2027|both|192||6,0,0|62,58,53,58,23,64,62,58|67|0|-5.9|2
Sondre Ørjasæter|2003-11-28|23|NOR|LW|223|7000|2028|right|180||34,5,8|83,67,75,79,35,56,68,75|81|0|-4.5|-5
Bart van Rooij|2001-05-26|25|NED|RB|223|10000|2027|right|174||37,3,6|83,58,72,82,78,64,69,81|78|0|-1.6|-2
Aske Adelgaard|2003-11-10|23|DEN|LB|223|1000|2029|left|175||37,1,1|69,48,68,68,64,61,61,74|70|0|-2.8|1
Yannick Gerritsen|2006-02-14|20|NED|GK|223|50|2027||0|||52,55,59,47,53,52,55,38|61|0|-3.2|2
Naci Ünüvar|2003-06-13|23|TUR|LW|223|1000|2027|right|168||19,2,2|78,57,64,70,32,37,44,67|70|0|-3.6|2
Max Bruns|2002-11-06|24|NED|CB|223|1500|2028|right|186||14,1,0|61,38,59,58,73,71,71,67|71|0|-2.3|0
Gijs Besselink|2004-06-16|22|NED|CM|223|600|2027|right|180||2,0,0|60,59,68,68,60,56,62,66|67|0|-6.1|2
Juliën Mesbahi|2006-01-31|20|MAR|CB|223|200|2028|right|181|||55,27,57,48,63,56,58,55|68|0|-6.2|0
Vic Chambaere|2003-01-10|23|BEL|GK|224|700|2026|right|191||10,0,0|67,69,69,59,68,68,65,44|72|0|-3.9|-4
Kevin Mac Allister|1997-11-07|29|ARG|CB|224|12000|2026|right|175||43,2,2|77,51,72,69,88,69,74,75|79|0|-1.5|-1
Kamiel Van de Perre|2004-02-12|22|BEL|CM|224|8000|2028|right|181||39,0,3|71,68,82,79,71,66,76,81|82|0|-6.3|-4
Adem Zorgane|2000-01-06|26|ALG|CM|224|12000|2028|right|184||47,4,6|76,72,84,74,73,68,83,85|79|0|-2|-2
Mateo Biondić|2003-07-24|23|GER|ST|224|2000|2029|right|190||15,4,2|66,73,64,68,24,68,78,64|72|0|-4|1
Anouar Ait El Hadj|2002-04-20|24|BEL|AM|224|5000|2027|right|167||46,3,6|77,68,75,84,43,46,52,71|78|0|-2.7|-4
Guilherme Smith|2003-06-11|23|BRA|LW|224|4000|2029|right|184||28,4,2|81,70,69,73,41,54,60,72|75|0|-3.8|0
Hervé Koffi|1996-10-16|30|BFA|GK|224|6000|2027|right|186|133|34,0,0|81,81,82,73,73,79,76,58|80|0|-1.1|-2
Kevin Rodríguez|2000-03-04|26|ECU|ST|224|6000|2026|right|190||41,10,5|75,77,66,73,31,80,71,73|75|0|-0.6|-1
Ivan Pavlić|2001-11-10|25|NED|CM|224|400|2028|right|185||9,0,0|54,54,70,63,56,58,60,65|63|0|1.9|2
Rob Schoofs|1994-03-23|32|BEL|CM|224|2000|2027|left|178||43,4,6|62,67,82,78,65,56,68,72|74|0|1|0
Giorgi Kavlashvili|2007-01-24|19|GEO|GK|224|100|2027|left|195|||54,60,58,52,58,54,55,33|64|0|-5.5|1
Dylan Aquino|2005-06-04|21|ARG|LW|224|3500|2026|right|171|||77,68,74,74,36,41,55,69|80|0|-8|-2
Denzel De Roeve|2004-08-10|22|BEL|RB|224|1800|2027|right|180||16,0,1|73,49,67,70,70,62,64,74|73|0|-6|0
Besfort Zeneli|2002-11-21|24|SWE|CM|224|6000|2029|right|187||16,3,7|67,70,81,74,71,70,77,74|77|0|-2.8|-2
Ross Sykes|1999-03-26|27|ENG|CB|224|4500|2026|right|200||38,6,1|59,47,62,55,74,86,89,67|75|0|-1.4|-2
Louis Patris|2001-06-07|25|BEL|RB|224|2500|2028|right|187||39,0,3|70,54,68,65,74,73,70,80|71|0|0.3|1
Darius Olaru|1998-03-03|28|ROM|AM|224|4500|2029|right|177||13,5,1|75,78,74,73,44,53,61,74|74|0|-1|-1
Massiré Sylla|2005-01-07|21|SEN|CB|224|800|2029|right|196||3,0,0|52,37,59,53,65,72,76,62|73|0|-8.1|-3
Raul Florucz|2001-06-10|25|AUT|ST|224|4000|2028|left|182||30,7,3|77,75,66,71,30,70,72,68|73|0|-0.3|0
Relebohile Mofokeng|2004-10-23|22|RSA|LW|224|3000|2029|right|168||2,0,0|77,67,67,77,37,43,52,68|77|0|-6.4|-2
Nikki Havenaar|1995-02-16|31|JPN|CB|224|500|2028|right|200|||49,39,56,51,66,79,79,61|67|0|1.6|2
Ondřej Kričfaluši|2004-03-09|22|CZE|DM|224|3500|2029|right|195|||58,59,75,65,69,83,89,75|77|0|-6.6|-1
Arild Østbø|1991-04-19|35|NOR|GK|225|150|2029|right|183||1,0,0|68,67,72,57,60,73,64,46|67|0|-0.2|0
Herman Haugen|2000-04-25|26|NOR|RB|225|500|2027|right|182||2,0,0|67,48,59,66,63,60,62,69|64|0|1.3|1
Viljar Vevatne|1994-12-07|32|NOR|LB|225|250|2026|left|183||1,0,0|65,50,65,65,62,60,68,68|64|0|2.1|2
Martin Ove Roseth|1998-07-10|28|NOR|CB|225|800|2027|left|188||2,0,0|52,36,57,58,72,68,63,59|66|0|0.6|1
Henrik Heggheim|2001-04-22|25|NOR|RB|225|1800|2027|right|189||3,0,0|69,49,68,67,72,73,72,71|70|0|-0.1|-1
Gianni Stensness|1999-02-07|27|AUS|CB|225|1500|2026|right|185|||61,41,63,59,75,64,68,63|69|0|-0.2|0
Kristoffer Askildsen|2001-01-09|25|NOR|CM|225|3000|2027|right|190||4,0,0|63,66,77,75,64,64,72,76|72|0|-0.9|-1
Joe Bell|1999-04-27|27|NZL|DM|225|3500|2026|right|182||6,0,3|64,55,75,67,72,74,78,77|73|0|-1|-1
Nicholas D'Agostino|1998-02-25|28|AUS|ST|225|600|2026|right|175||2,0,0|69,66,50,71,22,54,65,61|65|0|1.1|1
Zlatko Tripić|1992-12-02|34|NOR|LW|225|1000|2026|both|182||4,1,1|71,71,71,79,38,57,62,71|73|0|-1.6|-2
Romano Postema|2002-02-07|24|NED|ST|225|400|2026|right|175|||66,66,56,64,24,51,57,62|65|0|-0.7|1
Veton Berisha|1994-04-13|32|NOR|ST|225|500|2026|right|174||2,0,1|67,72,62,68,29,61,59,62|67|0|1.2|2
Henrik Bjørdal|1997-02-04|29|NOR|CM|225|800|2028|right|188|||58,58,72,66,58,61,71,68|66|0|1.9|2
Essiën Bassey|2006-11-01|20|NED|CB|225|450|2027||0|||57,32,52,52,66,66,63,59|69|1|-8.3|3
Sondre Bjørshol|1994-04-30|32|NOR|RB|225|300|2026|right|184||4,1,0|61,47,66,68,67,61,67,65|65|0|2|2
Amin Cosic|2005-10-27|21|ISL|ST|225|450|2027||0|||62,64,59,62,21,65,62,63|68|1|-7.5|2
Peter Christiansen|1999-12-02|27|DEN|ST|225|5000|2026|right|175||1,0,0|80,78,67,75,35,60,71,70|74|0|-1.6|-1
Anders Bærtelsen|2000-05-09|26|DEN|CB|225|700|2027|right|190||4,1,0|54,38,54,55,70,65,71,63|66|0|0.7|0
Erik Botheim|2000-01-10|26|NOR|ST|225|3500|2026|right|187||3,0,0|71,76,62,68,34,73,76,74|73|0|-0.9|-1
Niklas Fuglestad|2006-05-20|20|NOR|RW|225|1500|2028|left|180||2,0,1|76,64,63,68,35,46,54,69|75|0|-9.4|0
Vetle Auklend|2005-03-22|21|NOR|LB|225|300|2027|left|182||2,0,2|65,42,61,60,61,57,58,62|67|0|-6.4|2
Henrik Falchener|2003-05-08|23|NOR|CB|225|6000|2028|right|194||4,0,0|67,40,67,63,78,80,77,73|80|0|-5.4|-4
Simen Kvia-Egeskog|2003-05-26|23|NOR|CM|225|3000|2028|right|185||4,0,2|66,66,77,75,63,67,74,75|76|0|-4.8|-3
Jesper Daland|2000-01-06|26|NOR|CB|225|2500|2026|right|191|||62,41,63,59,72,82,75,65|72|0|-1.3|-2
Kristoffer Haugen|1994-02-21|32|NOR|LB|225|650|2026|left|188||2,0,0|61,52,70,68,73,62,74,71|69|0|0.9|0
Tobias Moi|2006-03-03|20|NOR|DM|225|1500|2028|right|180||2,0,0|56,52,70,68,69,60,70,69|76|0|-9.4|-1
Ľubomír Belko|2002-02-04|24|SVK|GK|225|1800|2028|right|192||2,0,0|70,72,74,68,72,70,62,49|73|0|-2.3|-1
Jakob Segadal Hansen|2005-06-16|21|NOR|AM|225|1500|2028|right|183||3,0,0|65,62,72,72,40,51,61,72|75|0|-8.2|-1
Kelvin Frimpong|2008-01-02|18|GHA|LW|225|250|2029|right|178|||58,56,55,61,24,34,42,55|67|1|-6|4
Daiya Maekawa|1994-09-08|32|JPN|GK|226|800|2026|right|191|||70,70,77,66,69,71,68,54|71|0|0.1|1
Nanasei Iino|1996-10-02|30|JPN|RB|226|300|2026|right|173|||65,44,62,61,65,54,52,69|63|0|2|2
Matheus Thuler|1999-03-10|27|BRA|CB|226|1800|2026|right|185|||65,41,59,61,75,66,73,66|70|0|-0.7|-1
Tetsushi Yamakawa|1997-10-01|29|JPN|CB|226|1200|2028|right|186|||57,39,61,56,73,67,69,61|68|0|1.1|1
Yuta Goke|1999-06-10|27|JPN|AM|226|900|2028|right|183|||65,63,69,68,39,56,60,64|66|0|0.8|1
Takahiro Ogihara|1991-10-05|35|JPN|DM|226|250|2029|left|185|||48,55,73,62,68,71,77,62|68|0|-0.9|-1
Yosuke Ideguchi|1996-08-23|30|JPN|CM|226|900|2027|right|171|||62,63,72,73,62,47,62,70|68|0|0.9|1
Anderson Lopes|1993-09-15|33|BRA|ST|226|100|2028|left|185|||58,67,53,61,21,56,61,56|62|1|2.3|2
Yuya Osako|1990-05-18|36|JPN|ST|226|400|2026|right|184|||63,73,66,73,26,73,70,63|70|0|-1.8|-1
Yoshinori Muto|1992-07-15|34|JPN|ST|226|700|2026|right|179|||68,75,68,73,28,68,70,59|72|0|-1.7|-2
Daiju Sasaki|1999-09-17|27|JPN|AM|226|1000|2029|right|180|||66,59,72,70,36,50,55,69|67|0|0.3|0
Diego|1995-09-21|31|BRA|LB|226|450|2028|left|183|||69,48,67,66,64,59,64,68|66|0|1.8|2
Caetano|1999-06-24|27|BRA|CB|226|1000|2026|left|182|||62,33,60,53,74,62,66,63|67|0|-0|0
Issei Takahashi|1998-04-20|28|JPN|RB|226|600|2027|right|180|||70,46,64,65,63,56,61,68|65|0|1|1
Haruya Ide|1994-03-25|32|JPN|AM|226|250|2027|right|171|||63,61,66,70,36,42,49,61|64|0|1.4|2
Kōta Watanabe|1998-10-18|28|JPN|CM|226|900|2027|right|166|||64,60,71,73,59,46,57,69|67|0|0.4|0
Shota Arai|1988-11-01|38|JPN|GK|226|50|2028|right|185|||62,66,67,55,57,63,58,45|63|0|1|1
Gōtoku Sakai|1991-03-14|35|JPN|RB|226|250|2029|right|176|||63,54,72,73,71,58,64,62|68|0|-0.9|-1
Yuya Kuwasaki|1998-05-15|28|JPN|DM|226|650|2027|right|175|||58,53,65,64,66,56,62,74|65|0|1.1|1
Jean Patric|1997-05-14|29|BRA|LW|226|350|2026||175|||66,57,55,69,30,42,48,58|62|0|2.8|3
Kento Hamasaki|2007-06-16|19|JPN|CM|226|400|2029||164|||67,57,63,65,55,39,39,65|67|0|-7.3|4
Ren Komatsu|1998-09-10|28|JPN|ST|226|450|2027|left|183|||65,66,57,62,24,59,61,61|63|0|1.4|2
Takuya Iwanami|1994-06-18|32|JPN|CB|226|150|2026|right|186|||50,30,63,52,65,63,63,54|62|0|2|2
Richard Monday Ubong|2005-10-01|21|NGR|GK|226|180|2027||194|||63,63,58,52,65,58,57,38|65|1|-6.3|2
Rikuto Hashimoto|2005-04-02|21|JPN|LW|226|75|2027|left|170|||57,52,48,61,22,24,37,54|62|0|-2.5|1
Niina Tominaga|2004-07-18|22|JPN|ST|226|75|2027|right|175|||59,59,47,57,19,42,48,55|60|0|-1.6|3
Juzo Ura|2004-05-21|22|JPN|RW|226|100|2029|right|169|||65,53,53,57,25,27,37,58|60|0|-2.6|2
Shioki Takayama|2001-06-13|25|JPN|GK|226|25|2028|left|190|||56,55,56,54,53,59,54,36|55|0|3.7|4
Katsuya Nagato|1995-01-15|31|JPN|LB|226|800|2026|left|173|||71,49,72,71,68,57,61,68|69|0|0.9|0
Justin Homma|2005-08-26|21|JPN|RB|226|75|2026|right|181|||56,39,58,58,50,48,50,63|59|0|-2.6|5
Kaito Yamada|2006-08-31|20|JPN|CB|226|200|2027||192|||49,28,55,42,62,60,62,55|65|0|-6.1|4
Mitsuki Hidaka|2003-05-11|23|JPN|CM|226|150|2027||176|||55,51,63,61,49,43,56,64|62|0|-2.6|2
Sota Ito|2007-09-24|19|JPN|LW|226|100|2028||186|||59,53,53,54,24,41,47,52|62|1|-4.1|4
Hayato Watanabe|2007-04-06|19|JPN|ST|226|100|2028||179|||65,52,49,59,19,52,45,49|63|1|-4.1|2
Yuta Miyahara|2005-04-07|21|JPN|LW|226|180|2027|right|174|||66,57,58,58,24,38,42,55|66|1|-5.1|0
Sota Onishi|2007-04-12|19|JPN|RW|226|100|2028||172|||55,55,51,58,19,24,33,54|64|1|-3.9|2
Shūichi Gonda|1989-03-03|37|JPN|GK|226|100|2027|right|187|||68,67,68,57,58,69,63,51|66|0|0.2|0
Erik|1994-07-18|32|BRA|RW|226|1000|2029|right|170|||72,69,72,74,33,41,49,63|71|0|-0.1|-1
Marvin Keller|2002-07-03|24|SUI|GK|227|6000|2027|right|189||10,0,0|73,82,81,73,78,76,72,58|79|0|-3.9|-4
Ryan Andrews|2004-08-26|22|ENG|RB|227|2000|2028|right|181||6,0,1|70,53,70,70,70,62,70,75|75|0|-6.2|-1
Moritz Jenz|1999-04-30|27|GER|CB|227|5000|2026|right|190||23,2,0|68,43,62,62,78,80,74,68|75|0|-1.1|-2
Gregory Wüthrich|1994-12-04|32|SUI|CB|227|1500|2027|right|193||4,0,2|54,44,67,55,75,77,82,63|73|0|-0.4|-1
Edimilson Fernandes|1996-04-15|30|SUI|DM|227|2200|2028|right|187||7,0,4|58,60,75,66,71,75,79,77|72|0|0.1|0
Alan Virginius|2003-01-03|23|FRA|LW|227|3000|2028|right|180||7,0,0|73,66,72,77,39,51,56,72|75|0|-4.4|0
Armin Gigović|2002-04-06|24|BIH|CM|227|2500|2028|right|187||9,3,0|68,63,74,69,65,68,74,80|72|0|-2.3|-1
Kaly Sène|2001-05-28|25|SEN|ST|227|990|2028|right|180||5,3,0|72,69,58,66,28,63,65,59|67|1|0.4|1
Alvyn Sanches|2003-02-12|23|SUI|AM|227|10000|2028|left|181||5,0,0|77,72,84,79,46,56,64,71|79|0|-5.2|0
Herba Guirassy|2006-08-29|20|FRA|LW|227|7000|2027|right|186||20,2,1|83,74,67,75,38,59,63,75|84|0|-8.5|-5
Dominik Pech|2006-09-04|20|CZE|CM|227|3000|2029||184||7,0,0|65,65,71,77,64,61,70,81|80|0|-9.2|-2
Cédric Zesiger|1998-06-24|28|SUI|CB|227|5000|2030|left|194||29,0,0|63,41,69,64,74,80,84,70|75|0|-1|-1
Christian Fassnacht|1993-11-11|33|SUI|RW|227|2000|2026|right|185||9,1,0|71,76,73,82,36,62,70,64|75|0|-0.7|0
Saidy Janko|1995-10-22|31|GAM|RB|227|800|2026|right|181||9,1,0|68,51,66,65,71,62,67,74|68|0|1.8|2
Joël Mall|1991-04-05|35|CYP|GK|227|150|2028|right|197||6,0,0|67,68,66,62,75,67,64,42|68|0|-0.1|-1
Isaac Schmidt|1999-12-07|27|SUI|LB|227|2200|2027|right|172||19,1,0|77,53,69,67,72,48,62,74|71|0|0|0
Loris Benito|1992-01-07|34|SUI|CB|227|250|2026|left|186||9,0,0|49,41,60,54,73,67,68,51|67|0|0.3|0
Benjamin Kabeya|2001-06-16|25|SUI|RB|227|990|2027|right|180|||72,54,61,67,67,56,60,73|67|1|0.5|0
Lewin Blum|2001-07-27|25|SUI|RB|227|2000|2026|right|181||34,0,1|76,56,69,69,67,67,66,76|70|0|0.5|1
Sandro Lauper|1996-10-25|30|SUI|CB|227|800|2026|right|185||9,1,0|62,37,55,58,73,68,68,63|68|0|1.1|1
Facinet Conte|2005-03-24|21|GUI|ST|227|400|2028|right|175|||70,63,55,62,24,55,59,59|68|0|-6.9|1
Stefan Bukinac|2005-07-08|21|SRB|LB|227|3500|2029|left|183|||75,48,69,73,73,68,65,77|77|0|-8|-1
Edin Etoski|2007-04-02|19|SUI|RW|227|100|2029|left|183|||61,50,50,56,26,39,39,56|62|0|-4.1|5
Dario Marzino|1996-09-19|30|SUI|GK|227|100|2026|right|184|||59,66,61,54,56,55,55,40|60|0|3.9|4
Samuel Essende|1998-01-23|28|COD|ST|227|2500|2028|right|193||17,2,0|71,71,60,65,36,78,81,66|71|0|0.1|0
Aynsley Pears|1998-04-23|28|ENG|GK|228|1200|2028|right|185|||78,69,68,66,63,73,67,56|71|1|0|0
Ryan Alebiosu|2001-12-17|25|NGA|RB|228|1500|2027|right|188|||72,47,67,71,72,56,65,71|70|0|0|0
Harry Pickering|1998-12-29|27|ENG|LB|228|800|2026|left|173|||78,48,71,65,64,52,56,76|68|1|0|0
Yuri Ribeiro|1997-01-24|29|POR|LB|228|1000|2026|left|180|||74,59,74,70,62,59,62,77|69|0|0|0
Tom Atcheson|2006-09-22|20|NIR|CB|228|4800|2026|left|188|||57,28,56,52,69,72,65,63|77|1|0|0
Augustus Kargbo|1999-08-24|27|SLE|ST|228|1600|2028|right|172|||78,71,60,74,32,54,68,66|70|1|0|0
Sam Morsy|1991-09-10|35|EGY|CM|228|400|2028|right|175|||61,68,72,71,65,50,64,72|69|0|0|0
Andri Guðjohnsen|2002-01-29|24|ISL|LW|228|1600|2028|left|188|||73,66,71,67,28,52,62,67|71|1|0|0
Todd Cantwell|1998-02-27|28|ENG|AM|228|1200|2028|right|177|||72,64,70,72,35,54,58,65|69|1|0|0
Jayden Fevrier|2003-04-14|23|ENG|RW|228|4800|2029|right|176|||75,66,62,78,35,46,62,75|76|1|0|0
Sean McLoughlin|1996-11-13|30|IRL|CB|228|950|2026|left|191|||64,42,65,58,72,74,66,68|70|1|0|0
Scott Wharton|1997-10-03|29|ENG|CB|228|1450|2028|right|187|||66,35,53,54,79,64,74,68|71|1|0|0
Hayden Carter|1999-12-17|27|ENG|CB|228|2000|2028|right|188|||54,45,66,55,78,66,73,59|71|1|0|0
Dapo Afolayan|1997-09-11|29|ENG|RW|228|1000|2026|right|180|||73,58,70,74,32,47,53,68|69|0|0|0
Balázs Tóth|1997-09-04|29|HUN|GK|228|1000|2026|right|191|||68,70,72,61,71,72,59,54|69|0|0|0
Yūki Ōhashi|1996-07-27|30|JPN|ST|228|1700|2026|right|181|||73,74,67,65,25,70,78,66|72|0|0|0
Moussa Baradji|2000-11-20|26|FRA|CM|228|2400|2029|right|182|||63,62,67,75,71,64,79,82|71|1|0|0
Ryōya Morishita|1997-04-11|29|JPN|AM|228|2000|2027|right|168|||76,67,78,72,41,60,54,66|72|0|0|0
Gady Beyuku|2005-11-23|21|FRA|RB|228|7200|2029|right|188|||73,51,60,68,74,66,65,67|76|1|0|0
Adam Forshaw|1991-10-08|35|ENG|CM|228|650|2027|right|174|||61,67,80,75,66,55,59,63|71|1|0|0
Mathias Jørgensen|2000-09-20|26|DEN|RW|228|2500|2028|right|185|||74,67,65,76,34,52,66,67|71|0|0|0
Jake Garrett|2003-03-10|23|ENG|DM|228|3200|2026|right|188|||56,56,65,66,72,70,82,68|72|1|0|0
Kristi Montgomery|2004-05-31|22|SCO|DM|228|4800|2026|right|184|||56,61,71,63,68,68,76,76|78|1|0|0
Jack Barrett|2002-06-04|24|ENG|GK|228|1600|2026|right|191|||68,72,71,57,72,73,65,54|72|1|0|0
Matty Litherland|2005-10-31|21|ENG|CB|228|8000|2028|right|185|||62,36,60,55,72,72,77,65|83|1|0|0
Harvey Higgins|2009-01-12|17|ENG|ST|228|4000|2026|right|182|||72,68,54,59,25,54,56,63|85|1|0|0
Jack Bonham|1993-09-14|33|IRL|GK|229|150|2028|right|192|||66,73,66,62,66,67,64,51|67|1|0|0
Chris Forino-Joseph|2000-04-26|26|LCA|LB|229|800|2029|left|191|||65,46,65,63,72,71,68,78|68|1|0|0
Xavier Simons|2003-02-20|23|ENG|DM|229|4000|2026|right|183|||56,46,73,56,73,73,78,73|76|1|0|0
Lewis Brunt|2000-11-06|26|ENG|DM|229|1600|2028|right|187|||64,56,73,60,68,75,79,76|70|1|0|0
Ben Davies|1995-08-11|31|ENG|CB|229|1800|2028|left|185|||64,45,67,68,73,78,76,69|73|0|0|0
Kyliane Dong|2004-09-27|22|FRA|LW|229|600|2026|right|178|96||65,56,48,61,18,42,42,62|66|0|0|0
Josh Sheehan|1995-03-30|31|WAL|CM|229|400|2027|right|172|||64,61,67,77,65,49,56,71|67|0|0|0
Theo Bair|1999-08-27|27|CAN|ST|229|1500|2027|right|191|129||63,73,57,70,22,68,65,74|69|0|0|0
Sam Dalby|1999-12-07|27|ENG|ST|229|900|2028|left|190|||62,74,61,60,28,72,72,70|68|0|0|0
Thierry Gale|2002-05-01|24|BRB|LW|229|2400|2028|right|168|||76,69,69,71,34,41,50,69|74|1|0|0
David Watson|2005-02-12|21|SCO|CM|229|2000|2028|right|178|||61,51,73,59,53,49,46,61|76|0|0|0
Akin Famewo|1998-11-09|28|ENG|CB|229|950|2027|left|187|||55,33,60,53,70,72,72,64|68|1|0|0
Samuel Iling-Junior|2003-10-04|23|ENG|LW|229|6500|2028|left|182|1||76,59,70,79,39,50,60,70|77|0|0|0
Atsuki Itō|1998-08-11|28|JPN|CM|229|2500|2027|right|185|||63,68,71,77,72,64,74,75|72|0|0|0
Eoin Toal|1999-02-15|27|NIR|CB|229|800|2026|right|191|||59,35,62,53,69,72,72,56|68|0|0|0
Rúben Rodrigues|1996-08-02|30|POR|AM|229|650|2026|right|181|||76,73,66,71,42,51,54,64|69|1|0|0
Ethan Erhahon|2001-05-09|25|SCO|CM|229|400|2026|left|173|||65,57,66,71,64,49,58,70|65|1|0|0
Gaizka Larrazabal|1997-12-17|29|ESP|RB|229|4000|2026|right|181|||76,51,67,77,75,71,68,71|73|0|0|0
David Harrington|2000-07-01|26|IRL|GK|229|800|2028|right|184|||76,65,73,68,67,58,64,45|70|1|0|0
Max Conway|2003-09-05|23|ENG|LB|229|4000|2027|left|182|||69,51,68,69,70,64,71,76|74|1|0|0
Jayden Nelson|2002-09-26|24|CAN|LW|229|2000|2028|right|170|||82,58,67,72,37,37,46,67|75|0|0|0
Luca Stephenson|2003-09-17|23|ENG|RB|229|1000|2029|right|178|||67,35,63,63,63,59,57,62|70|0|0|0
Gavin Bazunu|2002-02-20|24|IRL|GK|229|8000|2026|right|189|||82,78,73,70,69,69,78,52|79|0|0|0
Ryan Hardie|1997-03-17|29|SCO|ST|229|400|2029|right|188|239||65,70,57,64,29,62,67,61|66|1|0|0
John McAtee|1999-07-23|27|ENG|ST|229|800|2026|right|180|||72,69,58,66,27,69,64,67|68|1|0|0
Richard Taylor|2000-10-02|26|ENG|CB|229|375|2027|left|189|||49,30,58,48,68,68,63,67|64|0|0|0
Sam Tickle|2002-03-31|24|ENG|GK|230|1450|2028|right|188|||72,70,67,59,69,66,65,52|69|1|0|0
Cameron Pring|1998-01-22|28|ENG|LB|230|1600|2028|left|185|||85,49,65,63,65,70,64,74|70|1|0|0
Adam Randell|2000-10-01|26|ENG|CM|230|2400|2026|right|174|||71,62,71,76,66,59,58,81|71|1|0|0
Robert Atkinson|1998-07-13|28|ENG|RB|230|1600|2028|right|193|||68,46,61,67,73,77,79,77|70|1|0|0
Brian De Keersmaecker|2000-05-06|26|BEL|DM|230|3000|2029|right|182|242||60,55,73,62,74,64,73,75|71|0|0|0
Yū Hirakawa|2001-01-03|25|JPN|RW|230|1000|2029|right|172|||71,67,61,68,28,43,53,60|66|0|0|0
Joe Williams|1996-12-08|30|ENG|CM|230|650|2028|right|178|||67,65,69,76,63,51,64,76|69|1|0|0
Lorent Tolaj|2001-10-23|25|SUI|LW|230|1600|2027|right|183|||72,73,66,69,37,52,63,71|70|1|0|0
Scott Twine|1999-07-14|27|ENG|AM|230|2000|2027|right|174|||79,62,70,77,39,47,58,73|71|1|0|0
Sam Bell|2002-05-23|24|ENG|LW|230|4000|2026|right|178|||79,69,71,73,37,51,58,70|74|1|0|0
Jason Knight|2001-02-13|25|IRL|CM|230|7000|2026|right|173|||66,69,79,82,71,67,70,74|75|0|0|0
Tomi Horvat|1999-03-24|27|SVN|RW|230|1600|2029|left|175|||76,65,69,72,39,51,58,69|70|1|0|0
Luke McNally|1999-09-20|27|IRL|CB|230|1600|2029|right|193|||58,40,68,47,73,72,76,64|70|1|0|0
Rob Dickie|1996-03-03|30|ENG|RB|230|2400|2029|right|193|||72,50,70,77,75,79,77,75|74|1|0|0
Jed Wallace|1994-03-26|32|ENG|RW|230|1600|2027|right|179|||83,65,72,77,48,47,61,68|74|1|0|0
George Tanner|1999-11-16|27|ENG|LB|230|1600|2027|left|181|||69,48,66,76,69,69,73,72|70|1|0|0
Sam Greenwood|2002-01-26|24|ENG|AM|230|2000|2029|right|180|||66,61,69,73,37,47,52,70|68|0|0|0
Dom Ballard|2005-04-01|21|ENG|ST|230|12000|2026|right|178|||72,72,63,71,30,68,71,63|82|1|0|0
Seb Naylor|2005-09-10|21|ENG|CB|230|8000|2027|right|191|||53,32,54,59,74,73,79,64|79|1|0|0
Leo Pecover|2008-04-09|18|ENG|CM|230|8000|2026|left|182|||59,57,76,73,58,58,64,70|89|1|0|0
Elijah Morrison|2006-03-18|20|ENG|RB|230|6400|2027|right|183|||65,51,73,70,64,60,67,68|81|1|0|0
Lewis Thomas|1997-09-20|29|WAL|GK|230|475|2028|right|190|||68,67,73,70,69,69,68,52|69|1|0|0
Noah Eile|1999-06-08|27|SWE|CB|230|2000|2029|left|195|||59,35,71,66,73,66,81,69|71|1|0|0
Bradley Collins|1997-02-18|29|ENG|GK|230|950|2029|right|184|||71,76,75,59,65,68,62,47|71|1|0|0
Daniel Ezendu|2001-03-12|25|ITA|DM|230|1600|2026|right|186|||60,61,65,61,72,70,76,83|70|1|0|0
Elijah Adebayo|1998-01-07|28|ENG|ST|230|2800|2027|right|193|||76,71,56,69,30,78,81,69|72|1|0|0
Nathan Trott|1998-11-21|28|ENG|GK|231|1000|2028|left|188|||69,75,74,61,68,69,71,49|71|0|0|0
Will Fish|2003-02-17|23|ENG|CB|231|4800|2027|right|185|||71,45,68,56,70,75,75,71|77|1|0|0
Joel Bagan|2001-09-03|25|IRL|LB|231|1600|2027|left|183|||73,55,69,60,73,66,67,76|70|1|0|0
Gabriel Osho|1998-08-14|28|NGA|CB|231|3000|2028|right|185|||61,38,67,60,78,66,71,58|71|0|0|0
Krystian Bielik|1998-01-04|28|POL|DM|231|1600|2028|right|189|||60,55,67,64,71,71,88,73|70|1|0|0
Jack Moylan|2001-09-01|25|IRL|AM|231|2000|2028|right|186|||65,68,77,72,38,53,58,70|71|1|0|0
Yousef Salech|2002-01-17|24|DEN|ST|231|1800|2029|right|195|||68,64,60,66,33,75,78,66|68|0|0|0
Rubin Colwill|2002-04-27|24|WAL|AM|231|2000|2029|right|190|||64,61,64,80,32,55,68,65|70|0|0|0
Ollie Tanner|2002-05-13|24|ENG|RW|231|3200|2026|right|185|||69,73,62,78,29,51,66,67|72|1|0|0
Calum Chambers|1995-01-20|31|ENG|CB|231|800|2026|right|182|||63,39,64,58,79,70,63,58|71|1|0|0
David Turnbull|1999-07-10|27|SCO|CM|231|1600|2026|right|185|||57,61,73,71,71,68,70,78|70|1|0|0
Chris Willock|1998-01-31|28|ENG|LW|231|950|2026|right|178|||78,59,57,74,38,41,51,72|68|1|0|0
Alex Robertson|2003-04-17|23|AUS|CM|231|4000|2028|right|182|||63,59,77,69,63,62,68,79|75|1|0|0
Calum Scanlon|2005-02-14|21|ENG|LB|231|5600|2026|left|171|13||69,53,63,70,70,53,67,73|84|1|0|0
Harry Tyrer|2001-12-06|25|ENG|GK|231|350|2028|right|194|||70,63,66,60,70,65,60,46|67|1|0|0
Rob Tankiewicz|2009-06-12|17|WAL|DM|231|3200|2029|right|190|||45,49,64,52,57,65,73,73|86|1|0|0
Perry Ng|1996-06-24|30|SGP|RB|231|600|2026|left|180|||75,47,63,74,69,51,54,69|68|1|0|0
Isaak Davies|2001-09-25|25|WAL|LW|231|1000|2028|right|175|||74,63,59,73,32,41,49,66|68|0|0|0
Noah Anyadike|2011-05-19|15|WAL|CB|231|7200|2026|right|196|||56,33,54,49,64,77,76,62|87|1|0|0
Matthew Turner|2002-03-27|24|WAL|GK|231|1600|2027|right|191|||76,75,68,61,73,64,68,52|73|1|0|0
Cian Ashford|2004-09-24|22|WAL|CM|231|6000|2027|right|179|||71,67,72,73,62,55,74,75|80|1|0|0
Callum Robinson|1995-02-02|31|IRL|ST|231|800|2027|right|178|||73,70,63,76,32,72,65,65|71|1|0|0
Dylan Lawlor|2006-01-01|20|WAL|CB|231|1800|2027|right|188|||45,24,57,54,62,59,66,49|79|0|0|0
Troy Perrett|2006-10-28|20|WAL|CM|231|4000|2026|left|179|||57,51,67,67,63,56,66,70|78|1|0|0
Jake Davies|2001-03-07|25|WAL|DM|231|1600|2028|left|189|||54,63,72,67,71,71,76,69|70|1|0|0
Jac Thomas|2004-09-01|22|WAL|CB|231|4000|2026|right|190|||54,36,50,57,74,70,70,68|75|1|0|0
Kayne Ramsay|2000-10-10|26|ENG|RB|232|1200|2028|right|179|||72,54,63,71,71,59,67,68|69|1|0|0
Josh Edwards|2000-05-27|26|SCO|LB|232|2800|2028|left|183|||76,58,73,70,71,72,74,74|72|1|0|0
Reece Burke|1996-09-02|30|ENG|CB|232|650|2026|right|189|||57,43,63,58,75,68,69,59|69|1|0|0
Lloyd Jones|1995-10-07|31|ENG|CB|232|650|2026|right|191|||57,37,64,59,71,75,78,60|70|1|0|0
Conor Coventry|2000-03-25|26|IRL|DM|232|2000|2026|right|177|||62,59,66,75,76,66,69,68|70|0|0|0
Harvey Knibbs|1999-04-26|27|ENG|AM|232|1200|2028|right|174|||70,65,72,69,42,51,57,70|69|1|0|0
Karlan Grant|1997-09-18|29|ENG|ST|232|650|2026|right|183|||67,71,56,69,32,66,69,58|68|1|0|0
Miles Leaburn|2003-11-28|23|ENG|RW|232|4000|2027|right|198|||76,63,77,69,32,53,58,59|70|1|0|0
Arthur Okonkwo|2001-09-09|25|NGA|GK|232|1200|2026|right|199|239||69,70,73,65,75,68,60,41|71|1|0|0
Sonny Carey|2001-01-20|25|ENG|CM|232|1600|2026|right|184|||67,64,76,68,65,60,67,70|70|1|0|0
Nathaniel Chalobah|1994-12-12|32|ENG|DM|232|650|2028|right|187|||59,57,75,64,68,72,76,75|70|1|0|0
Amari'i Bell|1994-05-05|32|JAM|CB|232|800|2026|left|180|||53,40,71,60,78,68,67,61|71|0|0|0
Millenic Alli|2000-02-06|26|IRL|LW|232|1200|2026|right|176|||67,63,68,76,35,43,59,68|69|1|0|0
Danny McNamara|1998-12-27|27|IRL|LB|232|2000|2026|left|180|||74,55,66,69,71,64,73,77|71|1|0|0
Tiernan Brooks|2002-06-17|24|IRL|GK|232|550|2026|right|191|||70,69,66,66,66,61,65,46|70|1|0|0
Charlie Kelman|2001-11-02|25|USA|ST|232|950|2027|right|175|||74,73,52,64,29,59,62,60|68|1|0|0
Matt Godden|1991-07-29|35|ENG|ST|232|250|2027|right|178|||68,73,60,68,23,63,64,57|68|1|0|0
Will Mannion|1998-05-05|28|ENG|GK|232|725|2026|right|193|||70,70,70,62,75,72,70,50|70|1|0|0
Joe Rankin-Costello|1999-07-26|27|ENG|RB|232|1600|2027|left|183|||73,50,75,73,64,70,69,77|70|1|0|0
Collins Sichenje|2003-09-19|23|KEN|CB|232|3200|2028|right|189|||63,35,65,57,70,69,78,68|78|1|0|0
Rob Apter|2003-04-23|23|SCO|RW|232|3200|2027|right|175|||73,64,67,73,27,45,50,73|76|1|0|0
Alan Mwamba|2006-09-15|20|ENG|CM|232|4800|2027|right|185|||64,61,66,72,59,63,65,73|80|1|0|0
Micah Mbick|2006-11-08|20|ENG|ST|232|4000|2028|left|192|||67,64,54,58,23,65,78,61|78|1|0|0
Oliver Skipp|2000-09-16|26|ENG|DM|232|7000|2028|right|175|240||59,60,79,66,72,72,82,79|74|0|0|0
Junior Nkeng|2007-08-04|19|ESP|LB|232|6400|2027|left|178|||66,51,62,66,66,61,62,71|76|1|0|0
Tyler Bindon|2005-01-27|21|NZL|CB|232|3500|2027|right|190|17||60,34,60,52,68,65,67,64|80|0|0|0
George Wickens|2001-11-08|25|ENG|GK|233|350|2027|right|195|||64,66,68,61,63,72,65,47|67|1|0|0
Tendayi Darikwa|1991-12-13|35|ZIM|RB|233|250|2026|right|173|||58,47,71,78,74,53,57,64|68|1|0|0
Adam Reach|1993-02-03|33|ENG|LW|233|250|2026|left|185|||69,72,65,63,31,49,67,66|66|1|0|0
Andrei Coubiș|2003-09-29|23|ROU|CB|233|1200|2028|right|195|||53,31,62,50,61,73,71,61|69|0|0|0
Ryley Towler|2002-05-06|24|ENG|CB|233|1600|2027|left|186|||55,36,66,51,70,67,73,68|73|1|0|0
Reeco Hackett|1998-01-09|28|LCA|LW|233|1200|2027|right|191|||73,60,69,73,32,63,57,71|69|1|0|0
Tom Bayliss|1999-04-06|27|ENG|AM|233|800|2027|right|183|||68,66,65,72,39,61,60,69|68|1|0|0
Mason Melia|2007-09-22|19|IRL|RW|233|4000|2026|right|170|19||75,63,60,62,24,33,37,60|78|1|0|0
Mikkel Ladefoged|2003-06-09|23|DEN|ST|233|500|2028|right|202|||51,64,57,59,14,63,65,47|70|0|0|0
Conor McGrandles|1995-09-24|31|SCO|CM|233|550|2027|right|185|||62,55,74,67,69,55,73,73|69|1|0|0
Sonny Bradley|1991-09-13|35|ENG|CB|233|200|2027|right|196|||49,39,62,56,68,78,72,59|67|1|0|0
Dom Jefferies|2002-05-22|24|WAL|CM|233|1600|2028|right|179|||69,59,68,70,65,59,70,76|76|1|0|0
Rob Street|2001-09-26|25|ENG|ST|233|650|2027|right|189|||62,70,54,67,20,74,67,64|67|1|0|0
Ben House|1999-07-05|27|SCO|ST|233|650|2028|right|175|||70,71,56,59,16,67,67,62|67|1|0|0
Tanto Olaofe|1999-11-21|27|ENG|ST|233|1200|2029|right|181|232||74,73,63,62,31,63,65,63|69|1|0|0
Callum Elder|1995-01-27|31|AUS|LB|233|400|2027|left|180|||66,50,66,67,66,60,75,71|67|0|0|0
Jamie Pardington|2000-07-20|26|ENG|GK|233|800|2028|right|196|||72,66,69,59,74,71,69,48|69|1|0|0
Tom Hamer|1999-10-01|27|ENG|RB|233|800|2029|right|187|||66,44,71,71,66,70,69,71|68|1|0|0
Josh Honohan|2001-03-28|25|IRL|LB|233|250|2029|right|178|||62,53,61,68,64,61,60,74|64|0|0|0
Deji Elerewe|2003-09-14|23|ENG|CB|233|1200|2026|right|195|||52,33,59,49,69,67,67,56|73|1|0|0
Yunus Konak|2006-01-10|20|TUR|DM|233|3500|2028|right|181|3||50,52,57,52,68,64,68,61|78|0|0|0
Chiedozie Ogbene|1997-05-01|29|IRL|RW|233|4000|2027|right|181|11||76,72,72,73,32,46,56,71|72|0|0|0
Daniel Oyegoke|2003-01-03|23|ENG|RB|233|1000|2027|right|188|||66,48,58,61,65,66,58,64|68|0|0|0
Freddie Draper|2004-07-28|22|ENG|RW|233|2400|2026|right|188|||70,61,66,66,34,56,61,67|80|1|0|0
Charlie Parks|2001-04-16|25|ENG|CB|233|475|2027|right|191|||61,34,52,51,70,72,66,59|66|1|0|0
Joe Gauci|2000-07-04|26|AUS|GK|233|1200|2029|right|194|1||73,69,72,60,77,67,67,54|71|0|0|0
Lukas Jensen|1999-03-18|27|DEN|GK|234|1200|2029|right|198|||76,68,71,62,71,70,64,48|71|1|0|0
Jordi Osei-Tutu|1998-10-02|28|ENG|RB|234|1600|2027|right|176|||76,49,56,69,73,59,64,79|70|1|0|0
Zak Sturge|2004-06-15|22|ENG|LB|234|6000|2027|left|188|||66,50,69,67,75,74,69,73|84|1|0|0
Tristan Crama|2001-11-08|25|FRA|CB|234|1200|2027|right|192|||57,37,59,54,70,69,82,61|69|1|0|0
Jake Cooper|1995-02-03|31|ENG|CB|234|650|2027|right|199|||59,41,63,58,75,73,68,68|70|1|0|0
Caleb Taylor|2003-01-14|23|ENG|CB|234|8000|2026|right|196|||60,43,73,62,72,81,78,70|76|1|0|0
Taïryk Arconte|2003-11-12|23|GLP|RW|234|4800|2027|right|181|||82,64,64,74,37,43,60,73|76|1|0|0
Mathis Servais|2004-11-23|22|BEL|AM|234|4000|2030|left|183|||74,64,67,73,39,49,54,70|79|0|0|0
Camiel Neghli|2001-11-06|25|ALG|RW|234|800|2026|left|179|||72,65,58,68,30,40,53,68|66|0|0|0
Romain Esse|2005-05-13|21|ENG|RW|234|10000|2029|left|175|7||74,67,58,73,26,42,52,69|80|0|0|0
Elkan Baggott|2002-10-23|24|IDN|CB|234|4000|2026|right|196|||61,39,65,67,74,77,73,69|75|1|0|0
Lyndon Dykes|1995-10-07|31|SCO|ST|234|800|2027|right|188|||63,72,65,74,22,68,71,58|69|0|0|0
Max Crocombe|1993-08-12|33|NZL|GK|234|1000|2027|right|194|||72,67,77,70,79,77,67,52|73|0|0|0
Daniel Kelly|2005-10-03|21|SCO|CM|234|7200|2026|right|180|||71,57,75,69,60,58,60,74|77|1|0|0
Mark Sykes|1997-08-04|29|IRL|RW|234|1800|2029|right|182|||78,73,67,72,38,54,59,73|72|0|0|0
Ryan Leonard|1992-05-24|34|ENG|RB|234|950|2027|left|185|||66,59,73,77,77,73,70,71|73|1|0|0
Josh Coburn|2002-12-06|24|ENG|ST|234|2000|2027|right|190|||67,67,58,66,24,79,82,77|73|1|0|0
Massimo Luongo|1992-09-25|34|AUS|CM|234|350|2026|right|176|||57,64,77,70,58,48,61,71|68|0|0|0
Kyrell Lisbie|2003-12-01|23|ENG|LW|234|6400|2028|right|180|||80,57,74,78,30,50,61,71|78|1|0|0
Danny Batth|1990-09-21|36|ENG|CB|234|275|2029|left|190|||54,33,64,59,75,61,68,60|68|1|0|0
Casper De Norre|1997-02-07|29|BEL|CM|234|2000|2027|right|175|||77,63,73,77,69,64,75,72|72|1|0|0
Luke Cundle|2002-04-26|24|ENG|CM|234|3200|2028|right|170|||65,67,72,76,62,47,66,77|72|0|0|0
Zak Lovelace|2006-01-23|20|ENG|LW|234|500|2026|right|182|||63,50,57,54,27,40,50,55|72|0|0|0
George Evans|2005-05-16|21|ENG|GK|234|2400|2026|left|187|||74,73,67,67,70,71,67,59|78|1|0|0
Alfie Doughty|1999-12-21|27|ENG|LW|234|2000|2027|left|183|||76,58,71,75,37,63,68,68|71|1|0|0
Derek Mazou-Sacko|2004-10-06|22|FRA|CM|234|8000|2028|right|186|||63,56,78,72,63,63,79,75|75|1|0|0
Nicolas Schmid|1997-02-22|29|AUT|GK|235|2000|2028|right|195|||75,68,75,63,71,80,73,49|73|0|0|0
Connor Ogilvie|1996-02-14|30|ENG|LB|235|600|2028|left|184|||71,46,72,70,68,59,71,64|68|1|0|0
Regan Poole|1998-06-18|28|WAL|RB|235|1200|2028|right|180|||74,50,62,70,75,51,62,68|69|1|0|0
Conor Shaughnessy|1996-06-30|30|IRL|CB|235|1200|2026|right|191|||59,38,55,56,76,73,76,59|71|1|0|0
Marlon Pack|1991-03-25|35|ENG|CM|235|800|2027|right|188|||63,63,85,66,64,61,76,66|72|1|0|0
John Swift|1995-06-23|31|ENG|CM|235|400|2028|right|182|||64,63,74,68,58,58,69,73|68|1|0|0
Colby Bishop|1996-11-04|30|ENG|LW|235|950|2027|left|180|||74,69,65,71,35,46,58,70|70|1|0|0
Adrian Segečić|2004-06-01|22|CRO|RW|235|4500|2027|left|173|||74,56,61,76,28,40,47,74|78|0|0|0
Abu Kamara|2003-07-21|23|ENG|RW|235|2500|2027|left|183|||73,65,61,68,31,48,56,61|73|0|0|0
Franco Umeh|2005-02-26|21|IRL|LW|235|12000|2028|left|176|||74,71,67,77,32,51,51,65|83|1|0|0
Tyrese Shade|2000-06-09|26|SKN|LW|235|800|2027|right|183|||65,70,66,70,29,48,64,70|68|1|0|0
Márk Kosznovszky|2002-04-17|24|HUN|CM|235|3200|2028|right|179|||66,70,71,74,63,58,71,82|74|1|0|0
Rocco Shein|2003-07-14|23|EST|CM|235|2300|2028|right|185|||57,62,69,73,58,60,73,68|72|0|0|0
Thomas Waddingham|2005-04-05|21|AUS|ST|235|4800|2027|left|181|||66,74,56,67,25,52,64,68|81|1|0|0
Keshi Anderson|1995-04-06|31|ENG|LW|235|1200|2027|right|175|||82,66,71,72,33,49,59,73|72|1|0|0
Zak Swanson|2000-09-28|26|ENG|RB|235|2400|2028|right|189|||70,51,64,74,73,67,63,77|71|1|0|0
Terry Devlin|2003-11-06|23|NIR|RB|235|4000|2027|right|180|||70,46,66,70,71,70,68,76|74|0|0|0
Ryan Kavuma-McQueen|2009-01-01|17|ENG|RW|235|3200|2027|left|179|5||73,62,52,60,20,37,46,63|86|1|0|0
Odin Bailey|1999-12-08|27|ENG|AM|235|1600|2027|left|178|||74,68,69,71,35,56,60,72|70|1|0|0
Marezi|2003-08-04|23|SRB|ST|235|2500|2027|right|194|||71,67,58,65,29,65,71,65|71|0|0|0
Ben Killip|1995-11-24|31|ENG|GK|235|525|2027|right|188|||71,74,74,66,66,69,67,59|71|1|0|0
Daniel Bielica|1999-04-30|27|POL|GK|235|800|2026|right|191|||68,70,68,71,73,69,59,52|69|0|0|0
Eoin Kenny|2005-12-30|20|NIR|RW|235|4000|2027|right|178|||78,58,53,65,29,41,42,63|77|1|0|0
Harvey Blair|2003-09-14|23|ENG|RW|235|2000|2027|right|178|||69,63,69,69,36,49,57,68|73|1|0|0
Ebou Adams|1996-01-15|30|GAM|DM|235|650|2029|right|178|||61,57,63,62,75,69,76,72|69|1|0|0
Madiodio Dia|2004-01-15|22|SEN|CB|235|6000|2027|right|192|||60,38,68,59,67,78,81,63|81|1|0|0
Daniel Iversen|1997-07-19|29|DEN|GK|236|2500|2028|right|193|||75,66,77,68,76,76,69,53|73|0|0|0
Pol Valentín|1997-02-21|29|ESP|RB|236|1200|2027|right|181|||67,58,70,69,72,63,72,75|70|1|0|0
Andrija Vukčević|1996-10-11|30|MNE|LB|236|500|2027|left|180|||75,51,67,74,61,66,65,72|68|0|0|0
Harry Clarke|2001-03-02|25|ENG|RB|236|4000|2027|right|180|||77,54,67,70,77,60,66,76|73|0|0|0
Greg Docherty|1996-09-10|30|SCO|CM|236|1200|2027|right|177|||74,68,75,73,67,55,66,71|71|1|0|0
Liam Lindsay|1995-10-12|31|SCO|CB|236|400|2029|right|193|||58,33,60,58,71,66,77,67|68|1|0|0
Alfie Devine|2004-08-01|22|ENG|AM|236|4500|2028|right|182|||71,70,71,67,41,60,55,64|77|0|0|0
Ali McCann|1999-12-04|27|NIR|CM|236|2200|2028|right|176|||62,60,76,73,68,61,64,74|71|0|0|0
Jusef Erabi|2003-06-08|23|SWE|ST|236|2000|2028|right|183|316||66,70,59,60,26,67,59,57|75|0|0|0
Callum Lang|1998-09-08|28|ENG|RW|236|1200|2027|right|180|||75,63,63,74,42,45,61,71|69|1|0|0
Thierry Small|2004-08-01|22|ENG|LB|236|6000|2028|left|177|||76,55,71,74,66,64,63,72|74|1|0|0
Caleb Wiley|2004-12-22|22|USA|LB|236|8000|2029|left|180|5||72,58,65,71,71,63,67,72|80|0|0|0
Jordan Storey|1997-09-02|29|ENG|CB|236|800|2026|right|188|||62,33,60,61,72,72,73,58|69|1|0|0
Jordan Thompson|1997-01-03|29|NIR|CM|236|700|2026|left|175|||67,58,74,73,55,56,62,68|67|0|0|0
Andrew Hughes|1992-06-05|34|WAL|RB|236|475|2029|right|183|||65,56,69,74,74,72,70,65|70|1|0|0
Stanley Mills|2003-10-25|23|ENG|RW|236|4000|2028|left|180|||77,64,56,79,40,48,56,69|76|1|0|0
Lewis Gibson|2000-07-19|26|ENG|CB|236|1600|2026|left|185|||63,41,56,60,75,66,74,64|70|1|0|0
Liam Gibbs|2002-12-16|24|ENG|CM|236|2000|2027|right|178|30||72,56,75,71,60,52,63,77|76|1|0|0
Lee Nicholls|1992-10-05|34|ENG|GK|236|325|2026|right|196|||71,70,69,69,68,68,58,43|70|1|0|0
Andrew Moran|2003-10-15|23|IRL|AM|236|1500|2028|right|177|||67,61,67,69,29,45,54,60|72|0|0|0
Odel Offiah|2002-10-26|24|ENG|CB|236|1800|2028|right|187|||55,36,63,52,70,75,70,69|70|0|0|0
Léo Leroy|2000-02-14|26|FRA|CM|236|2500|2027|right|187|||61,65,72,72,63,61,75,74|69|0|0|0
George Gryba|2002-03-06|24|ENG|LW|236|950|2027|left|173|||75,66,60,67,36,43,45,56|69|1|0|0
Delano Burgzorg|1998-11-07|28|NED|LW|236|1600|2027|right|186|24||75,64,74,71,34,48,56,68|70|1|0|0
Cathal O'Sullivan|2007-03-05|19|IRL|LW|236|6400|2029|right|174|||71,57,62,69,28,43,37,66|79|1|0|0
Brad Potts|1994-07-03|32|ENG|DM|236|475|2028|right|188|||63,58,67,73,69,65,74,76|69|1|0|0
Kealey Adamson|2003-03-09|23|AUS|RB|237|2000|2028|right|185|||72,55,59,67,68,68,66,71|72|1|0|0
Jimmy Dunne|1997-10-19|29|IRL|RB|237|5000|2027|right|183|||80,63,71,69,77,64,78,78|75|0|0|0
Liam Morrison|2003-04-07|23|SCO|CB|237|1000|2027|right|183|||51,37,55,49,66,70,61,57|73|0|0|0
Ronnie Edwards|2003-03-28|23|ENG|CB|237|3800|2026|right|180|||59,32,64,56,70,70,72,58|73|0|0|0
Jake Clarke-Salter|1997-09-22|29|ENG|CB|237|800|2027|left|188|||59,34,63,59,73,66,71,75|69|1|0|0
Karamoko Dembélé|2003-02-22|23|ENG|AM|237|2400|2028|left|168|||70,67,69,72,40,37,49,62|79|1|0|0
Ilias Chair|1997-10-30|29|MAR|AM|237|800|2026|right|164|||73,69,72,68,34,42,57,68|69|1|0|0
Paul Smyth|1997-09-10|29|NIR|RW|237|800|2027|right|173|||81,63,62,66,32,54,53,65|68|0|0|0
Boy Kemper|1999-06-21|27|NED|LB|237|1000|2026|left|185|||69,50,71,75,64,64,65,68|68|0|0|0
Calum Ward|2000-10-17|26|ENG|GK|237|800|2026|right|188|||72,58,73,63,70,69,56,49|68|0|0|0
Kōki Saitō|2001-08-10|25|JPN|LW|237|3200|2026|right|170|||75,68,68,78,40,49,46,69|72|0|0|0
Alfie Lloyd|2003-04-30|23|ENG|LW|237|4000|2029|right|180|||76,62,66,74,33,55,55,66|77|1|0|0
Rumarn Burrell|2000-12-16|26|JAM|ST|237|6000|2029|right|180|||78,75,66,74,47,70,80,73|75|0|0|0
Kwame Poku|2001-08-11|25|GHA|DM|237|950|2028|left|179|||69,54,71,62,67,63,69,76|68|1|0|0
Glen Kamara|1995-10-28|31|FIN|CM|237|2000|2027|right|181|||66,65,80,75,68,63,69,78|74|0|0|0
Dennis Cirkin|2002-04-06|24|LAT|LB|237|6000|2026|left|182|||79,58,68,76,70,63,71,78|76|0|0|0
Harvey Vale|2003-09-11|23|IRL|RW|237|1500|2027|left|180|||70,58,69,67,37,49,52,62|73|0|0|0
Richard Kone|2003-07-15|23|CIV|ST|237|3200|2028|right|185|||77,68,61,68,32,68,69,66|76|1|0|0
Nicolas Madsen|2000-03-17|26|DEN|CM|237|3500|2028|right|194|||71,63,78,75,71,65,69,74|73|0|0|0
Justin Obikwu|2004-02-08|22|TRI|ST|237|8000|2027|right|194|||73,74,64,61,30,69,83,62|79|1|0|0
Rayan Kolli|2005-02-10|21|ALG|ST|237|7200|2026|right|180|||69,72,60,72,25,60,64,71|79|1|0|0
Amadou Mbengue|1998-11-03|28|SEN|CB|237|1600|2027|right|180|||62,42,67,61,77,64,67,61|70|1|0|0
Matteo Salamon|2007-04-22|19|ENG|GK|237|725|2027|right|0|||63,67,64,60,59,63,63,34|78|1|0|0
Jonathan Varane|2001-09-09|25|MTQ|CM|237|1200|2027|right|190|||60,54,74,67,66,62,67,77|69|1|0|0
Tariq Lamptey|2000-09-30|26|GHA|RB|237|3000|2026|right|163|||80,52,63,72,71,60,60,73|71|0|0|0
Michael Cooper|1999-10-08|27|ENG|GK|238|2400|2026|left|185|||74,77,73,70,67,78,72,54|73|1|0|0
Matt Doherty|1992-01-16|34|IRL|RB|238|1000|2029|right|186|||72,53,69,72,69,64,69,77|70|0|0|0
Sam McCallum|2000-09-02|26|ENG|LB|238|2800|2027|left|177|||76,57,71,77,70,69,72,73|72|1|0|0
Ollie Arblaster|2004-01-08|22|ENG|CM|238|8000|2027|right|175|||66,63,75,78,65,48,68,74|81|1|0|0
Japhet Tanganga|1999-03-31|27|ENG|CB|238|2000|2026|right|184|||55,38,61,46,78,69,73,69|71|1|0|0
Joe Rothwell|1995-01-11|31|ENG|CM|238|2500|2026|right|185|||68,70,73,79,64,73,74,82|73|0|0|0
Hamza Choudhury|1997-10-01|29|BAN|DM|238|4000|2026|right|178|||62,62,77,71,74,85,79,75|75|0|0|0
Tom Cannon|2002-12-28|23|IRL|ST|238|8000|2028|right|180|||78,72,56,74,24,64,70,65|79|0|0|0
Jordan Ayew|1991-09-11|35|GHA|ST|238|1800|2028|right|182|||76,76,70,73,30,74,75,64|75|0|0|0
Harrison Burrows|2002-01-12|24|ENG|LB|238|5600|2027|left|180|||75,50,73,72,73,73,67,78|75|1|0|0
Liam Kitching|1999-09-25|27|IRL|CB|238|4800|2028|right|191|6||59,40,66,58,78,74,83,69|74|1|0|0
Jamie Shackleton|1999-10-08|27|ENG|CM|238|2800|2026|right|175|||70,69,73,75,68,51,66,80|72|1|0|0
Adam Davies|1992-07-17|34|WAL|GK|238|200|2026|right|191|||72,68,66,68,72,74,67,53|70|0|0|0
Tahith Chong|1999-12-04|27|CUW|AM|238|6000|2028|left|185|||75,75,74,73,49,54,65,73|73|0|0|0
Ben Brereton Díaz|1999-04-18|27|CHI|ST|238|5000|2027|right|185|23||71,78,60,72,26,71,73,69|73|0|0|0
Tyrese Campbell|1999-12-28|26|ENG|ST|238|2400|2027|left|183|||72,71,71,73,26,68,74,73|71|1|0|0
Ryan Oné|2006-06-26|20|SCO|ST|238|9600|2028|right|187|||72,68,52,76,30,68,75,63|81|1|0|0
Rhys Norrington-Davies|1999-04-22|27|WAL|LB|238|2500|2026|left|181|||71,44,67,67,75,60,58,71|70|0|0|0
Jamal Baptiste|2003-11-11|23|ENG|CB|238|6400|2026|right|185|||64,40,60,62,75,75,73,63|76|1|0|0
Femi Seriki|2002-04-28|24|ENG|RB|238|4000|2026|right|183|||74,57,69,66,75,63,63,77|76|1|0|0
Sydie Peck|2004-09-13|22|ENG|CM|238|12000|2027|right|173|||67,64,79,80,67,60,59,71|82|1|0|0
Jaïro Riedewald|1996-09-09|30|NED|DM|238|1200|2027|left|182|||59,57,73,65,69,75,72,67|69|0|0|0
Patrick Bamford|1993-09-05|33|ENG|ST|238|600|2026|left|185|||72,73,65,68,35,72,75,65|71|1|0|0
Billy Blacker|2006-05-25|20|ENG|LW|238|9600|2028|right|169|||71,65,67,73,30,39,47,68|75|1|0|0
Benjamin Grainger|2001-09-27|25|ENG|GK|238|400|2027|right|184|||70,71,70,61,59,60,59,56|67|1|0|0
Dovydas Sasnauskas|2007-02-16|19|LTU|CB|238|9600|2026|right|195|||52,32,60,51,71,75,77,57|84|1|0|0
Jacques Ekomié|2003-08-19|23|GAB|LB|239|9000|2026|left|179|||70,51,80,75,68,62,72,80|77|0|0|0
Max Cleworth|2002-08-09|24|ENG|CB|239|2400|2028|left|191|||58,37,53,60,72,73,80,67|73|1|0|0
Dominic Hyam|1995-12-20|31|SCO|CB|239|400|2026|left|188|||49,37,63,60,68,70,86,65|68|1|0|0
Joe Worrall|1997-01-10|29|ENG|CB|239|2000|2027|right|193|||53,33,68,56,74,78,73,66|71|0|0|0
Ben Whiteman|1996-06-17|30|ENG|DM|239|1200|2027|right|185|||65,66,67,73,68,66,80,81|71|1|0|0
Josh Windass|1994-01-09|32|ENG|AM|239|475|2026|right|176|||65,66,72,73,38,44,64,62|69|1|0|0
Issa Kaboré|2001-05-12|25|BFA|RB|239|4000|2027|right|180|||76,51,69,72,77,67,64,78|74|0|0|0
Liberato Cacace|2000-09-27|26|NZL|LB|239|2500|2027|left|183|||69,57,74,71,69,66,66,79|71|0|0|0
George Thomason|2001-01-12|25|ENG|CM|239|950|2028|right|177|||65,64,71,62,70,53,58,80|68|1|0|0
George Dobson|1997-11-15|29|ENG|DM|239|800|2027|right|185|||60,52,69,61,70,72,78,71|69|1|0|0
Callum O'Hare|1998-05-01|28|ENG|AM|239|1600|2026|right|176|||70,62,71,77,40,48,55,67|70|1|0|0
Ben Sheaf|1998-02-05|28|ENG|DM|239|1600|2028|right|185|||57,56,74,71,68,65,70,74|70|1|0|0
Kieffer Moore|1992-08-08|34|WAL|ST|239|1300|2027|right|196|||68,78,63,66,35,77,77,65|73|0|0|0
Oliver Rathbone|1996-10-10|30|ENG|CM|239|950|2026|right|170|||63,60,73,76,63,54,71,78|70|1|0|0
Danny Ward|1993-06-22|33|WAL|GK|239|600|2026|right|191|||72,76,73,69,73,70,63,52|73|0|0|0
Anthony Patterson|2000-05-10|26|ENG|GK|239|550|2027|right|189|||65,74,70,63,64,68,62,49|68|1|0|0
Sebastian Revan|2003-07-14|23|ENG|LB|239|3200|2026|left|181|||66,51,67,70,69,65,69,77|76|1|0|0
Callum Burton|1996-08-15|30|ENG|GK|239|400|2028|right|188|||70,70,68,67,78,71,58,47|70|1|0|0
Zak Vyner|1997-05-14|29|KEN|CB|239|650|2028|right|187|||55,39,60,55,72,71,71,65|68|1|0|0
Lewis O'Brien|1998-10-14|28|ENG|CM|239|4000|2027|left|173|||72,66,74,75,70,59,61,81|73|0|0|0
Sam Smith|1998-03-08|28|ENG|RW|239|1600|2028|right|185|||72,74,71,68,39,50,57,74|70|1|0|0
Danny Imray|2003-07-27|23|ENG|RB|239|2000|2027|right|178|||75,60,65,60,65,56,66,75|71|1|0|0
Nathan Broadhead|1998-04-05|28|WAL|LW|239|7000|2028|right|178|||79,70,72,75,38,45,55,76|74|0|0|0
Aaron James|2005-06-30|21|ENG|CB|239|8000|2026|left|187|||61,40,62,57,70,76,75,71|77|1|0|0
Matty James|1991-07-22|35|ENG|CM|239|650|2026|right|181|||64,69,73,84,65,60,66,68|71|1|0|0
Ryan Longman|2000-11-06|26|ENG|RW|239|1600|2027|right|180|||75,68,63,73,41,56,54,68|70|1|0|0
Jakub Stolarczyk|2000-12-19|26|POL|GK|240|300|2026|right|194|||69,59,70,57,67,59,61,56|65|0|0|0
Jayden Joseph|2006-04-29|20|ENG|LB|240|1200|2026|left|185|||58,42,64,50,57,62,53,63|75|1|0|0
Caleb Okoli|2001-07-13|25|ITA|CB|240|8000|2028|right|191|||61,42,69,60,74,79,83,74|74|0|0|0
John Lundstram|1994-02-18|32|ENG|DM|240|2000|2027|right|181|||60,63,87,70,68,61,83,77|74|0|0|0
Wes Burns|1994-11-23|32|WAL|RW|240|1200|2028|right|173|||73,71,72,74,38,44,54,64|71|0|0|0
Conor Chaplin|1997-02-16|29|ENG|ST|240|4000|2028|left|168|||74,77,78,76,35,70,71,74|75|0|0|0
Liam Cullen|1999-04-23|27|WAL|AM|240|3200|2027|left|178|||71,75,74,76,33,51,57,60|73|0|0|0
Will Smallbone|2000-02-21|26|IRL|CM|240|3500|2026|right|183|||71,64,76,74,67,64,74,76|73|0|0|0
Bobby De Cordova-Reid|1993-02-02|33|JAM|AM|240|700|2026|right|170|||62,63,76,79,40,52,47,62|71|0|0|0
Harry Souttar|1998-10-22|28|AUS|CB|240|6000|2027|right|200|||63,45,66,57,72,93,76,68|74|0|0|0
Warren O'Hora|1999-04-19|27|IRL|CB|240|550|2026|right|183|||50,33,56,52,67,72,65,61|64|0|0|0
Christian McFarlane|2007-01-25|19|ENG|LB|240|2250|2027|left|172|14||72,44,50,62,59,44,47,62|78|1|0|0
Franco Ravizzoli|1997-07-09|29|ARG|GK|240|75|2029|right|188|||68,62,60,52,54,62,53,37|61|1|0|0
Tommy Watson|2006-04-08|20|ENG|LW|240|7000|2028|right|190|4||65,66,64,71,35,59,70,67|78|0|0|0
Ilari Kangasniemi|2007-04-22|19|FIN|CB|240|950|2027|right|199|||41,29,51,39,53,78,68,44|70|1|0|0
Louis Page|2008-07-10|18|ENG|CM|240|650|2027|right|183|||51,52,59,51,53,41,55,60|80|1|0|0
Woyo Coulibaly|1999-05-26|27|MLI|RB|240|2000|2028|right|185|||73,46,63,67,73,71,68,76|70|0|0|0
Kamari Doyle|2005-08-01|21|ENG|AM|240|1600|2028|right|182|4||58,60,71,58,28,48,55,58|77|1|0|0
Alex McCarthy|1989-12-03|37|ENG|GK|240|300|2029|right|193|||71,77,67,61,70,70,66,54|70|0|0|0
Olabade Aluko|2006-10-01|20|ENG|RB|240|950|2029|right|182|||60,42,56,54,62,51,56,61|74|1|0|0
Luke Thomas|2001-06-10|25|ENG|LB|240|6000|2028|left|181|||78,52,69,79,69,62,69,79|73|0|0|0
Will Alves|2005-05-04|21|ENG|AM|240|1600|2027|right|169|||65,60,67,63,34,35,45,55|71|1|0|0
Joe Lumley|1995-02-15|31|ENG|GK|241|450|2026|right|190|||68,73,70,58,71,70,58,50|69|0|0|0
Liam Palmer|1991-09-19|35|SCO|RB|241|200|2028|left|188|||66,52,69,65,66,66,69,74|67|1|0|0
Ricardo Santos|1995-06-18|31|CPV|CB|241|325|2026|right|196|||63,38,56,59,67,75,71,71|67|1|0|0
Di'Shon Bernard|2000-10-14|26|JAM|CB|241|800|2028|right|189|||58,29,65,51,68,74,73,59|68|1|0|0
Yan Valery|1999-02-22|27|TUN|RB|241|1500|2026|right|185|||77,50,71,68,67,66,63,72|70|0|0|0
Callum Slattery|1999-02-08|27|ENG|CM|241|700|2028|right|180|||58,58,72,69,69,50,61,78|68|0|0|0
Jamal Lowe|1994-07-21|32|JAM|ST|241|475|2029|right|183|||67,72,70,73,37,63,66,56|69|1|0|0
Louie Barry|2003-06-21|23|ENG|LW|241|2000|2028|right|174|||71,67,60,70,35,47,52,64|72|1|0|0
Ashley Maynard-Brewer|1999-06-25|27|AUS|GK|241|300|2028|right|187|||67,64,67,55,57,65,55,44|64|0|0|0
Sean Fusire|2005-05-31|21|ZIM|RB|241|5600|2029|right|181|||69,39,70,67,71,54,64,70|79|1|0|0
Billy Mitchell|2001-04-07|25|ENG|DM|241|950|2027|right|178|||61,53,63,70,76,60,62,67|68|1|0|0
Jaden Heskey|2005-12-17|21|ENG|CM|241|4800|2026|left|180|14||65,56,73,72,60,42,54,72|76|1|0|0
Will Grainger|2008-11-20|18|WAL|ST|241|2400|2026|right|173|||69,60,52,65,19,44,48,52|83|1|0|0
Kieran Morrison|2006-11-09|20|NIR|RW|241|4000|2026|left|173|13||65,59,64,69,29,39,49,63|77|1|0|0
Gabriel Otegbayo|2005-02-11|21|IRL|CB|241|4800|2029|right|188|||58,34,48,55,71,69,73,68|79|1|0|0
Jordi Liongola|2000-05-17|26|BDI|RW|241|1500|2028|right|185|||80,63,60,70,34,52,61,62|69|0|0|0
Connal Trueman|1996-03-26|30|ENG|GK|241|200|2027|right|186|||63,67,70,68,60,66,64,39|66|1|0|0
George Brown|2006-05-28|20|ENG|ST|241|3200|2027|left|0|||65,64,53,63,21,65,59,58|77|1|0|0
Reece James|1993-11-07|33|ENG|LB|241|400|2027|left|182|||63,53,73,69,70,58,72,72|69|1|0|0
Jarvis Thornton|2006-01-10|20|ENG|CM|241|4800|2026|right|177|||64,58,67,68,63,48,59,68|75|1|0|0
Devlan Moses|2005-09-26|21|NIR|ST|241|5600|2028|right|180|||63,73,59,70,15,66,64,69|82|1|0|0
Davis Keillor-Dunn|1997-11-02|29|ENG|AM|241|550|2027|right|180|239||66,64,71,67,34,53,55,69|67|1|0|0
Jamie Cumming|1999-09-04|27|ENG|GK|242|400|2026|right|189|||71,61,69,60,71,63,66,52|67|1|0|0
Ciaron Brown|1998-01-14|28|NIR|CB|242|1500|2026|left|185|||65,38,62,55,71,74,75,66|70|0|0|0
Frankie Kent|1995-11-21|31|ENG|CB|242|400|2027|right|188|||57,36,55,56,74,70,62,57|67|0|0|0
Michał Helik|1995-09-09|31|POL|CB|242|275|2027|right|191|||56,37,62,55,69,69,69,57|66|1|0|0
Jeon Jin-woo|1999-09-09|27|KOR|RW|242|700|2028|right|182|||74,62,71,67,35,39,44,62|67|0|0|0
Cameron Brannagan|1996-05-09|30|ENG|CM|242|950|2026|right|180|||59,55,77,75,70,59,67,66|70|1|0|0
Mark Harris|1998-12-29|27|WAL|ST|242|600|2026|right|182|||61,68,64,69,32,65,68,67|66|0|0|0
Aidomo Emakhu|2003-10-26|23|IRL|ST|242|1600|2027|right|180|||69,70,55,67,25,56,65,61|75|1|0|0
Tyler Goodrham|2003-08-07|23|IRL|AM|242|2400|2027|right|180|||70,61,67,74,38,53,66,69|77|1|0|0
Ruben Roosken|2000-03-02|26|NED|LB|242|700|2027|left|183|||71,52,65,61,69,59,69,66|67|0|0|0
Simon Eastwood|1989-06-26|37|ENG|GK|242|125|2026|right|188|||69,63,70,64,66,67,67,51|67|1|0|0
Brodie Spencer|2004-05-06|22|NIR|RB|242|1500|2027|right|182|||65,37,56,66,64,62,63,71|71|0|0|0
Gatlin O'Donkor|2004-10-14|22|ENG|RW|242|4800|2026|right|183|||71,67,77,67,32,50,53,66|77|1|0|0
Luka Lynch|2007-01-11|19|ENG|LW|242|3200|2027|right|176|1||67,51,64,67,33,47,48,65|74|1|0|0
Greg Leigh|1994-09-30|32|JAM|LB|242|150|2026|left|180|||73,52,63,67,62,64,65,70|66|0|0|0
Siriki Dembélé|1996-09-07|30|CIV|LW|242|950|2029|right|173|||73,66,72,69,39,54,61,72|70|1|0|0
James Golding|2004-08-10|22|IRL|CB|242|3200|2027|right|188|||64,38,56,55,70,67,67,66|70|1|0|0
Jack Currie|2002-10-25|24|ENG|CB|242|2000|2028|right|175|||61,33,59,52,75,61,77,62|70|1|0|0
Peter Kioso|1999-08-15|27|COD|LB|242|1200|2027|left|183|||74,56,69,65,68,67,72,70|69|1|0|0
Louie Sibley|2001-09-13|25|ENG|DM|242|650|2027|right|180|||57,53,60,67,75,59,71,70|67|1|0|0
Monty Marriott|2003-06-18|23|ENG|GK|242|1125|2027|left|0|||63,72,66,61,68,64,64,43|73|1|0|0
Mo Missanga|2004-11-17|22|ENG|ST|242|3200|2028|right|190|||69,69,55,63,19,64,72,63|77|1|0|0
Nico Ratti|1993-09-18|33|ARG|GK|243|150|2029|right|178|||69,69,68,61,60,65,62,48|67|1|0|0
Juan Sebastián|2002-02-07|24|ESP|RB|243|950|2029|right|187|||67,49,64,62,68,67,69,71|73|1|0|0
Lautaro Spatz|2001-10-19|25|ARG|CB|243|650|2028|right|185|||60,28,56,54,72,61,73,59|67|1|0|0
Gael Alonso|2002-07-22|24|ESP|CB|243|800|2028|right|182|||62,34,54,52,69,66,67,57|70|1|0|0
Marc Bombardó|2005-11-23|21|ESP|CB|243|2800|2029|right|182|||62,33,63,57,67,62,65,65|74|1|0|0
Álex Calvo|2004-02-20|22|ESP|RW|243|1200|2028|right|170|||70,53,52,71,30,35,50,60|71|1|0|0
Efe Akman|2006-03-20|20|TUR|DM|243|500|2028|right|175|||36,39,59,54,57,50,61,56|76|0|0|0
Marc Domènech|2002-11-01|24|ESP|CM|243|950|2028|right|174|||63,59,69,71,61,59,60,68|66|1|0|0
Lautaro de León|2001-02-09|25|URU|ST|243|475|2026|right|185|||75,67,58,58,16,63,64,65|66|1|0|0
Enes Sali|2006-02-23|20|ROU|LW|243|900|2027|right|168|||62,51,47,64,20,31,29,60|72|0|0|0
Pau López|1994-12-13|32|ESP|GK|243|2500|2027|left|189|||78,78,74,67,77,84,75,60|76|0|0|0
Sergio Molina|1996-02-18|30|ESP|DM|243|275|2026|right|177|||53,55,57,68,73,54,67,70|65|1|0|0
Jordi Cano|1995-04-01|31|ESP|RW|243|275|2027|right|170|||67,60,63,73,29,34,50,59|66|1|0|0
Randy Schneider|2001-08-27|25|PHI|AM|243|400|2027|right|170|||63,66,65,72,37,33,51,64|66|0|0|0
Thomas Carrique|1999-02-26|27|FRA|RB|243|400|2027|right|173|||65,45,62,59,69,59,58,69|65|1|0|0
Andoni López|1996-04-05|30|ESP|LB|243|400|2028|left|187|||65,45,75,65,66,59,62,73|67|1|0|0
Nacho Quintana|2001-06-07|25|ESP|AM|243|400|2027|right|178|||65,62,70,66,34,49,46,63|65|1|0|0
Martí Vilà|1999-05-26|27|ESP|LB|243|550|2028|left|166|||78,48,59,69,62,57,59,71|66|1|0|0
Moró Sidibe|2001-12-24|25|ESP|ST|243|325|2028|right|192|||60,70,54,62,20,55,68,57|64|1|0|0
Diego Díaz|2005-05-31|21|ESP|AM|243|4800|2028|left|173|||64,61,73,71,38,49,55,60|80|1|0|0
Diego Alende|1997-08-25|29|ESP|CB|243|400|2027|right|183|||53,29,59,45,71,65,73,54|66|1|0|0
Théo Le Normand|2000-08-08|26|FRA|CM|243|550|2026|right|180|||61,54,69,67,65,51,62,74|66|1|0|0
Jesús Owono|2001-03-01|25|EQG|GK|243|1000|2026|right|183|||68,76,69,65,60,70,65,51|69|0|0|0
Stefan Golubović|2006-07-17|20|SRB|ST|243|1600|2026|right|190|||59,61,63,52,18,70,60,56|78|1|0|0
Tiago Olmedo|2008-08-23|18|ESP|LB|243|2400|2029|left|0|||66,34,58,64,57,50,48,57|83|1|0|0
Hugo López|2007-03-04|19|ESP|LW|243|1000|2026|right|185|51||60,50,54,59,18,44,42,55|73|0|0|0
Amir Saipi|2000-07-08|26|KOS|GK|244|1800|2026|right|194|||67,78,71,63,75,72,70,41|71|0|0|0
Juanjo Nieto|1994-10-03|32|ESP|RB|244|350|2029|right|172|||60,56,72,74,67,60,60,78|68|1|0|0
Fabrizio Brignani|1998-01-13|28|ITA|CB|244|475|2028|right|193|||54,40,53,53,73,64,68,64|66|1|0|0
Agustín Sienra|1999-07-14|27|ARG|CB|244|1200|2027|left|185|||58,33,63,61,72,68,77,65|69|1|0|0
Alberto Jiménez|1992-11-15|34|ESP|CB|244|225|2027|right|186|||60,41,69,58,70,67,66,64|67|1|0|0
Matías Orozco|2007-12-01|19|COL|DM|244|1400|2028|right|174|4||51,40,53,56,59,42,52,61|71|0|0|0
Raúl Sánchez|1997-11-08|29|ESP|LW|244|650|2027|left|188|||77,58,65,69,33,61,57,74|68|1|0|0
Diego Barri|1995-09-19|31|ESP|CM|244|275|2027|right|188|||52,60,74,60,66,57,70,68|66|1|0|0
Ousmane Camara|2001-02-20|25|GUI|ST|244|475|2029|right|176|||69,68,52,74,26,54,68,65|66|1|0|0
Israel Suero|1994-04-12|32|ESP|AM|244|350|2026|right|172|||68,67,70,71,35,47,47,69|68|1|0|0
Federico Ceccherini|1992-05-11|34|ITA|CB|244|400|2026|right|187|||50,34,65,56,78,68,68,59|70|0|0|0
Lucas Alcázar|2002-07-11|24|ESP|LB|244|2000|2027|left|182|||74,51,66,80,63,63,67,73|75|1|0|0
Romain Matthys|1998-07-10|28|BEL|GK|244|475|2026|right|183|||69,64,72,64,66,71,65,40|68|1|0|0
Iñigo Córdoba|1997-03-13|29|ESP|LW|244|650|2029|left|178|||74,66,59,70,39,46,55,73|68|1|0|0
Adam Jakobsen|1999-04-07|27|DEN|ST|244|250|2029|right|185|||62,63,55,67,22,60,72,58|63|0|0|0
Fran Castillo|1997-01-30|29|ESP|DM|244|800|2026|right|173|||65,57,64,72,73,63,73,66|69|1|0|0
Pablo Santiago|2000-09-27|26|ESP|LW|244|800|2026|left|173|||74,65,70,67,36,44,54,68|68|1|0|0
Álvaro Martín|2001-01-15|25|ESP|AM|244|1200|2026|right|173|||73,69,76,64,41,44,55,66|69|1|0|0
Jérémy Mellot|1994-03-28|32|FRA|RB|244|275|2026|right|178|||64,46,60,61,72,60,59,73|66|1|0|0
Álvaro García|1999-10-28|27|ESP|ST|244|650|2026|left|192|||65,68,55,65,28,70,76,68|67|1|0|0
David Nzanza|2003-09-28|23|ANG|ST|244|3200|2028|right|183|||73,69,62,65,28,68,70,70|72|1|0|0
Jari Vlak|1998-08-15|28|NED|CM|244|475|2026|right|191|||59,62,70,69,61,59,68,68|66|1|0|0
Rodrigo Rêgo|2005-01-03|21|POR|RW|244|5600|2030|left|173|4||71,57,62,77,37,41,50,75|78|1|0|0
Antonio Gala|2004-06-07|22|ITA|CM|244|3200|2029|right|175|||69,63,71,71,55,47,60,72|73|1|0|0
Michał Willmann|2004-07-22|22|POL|RB|244|3200|2029|right|170|||68,51,67,70,65,58,58,77|76|1|0|0
Sergi Torner|2001-12-10|25|ESP|GK|244|400|2028|right|185|||69,68,68,59,63,65,64,43|67|1|0|0
Coke Carrillo|2002-01-07|24|ESP|GK|245|200|2028|right|188|||64,66,62,51,55,61,59,44|68|0|0|0
Pablo Gavián|2006-03-02|20|ESP|RB|245|3200|2028|left|178|||63,47,61,61,64,60,62,68|81|1|0|0
Quique Ribes|2004-01-16|22|ESP|CB|245|2400|2028|right|185|||63,34,54,52,70,62,71,60|79|1|0|0
Seyni Mbaye Ndiaye|2005-01-05|21|SEN|CB|245|50|2028|right|190|||38,22,44,37,54,53,61,42|68|0|0|0
Hugo Burcio|2006-10-31|20|ESP|CM|245|3200|2026|right|187|||61,57,64,65,55,53,63,73|81|1|0|0
Pablo Meixús|2003-05-21|23|ESP|CB|245|1600|2028|right|194|||55,26,57,59,68,67,72,63|75|1|0|0
Bernard Somuah|2006-02-10|20|GHA|RW|245|2000|2026|right|178|||68,55,62,62,30,43,49,56|71|1|0|0
Andrés Antañón|2007-01-22|19|ESP|CM|245|6400|2026|right|183|||55,49,75,64,57,65,66,68|79|1|0|0
Álvaro Marín|2003-05-01|23|ESP|ST|245|2000|2026|right|187|||74,68,63,61,33,69,62,63|73|1|0|0
Óscar Marcos|2006-02-19|20|ESP|AM|245|3200|2026|right|181|||65,59,66,67,31,49,50,59|82|1|0|0
Ángel Arcos|2006-04-18|20|ESP|LW|245|1600|2026|right|184|||66,58,50,64,25,42,46,64|73|1|0|0
Caio Barone|2006-05-04|20|BRA|GK|245|725|2026|right|196|||64,67,59,62,66,58,58,45|78|1|0|0
Jan Oliveras|2004-07-07|22|ESP|LB|245|150|2028|left|172|||64,36,45,52,52,37,47,62|63|0|0|0
Aldrine Kibet|2007-06-13|19|KEN|AM|245|4000|2026|right|178|||65,59,64,69,32,54,52,69|81|1|0|0
Adrià Capdevila|2004-01-12|22|ESP|DM|245|3200|2029|left|170|||60,53,65,69,71,61,65,73|73|1|0|0
Hugo Cuenca|2005-01-08|21|PAR|AM|245|5600|2027|left|183|||67,66,74,66,41,56,55,64|76|1|0|0
Joel López|2002-03-31|24|ESP|LB|245|950|2026|left|179|||73,49,64,64,66,51,60,68|67|1|0|0
Ángel Davila|2007-03-16|19|ESP|ST|245|4000|2027|right|180|||69,65,55,62,25,61,63,64|80|1|0|0
Anxo Rodríguez|2007-03-10|19|ESP|CB|245|2250|2028|right|185|||57,32,53,48,65,60,55,51|76|1|0|0
Alexis Olmedo|2006-01-02|20|ESP|CB|245|3200|2026|right|187|||61,39,55,64,63,64,69,57|75|1|0|0
Stefan Bajcetic|2004-10-22|22|ESP|DM|245|4000|2026|right|185|||63,58,68,69,72,62,65,62|76|0|0|0
Germain Milla|2006-05-24|20|CMR|RB|245|1600|2028|left|180|||60,38,68,60,60,60,57,57|77|1|0|0
Marcos González|2006-01-10|20|ESP|GK|245|400|2029|right|188|||64,61,61,60,65,57,60,39|74|1|0|0
Anthony Khayat|2007-02-13|19|UAE|CB|245|2250|2026|right|173|||60,27,55,49,64,58,59,55|76|1|0|0
Pedro López|1995-01-21|31|ESP|GK|246|200|2028|right|187|||67,68,66,54,70,63,60,48|66|1|0|0
José Matos|1995-05-06|31|ESP|LB|246|400|2027|left|168|||64,55,71,73,65,53,74,74|68|1|0|0
Carlos Hernández|1990-09-15|36|ESP|CB|246|150|2026|right|185|||46,35,65,57,74,59,63,49|66|1|0|0
Álex Camacho|1998-01-31|28|ESP|LW|246|725|2029|right|178|||76,68,62,65,30,39,55,58|67|1|0|0
Kuki Zalazar|1998-05-05|28|ESP|RW|246|725|2028|left|176|||72,59,58,74,29,45,52,64|67|1|0|0
Jordi Escobar|2002-02-10|24|ESP|ST|246|1200|2026|right|189|||65,69,62,65,21,65,73,56|74|1|0|0
Cedric Teguia|2001-10-01|25|ESP|LW|246|800|2027|left|180|||74,63,67,67,33,44,61,67|67|0|0|0
Guillermo Vallejo|1995-04-22|31|ESP|GK|246|125|2026|right|182|||59,63,70,62,70,66,60,46|65|1|0|0
Yann Bodiger|1995-02-09|31|FRA|CM|246|400|2027|left|188|||55,52,75,65,65,61,64,76|68|1|0|0
Joaquín González|2000-10-14|26|ESP|DM|246|725|2026|right|185|63||61,46,62,70,69,71,74,73|67|1|0|0
Redru|1997-06-23|29|ESP|LB|246|325|2029|left|183|||71,49,60,69,63,49,59,73|65|1|0|0
Mawuli Mensah|2003-11-15|23|GHA|CM|246|1600|2026|right|172|||73,59,71,70,52,54,57,70|74|1|0|0
Edgar Sevikyan|2001-08-08|25|ARM|RW|246|1000|2027|left|175|186||76,64,69,67,32,49,52,74|68|0|0|0
Ale Meléndez|1999-03-13|27|ESP|AM|246|550|2027|right|178|||62,60,71,66,31,49,57,71|66|1|0|0
Kenneth Mamah|1998-05-05|28|NGA|LW|246|475|2026|left|182|||68,66,60,68,37,43,56,69|66|1|0|0
Kialy Abdoul Kone|1997-04-08|29|CIV|LW|246|400|2026|right|182|||74,61,73,62,31,44,59,62|66|1|0|0
Anuar Tuhami|1995-01-15|31|MAR|RW|246|800|2026|right|174|||76,66,63,72,33,57,57,71|70|0|0|0
Arick Betancourt|2004-05-31|22|VEN|AM|246|3200|2026|right|178|||73,64,64,74,33,44,45,63|76|1|0|0
Umaru Konare|2004-08-10|22|ESP|ST|246|3200|2027|right|181|38||73,67,56,66,25,66,62,65|78|1|0|0
Abraham Bueno|2006-01-04|20|ESP|RW|246|3200|2027|right|170|||69,61,58,67,24,31,39,63|78|1|0|0
Omar Sadik|2004-03-22|22|MAR|ST|246|2400|2029|left|185|39||64,68,58,66,27,65,64,64|74|1|0|0
Adrián Romero|2006-02-27|20|ESP|CM|246|2000|2027|left|180|||58,49,68,63,53,55,54,68|78|1|0|0
Gabriel Okoro|2006-12-26|20|NGA|CM|246|1600|2029|right|180|||51,53,63,63,53,58,57,65|80|1|0|0
Daniel Mas|2005-08-15|21|ESP|CB|246|2800|2027|right|184|||56,25,59,51,69,63,66,67|74|1|0|0
Josemi|1996-07-27|30|ESP|CB|246|350|2028|left|186|||63,34,58,50,70,67,66,57|66|1|0|0
Ayoub Akabou|2007-05-25|19|FRA|GK|246|400|2027|right|194|||60,59,63,60,69,63,61,43|78|1|0|0
Iker Álvarez|2001-07-25|25|AND|GK|247|800|2026|right|190|||72,68,65,57,64,67,58,46|67|0|0|0
Dani Tasende|2000-07-06|26|ESP|LB|247|550|2027|left|172|||66,48,62,69,69,52,63,66|66|1|0|0
Álex Martín|1998-01-25|28|ESP|CB|247|475|2028|right|182|||63,33,67,53,68,62,68,60|66|1|0|0
Juan Gutiérrez|2000-01-28|26|ESP|CB|247|550|2028|right|185|||59,35,57,48,72,66,66,61|66|1|0|0
Damián Cáceres|2003-05-31|23|ESP|CM|247|950|2027|right|181|||63,56,67,63,61,51,65,72|69|1|0|0
Théo Zidane|2002-05-18|24|FRA|CM|247|2000|2026|right|196|||59,57,73,68,64,71,70,77|72|1|0|0
Isma Ruiz|2001-02-14|25|ESP|CM|247|650|2026|right|180|||68,67,69,66,64,63,63,70|67|1|0|0
Diego Percan|2001-11-13|25|ESP|ST|247|325|2026|right|179|||70,60,65,67,32,62,72,61|64|1|0|0
Kevin Medina|2001-02-26|25|ESP|RW|247|475|2028|left|173|||76,60,61,69,29,39,48,60|66|1|0|0
Diego Bri|2002-09-12|24|ESP|ST|247|950|2026|right|177|||75,64,57,67,16,60,68,69|74|1|0|0
Franck Fomeyem|1999-10-17|27|CMR|CB|247|550|2028|right|181|||52,40,64,55,72,66,62,64|66|1|0|0
Guilherme Fernandes|2001-03-28|25|POR|GK|247|150|2027|right|191|||64,64,60,57,63,59,49,41|63|0|0|0
Adnane Ghailan|2000-10-17|26|MAR|LW|247|400|2027|left|187|||61,60,61,75,34,62,67,62|65|1|0|0
Víctor Sánchez|2002-05-21|24|ESP|RW|247|1600|2028|right|190|||74,66,63,68,32,57,63,69|72|1|0|0
Rubén Alves|1994-09-07|32|ESP|CB|247|325|2028|left|184|||60,34,61,60,70,63,71,54|67|1|0|0
Adilson|1997-03-21|29|POR|LW|247|400|2026|right|169|||70,61,69,68,28,29,40,62|66|1|0|0
Enol Rodríguez|2001-07-28|25|ESP|ST|247|650|2027|right|186|||64,69,60,67,22,67,68,63|67|1|0|0
Ibai Sanz|2003-08-13|23|ESP|ST|247|2400|2027|right|183|33||73,70,61,65,15,63,70,64|70|1|0|0
Nélson Monte|1995-07-30|31|POR|LB|247|275|2028|left|187|54||69,47,61,67,62,58,66,71|65|1|0|0
Carlos Albarrán|1994-01-15|32|ESP|RB|247|250|2026|right|185|||63,48,66,61,66,61,68,71|65|1|0|0
Yussi Diarra|1998-09-13|28|MLI|DM|247|950|2028|right|174|63||61,58,64,64,72,61,65,75|68|1|0|0
Cristian Carracedo|1995-11-30|31|ESP|RW|247|275|2026|right|179|||75,60,66,63,31,42,54,66|65|1|0|0
Salim El Jebari|2004-02-05|22|MAR|LW|247|2400|2028|right|178|||76,60,63,66,36,39,62,59|74|1|0|0
Eder García|2004-01-04|22|ESP|CM|247|3200|2026|right|181|33||54,64,70,68,62,59,73,74|70|1|0|0
Jacobo Martí|2004-09-24|22|ESP|RB|247|1600|2026|right|182|||63,51,63,64,63,58,70,71|73|1|0|0
Dani Budesca|2006-05-27|20|ESP|RB|247|2400|2026|right|185|51||60,53,59,62,65,56,52,70|79|1|0|0
Ramon Vila|2002-02-18|24|ESP|GK|248|475|2027|left|191|247||68,62,68,55,70,66,57,42|71|1|0|0
Iker Recio|2001-06-17|25|ESP|CB|248|475|2028|left|184|||51,34,63,57,72,61,66,59|66|1|0|0
Juan Larios|2004-01-12|22|ESP|LB|248|2000|2028|left|170|||70,43,65,66,61,47,53,60|70|0|0|0
Floris Smand|2003-01-20|23|NED|CB|248|2000|2026|right|187|||60,34,60,54,70,72,68,60|76|1|0|0
Álex Serra|2002-08-14|24|ESP|CB|248|1200|2029|right|189|||61,39,59,54,66,76,70,61|71|1|0|0
Borja Calvo|2002-01-29|24|ESP|CM|248|800|2027|right|177|||61,62,69,66,61,43,63,69|69|1|0|0
Jorge Rastrojo|2000-04-01|26|ESP|RW|248|550|2028|right|179|||70,57,66,70,37,44,56,64|66|1|0|0
Marcos Bustillo|2001-01-12|25|ESP|DM|248|950|2026|right|184|||52,49,72,62,71,65,69,69|68|1|0|0
Mariano Carmona|2001-06-20|25|ESP|LW|248|400|2027|right|185|247||66,58,61,73,22,51,54,58|65|1|0|0
Fidel Chaves|1989-10-27|37|ESP|LW|248|150|2027|left|180|||71,57,70,65,29,50,56,66|65|1|0|0
Manu Nieto|1998-03-29|28|ESP|ST|248|325|2028|right|182|||59,74,54,63,24,52,59,57|64|1|0|0
Roberto López|2000-04-24|26|ESP|AM|248|1000|2026|left|179|||65,67,68,71,38,62,69,67|68|0|0|0
Juan Palomares|2000-07-25|26|ESP|GK|248|325|2028|right|187|||68,69,70,59,60,59,58,48|66|1|0|0
Carlos Guirao|2003-04-27|23|ESP|DM|248|300|2028|right|175|55||48,48,59,55,57,51,58,59|63|0|0|0
Pau Cabanes|2005-02-17|21|ESP|ST|248|800|2027|right|179|||62,58,55,55,19,60,54,59|69|0|0|0
Jesús Clemente|2000-09-08|26|ESP|RB|248|725|2027|left|185|||71,44,62,64,68,69,64,76|67|1|0|0
Guille Macho|2003-01-03|23|ESP|CM|248|3200|2027|right|175|||67,62,70,74,65,61,70,73|77|1|0|0
Alejandro Ibarrondo|2001-05-16|25|ESP|RB|248|400|2029|right|183|||67,42,66,66,65,58,60,70|65|1|0|0
Waldo Rubio|1995-08-17|31|ESP|LW|248|275|2028|right|181|||66,68,62,70,26,46,55,62|66|1|0|0
David Ruiz|2003-04-17|23|ESP|LB|248|2000|2027|left|182|||73,54,66,65,65,60,68,70|75|1|0|0
Julien Yanda|2007-08-22|19|GAB|LB|248|3200|2027|left|183|110||63,46,61,64,63,61,57,65|80|1|0|0
Jordi Martín|2001-01-05|25|ESP|LB|248|475|2026|left|176|||70,46,69,67,67,52,61,64|66|1|0|0
Javi Martínez|1999-12-22|27|ESP|AM|248|800|2026|right|180|||71,69,60,71,40,45,59,64|66|0|0|0
Dinis Rodrigues|2005-07-14|21|POR|ST|248|5600|2027|left|185|77||75,64,64,72,31,65,73,65|79|1|0|0
Aingeru Olabarrieta|2005-11-14|21|ESP|RW|248|500|2029|left|181|33||62,53,54,56,18,31,45,57|73|0|0|0
Javier Olaizola|2007-03-15|19|ESP|CB|248|2250|2027|left|190|53||50,33,56,52,63,58,64,56|80|1|0|0
Alberto Flores|2003-11-10|23|ESP|GK|249|300|2026|left|186|||67,57,63,56,58,59,55,48|67|0|0|0
Pau Casadesús|2003-10-30|23|ESP|RB|249|4000|2027|right|183|||73,54,67,67,70,69,63,77|75|1|0|0
Diego Hormigo|2003-04-16|23|ESP|LB|249|300|2027|left|182|||59,40,59,53,58,49,59,59|66|0|0|0
Rubén Alcaraz|1991-05-01|35|ESP|CM|249|250|2026|right|180|||51,64,78,69,59,59,72,64|68|1|0|0
Manu Lama|2001-02-12|25|ESP|CB|249|1200|2026|right|192|||53,39,54,53,73,76,74,62|69|1|0|0
Gerard Gumbau|1994-12-18|32|ESP|DM|249|1200|2026|left|187|||61,60,68,64,77,78,78,76|73|0|0|0
Sergio Rodelas|2004-12-01|22|ESP|LW|249|4000|2027|left|168|||80,62,63,70,26,39,43,66|73|1|0|0
Pedro Alemañ|2002-03-21|24|ESP|CM|249|150|2027|left|182|||52,55,64,52,55,49,57,66|67|0|0|0
Alejandro Marqués|2000-08-04|26|VEN|ST|249|1500|2027|right|189|||62,72,62,65,28,80,74,60|69|0|0|0
Jorge Pascual|2003-04-09|23|ESP|ST|249|2400|2028|left|187|||71,70,52,58,29,70,83,63|77|1|0|0
José Arnáiz|1995-04-15|31|ESP|LW|249|900|2026|right|175|||71,66,69,74,29,45,48,72|70|0|0|0
Raúl Lizoain|1991-01-27|35|ESP|GK|249|150|2028|left|188|||70,60,75,69,61,69,66,52|68|1|0|0
Diego Pampín|2000-03-15|26|ESP|LB|249|1000|2027|left|175|||71,47,68,69,66,56,71,70|68|0|0|0
Kader Bamba|1994-04-25|32|FRA|RW|249|250|2026|right|177|||66,69,68,62,34,47,52,67|65|1|0|0
Sergio López|1999-04-08|27|ESP|RB|249|800|2028|right|179|||73,42,68,67,68,62,71,69|68|1|0|0
Chinaza Okonyia|2005-04-10|21|NGA|RW|249|2800|2027|right|188|||73,61,63,66,31,45,51,61|77|1|0|0
Baïla Diallo|2001-06-24|25|SEN|LB|249|950|2028|left|176|||82,51,65,66,67,56,64,64|68|1|0|0
Benedikt Gimber|1997-02-19|29|GER|CB|249|1500|2027|left|185|||63,46,60,58,74,67,71,68|69|0|0|0
Mario Gambín|2007-02-13|19|ESP|AM|249|4000|2028|right|173|||61,61,63,73,30,34,45,59|82|1|0|0
Juanjo Flores|2007-01-28|19|ESP|CB|249|6400|2027|right|188|||63,29,61,56,68,57,69,62|78|1|0|0
Dylan Rodríguez|2007-07-23|19|ESP|DM|249|4000|2028|right|190|||55,50,64,51,65,65,78,65|82|1|0|0
Angelo García|2006-01-27|20|ESP|LB|249|3200|2027|left|190|||65,47,64,56,63,67,69,65|74|1|0|0
Bourama Dembelé|2008-04-25|18|MLI|CB|249|3200|2028|right|195|||57,25,51,46,63,72,65,57|83|1|0|0
Owen Emeka|2009-04-18|17|ESP|LW|249|3200|2026|right|190|||66,63,53,60,29,48,62,60|83|1|0|0
Aitor Fraga|2003-03-09|23|ESP|GK|250|500|2028|right|194|||63,63,65,48,61,56,60,37|66|0|0|0
Jon Garro|2005-06-10|21|ESP|RB|250|4000|2027|right|185|||73,46,62,67,65,60,65,69|75|1|0|0
Jon Balda|2002-04-20|24|ESP|LB|250|600|2027|left|174|||69,41,58,64,65,43,55,69|67|0|0|0
Luken Beitia|2004-06-30|22|ESP|CB|250|300|2028|right|191|||55,34,47,52,57,57,58,48|69|0|0|0
Kazunari Kita|2005-09-16|21|JPN|CB|250|4800|2029|left|189|||60,34,54,60,71,69,69,61|78|1|0|0
Alex Lebarbier|2004-08-23|22|FRA|CM|250|3200|2027|right|184|||57,62,68,69,62,70,74,73|79|1|0|0
Dani Díaz|2006-06-22|20|ESP|RW|250|400|2028|left|167|||59,51,55,58,15,29,36,56|70|0|0|0
Ibai Aguirre|2007-01-10|19|ESP|CM|250|3200|2030|left|185|||54,53,64,71,53,53,57,66|76|1|0|0
Ekain Orobengoa|2004-06-17|22|ESP|ST|250|200|2027|right|184|||53,57,52,52,15,58,54,46|68|0|0|0
Arkaitz Mariezkurrena|2005-04-05|21|ESP|LW|250|800|2028|left|181|||70,55,49,57,22,43,41,54|67|0|0|0
Alex Marchal|2007-09-17|19|ESP|LW|250|800|2028|right|180|||63,51,49,56,21,31,40,58|75|0|0|0
Joan Oleaga|2006-03-07|20|ESP|DM|250|3200|2028|right|180|||57,51,63,58,64,54,69,66|79|1|0|0
Theo Folgado|2005-01-27|21|FRA|GK|250|1200|2026|right|194|||60,66,69,59,74,69,66,48|75|1|0|0
Tomy Carbonell|2005-02-23|21|ESP|CM|250|4000|2027|right|183|||63,58,69,65,66,63,68,68|80|1|0|0
Iker Calderón|2006-03-27|20|ESP|CB|250|2000|2027|right|194|||57,30,45,56,66,61,64,48|76|1|0|0
Gorka Gorosabel|2006-05-13|20|ESP|AM|250|2400|2026|right|178|||61,60,62,67,33,40,44,65|78|1|0|0
Lander Astiazaran|2006-04-07|20|ESP|RW|250|3200|2026|right|178|||72,60,56,64,29,33,48,68|75|1|0|0
Gorka Carrera|2005-05-15|21|ESP|ST|250|4800|2029|left|178|||71,67,50,70,19,66,69,61|80|1|0|0
Javier Soroeta|2005-02-16|21|ESP|ST|250|4800|2027|right|185|||71,68,58,67,25,61,67,68|78|1|0|0
Sydney Osazuwa|2007-04-21|19|ESP|ST|250|6400|2026|left|193|||64,67,52,62,23,74,70,67|81|1|0|0
Jon Eceizabarrena|2005-03-23|21|ESP|DM|250|4000|2026|right|179|||61,54,72,62,61,61,68,73|72|1|0|0
Unax Agote|2003-03-28|23|ESP|LB|250|2400|2026|left|180|||78,48,62,70,68,55,64,68|68|1|0|0
Unax Ayo|2006-10-22|20|ESP|CB|250|3200|2026|right|188|||52,32,58,56,66,59,71,59|79|1|0|0
Iker Ropero|2006-06-01|20|ESP|CB|250|4000|2026|right|186|||60,34,60,52,63,70,69,59|77|1|0|0
Lander Olasagasti|2004-03-26|22|ESP|GK|250|1125|2027|right|185|||68,69,64,53,62,58,60,40|77|1|0|0
Andrews Adjabeng|2006-03-04|20|GHA|LW|250|2400|2028|right|175|||72,57,58,63,20,40,37,62|79|1|0|0
Diego Fuoli|1997-10-20|29|ESP|GK|251|325|2027|right|188|||68,64,77,58,61,68,65,45|68|1|0|0
Pipa|1998-01-26|28|ESP|RB|251|950|2028|right|175|||70,53,62,75,67,62,52,75|68|1|0|0
Genar Fornés|2000-01-17|26|ESP|LB|251|400|2029|left|180|||65,45,63,65,65,69,70,71|65|1|0|0
Miki Codina|2002-03-16|24|ESP|CB|251|650|2028|right|185|||55,32,56,55,71,63,57,60|64|1|0|0
Arthur Bonaldo|1996-02-18|30|BRA|CB|251|600|2027|right|181|||69,33,62,60,74,61,63,59|68|1|0|0
Edgar González|1997-04-01|29|ESP|CB|251|3000|2027|right|193|54||61,42,66,55,74,79,84,65|73|0|0|0
Ton Ripoll|1998-05-27|28|ESP|RB|251|475|2027|right|178|||65,43,57,65,69,67,61,80|66|1|0|0
Pere Pons|1993-02-20|33|ESP|DM|251|250|2026|right|177|||55,57,66,66,68,62,71,63|66|1|0|0
Nikolay Obolskiy|1997-01-14|29|RUS|ST|251|550|2026|left|186|||71,64,61,70,28,67,73,69|67|1|0|0
Ángel Baena|2000-10-13|26|ESP|RW|251|500|2026|right|175|||72,60,64,66,30,40,55,70|65|0|0|0
Javi López-Pinto|2001-05-05|25|ESP|LW|251|325|2028|right|183|||70,61,61,65,26,51,62,64|64|1|0|0
Gastón Valles|2001-05-10|25|URU|LW|251|400|2029|right|192|||64,61,59,72,35,40,57,72|65|1|0|0
José Ortega|1991-11-25|35|ESP|GK|251|50|2029|left|185|||71,64,63,60,55,63,54,42|64|1|0|0
Óscar Sanz|2000-03-08|26|ESP|CM|251|800|2027|right|183|||61,68,72,69,64,63,68,65|68|1|0|0
Kaiser|1996-04-04|30|ESP|CB|251|350|2026|right|187|||50,32,49,53,73,69,67,57|66|1|0|0
Nicholas Gioacchini|2000-07-25|26|USA|ST|251|800|2026|right|183|||62,71,53,62,24,70,67,57|66|0|0|0
Yussif Owusu|2006-02-14|20|GHA|AM|251|2400|2029|right|189|||71,54,63,65,34,51,57,66|75|1|0|0
Yanis Rahmani|1995-05-13|31|FRA|LW|251|275|2028|left|178|||69,62,63,71,24,52,55,63|66|1|0|0
Urri|1997-12-02|29|ESP|CM|251|275|2028|left|170|||59,61,65,69,58,56,57,73|64|1|0|0
Alain Ribeiro|1997-07-08|29|ESP|DM|251|550|2026|right|188|||54,56,64,62,66,69,81,71|67|1|0|0
Quadri Liameed|2002-04-08|24|NGA|AM|251|950|2028|right|174|||65,58,67,72,38,48,55,66|70|1|0|0
Joel Priego|1999-04-01|27|ESP|RW|251|400|2026|right|173|||74,55,63,67,28,48,52,59|65|1|0|0
Eneko Aguilar|2000-04-21|26|ESP|CM|251|325|2028|right|178|||64,55,63,66,62,51,56,75|64|1|0|0
Marc Vidal|2000-02-14|26|ESP|GK|251|300|2026|right|185|||73,62,69,65,53,55,54,42|66|0|0|0
José Luis Catalá|2004-08-16|22|ESP|CB|251|1600|2026|right|188|||48,35,54,48,67,70,72,60|73|1|0|0
Patrick Nuamah|2005-12-31|20|ITA|CM|251|1600|2026|right|179|80||56,50,61,65,57,56,58,65|76|1|0|0
Dani Martín|1998-07-08|28|ESP|GK|252|250|2027|right|187|||68,63,73,58,56,59,57,48|65|1|0|0
David Rodríguez|2000-06-26|26|ESP|RB|252|400|2026|right|175|||76,45,60,66,65,48,57,65|65|1|0|0
Roko Jureškin|2000-09-29|26|CRO|LB|252|550|2029|left|188|||72,44,62,60,67,65,63,69|66|1|0|0
José León|1995-02-03|31|ESP|CB|252|225|2027|left|181|||53,33,67,47,67,60,61,56|63|1|0|0
Jorge Moreno|2001-07-25|25|ESP|CB|252|475|2029|right|184|||71,34,60,54,70,60,66,59|66|1|0|0
Juanjo Sánchez|2000-03-22|26|ESP|CM|252|400|2027|right|174|||70,62,66,68,62,45,53,66|65|1|0|0
Martin Pečar|2002-07-05|24|SVN|LW|252|1200|2027|right|175|||75,58,62,72,31,36,46,62|71|1|0|0
Víctor Moreno|2005-09-30|21|ESP|LW|252|2800|2026|left|174|||70,59,64,70,30,31,47,67|77|1|0|0
Nacho Gil|1995-09-09|31|ESP|LW|252|400|2026|right|168|||73,67,55,71,28,44,50,64|67|0|0|0
Noel López|2003-03-17|23|ESP|ST|252|950|2028|right|182|||62,66,54,63,14,62,69,57|70|1|0|0
Anthony Landázuri|1997-04-19|29|ECU|RB|252|275|2027|right|178|||59,44,65,58,70,57,60,73|64|1|0|0
Gerard Valentín|1993-07-28|33|ESP|RW|252|200|2027|right|177|||64,61,65,69,31,43,52,67|65|1|0|0
Fabricio|1998-01-27|28|BRA|AM|252|725|2026|right|170|||69,60,68,72,42,40,53,70|67|1|0|0
Jesús Álvarez|1999-11-17|27|ESP|DM|252|800|2026|right|180|||52,56,71,65,69,65,69,71|68|1|0|0
Christian Gomis|2000-08-09|26|SEN|ST|252|400|2028|right|185|112||63,71,56,60,25,68,58,60|65|1|0|0
Enric Gallego|1986-09-12|40|ESP|ST|252|150|2029|left|189|||60,67,63,68,22,73,62,61|66|1|0|0
César Álvarez|2003-04-15|23|ESP|RB|252|1600|2026|right|173|||72,46,57,70,67,54,61,70|71|1|0|0
Mauro Pittón|1994-08-08|32|ARG|DM|252|2300|2026|right|181|||53,60,74,68,77,69,76,78|73|0|0|0
Marc Mateu|1990-06-16|36|ESP|LB|252|150|2026|left|180|||59,45,67,64,76,55,56,59|65|1|0|0
Grant-Leon Ranos|2003-07-20|23|ARM|ST|252|600|2026|right|180|||64,62,54,64,24,63,54,54|65|0|0|0
Anes Krdžalić|2004-08-28|22|BIH|DM|252|2000|2028|right|180|||55,50,61,63,72,56,63,67|73|1|0|0
Iván Chapela|1999-05-21|27|ESP|RW|252|800|2027|right|170|||76,68,67,66,28,40,47,61|68|1|0|0
Baba Diocou|2005-06-10|21|ESP|RW|252|4000|2028|right|174|||72,59,68,67,31,46,52,64|76|1|0|0
Neal Viereck|2004-05-03|22|NED|CB|252|1600|2026|right|195|307||58,39,61,54,59,72,78,64|68|1|0|0
Dani Fernández|2008-01-26|18|ESP|CM|252|3200|2028|right|181|||60,53,61,70,55,56,64,68|79|1|0|0
Gabri De Vuyst|2004-07-06|22|ESP|GK|252|1600|2027|right|187|||71,63,69,64,64,71,63,55|72|1|0|0
Sem Westerveld|2002-07-18|24|NED|GK|253|400|2026|right|193|||66,60,67,64,58,57,63,34|63|0|0|0
Jokin Gabilondo|1999-04-09|27|ESP|RB|253|550|2028|left|176|||70,45,63,69,62,59,65,73|66|1|0|0
Raúl Pereira|2005-05-10|21|ESP|LB|253|2400|2027|left|178|||72,49,62,60,64,64,63,62|79|1|0|0
Hugo Barrachina|2006-08-30|20|ESP|CB|253|3200|2027|left|185|||57,28,52,51,67,61,66,48|79|1|0|0
Tachi|1997-09-10|29|ESP|DM|253|550|2027|right|184|||51,50,66,57,72,78,68,68|67|1|0|0
Peter Ademo|2003-01-11|23|NGA|DM|253|2400|2029|left|184|||56,55,65,66,71,69,68,75|73|1|0|0
Marcos Cuenca|2002-11-07|24|ESP|ST|253|1600|2026|right|184|||71,73,58,68,27,54,61,70|70|1|0|0
Ander Herrera|1989-08-14|37|ESP|CM|253|400|2026|right|182|||48,67,77,72,62,65,72,65|69|0|0|0
Pau Sans|2004-11-24|22|ESP|LW|253|1500|2028|right|177|||70,60,64,62,27,39,44,64|69|0|0|0
Hugo Pinilla|2006-04-28|20|ESP|RW|253|4800|2029|left|185|||70,56,61,70,28,47,55,65|80|1|0|0
Jaume Jardí|2002-04-07|24|ESP|ST|253|650|2028|right|175|||64,66,58,66,19,60,65,61|66|1|0|0
Anartz Peña|1996-02-08|30|ESP|GK|253|150|2026|right|194|||64,63,64,65,73,67,60,47|65|1|0|0
Rubén Iranzo|2003-03-14|23|ESP|RB|253|300|2026|right|182|||59,44,52,53,64,57,61,62|65|0|0|0
Yussif Saidu|2005-06-14|21|GHA|DM|253|4000|2027|right|184|||57,56,72,69,62,60,71,65|79|1|0|0
Lucas Terrer|2005-06-07|21|ESP|AM|253|5600|2026|right|178|||73,66,69,72,36,41,61,61|79|1|0|0
Iker Vadillo|1999-04-08|27|ESP|ST|253|650|2028|right|190|||65,72,59,64,27,64,68,60|67|1|0|0
Sergio Escudero|1989-09-02|37|ESP|LB|253|150|2028|left|176|||71,42,60,66,65,52,61,68|65|1|0|0
Rubén Díez|1993-08-18|33|ESP|CM|253|250|2029|right|166|||65,60,73,69,58,48,54,72|67|1|0|0
Joaquín Delgado|2002-01-15|24|ESP|RW|253|1600|2027|left|187|||73,63,63,71,31,57,62,67|70|1|0|0
Diego González|1999-05-07|27|ESP|CB|253|550|2028|right|179|||54,32,59,54,73,58,65,66|66|1|0|0
Edu Espiau|1994-12-19|32|ESP|ST|253|200|2028|right|185|||69,68,56,65,21,70,71,57|67|0|0|0
Marco Sangalli|1992-02-07|34|ESP|RW|253|325|2027|right|179|||70,62,68,75,27,46,56,67|69|1|0|0
Gianfranco Gazzaniga|1993-11-22|33|ARG|GK|254|75|2027|right|185|||65,65,65,56,60,66,64,42|64|1|0|0
Mohammed Djetei|1994-08-18|32|CMR|CB|254|325|2028|right|185|||52,40,52,51,75,65,69,53|67|1|0|0
Iván Rodríguez|2006-06-07|20|AND|LB|254|950|2026|left|171|243||68,41,55,65,56,41,51,62|73|1|0|0
Yann Kembo|2002-03-20|24|FRA|CB|254|650|2029|left|196|||54,32,54,43,67,67,73,59|67|1|0|0
Quique Fornos|1997-01-01|29|ESP|CB|254|225|2028|right|181|||66,36,58,56,66,60,62,62|63|1|0|0
Jimmy Suárez|1996-12-31|29|ESP|CM|254|275|2028|right|170|||57,58,65,67,61,50,64,74|64|1|0|0
Rafa Tresaco|2000-08-24|26|ESP|RW|254|725|2026|right|184|||72,69,62,66,32,37,58,65|67|1|0|0
Douglas Aurélio|1999-03-27|27|BRA|AM|254|550|2029|left|183|244||59,70,64,70,39,61,58,63|66|1|0|0
Sergi Enrich|1990-02-26|36|ESP|ST|254|150|2029|right|181|||57,70,57,66,23,67,60,57|65|1|0|0
Pascu|2000-04-02|26|ESP|AM|254|550|2028|right|184|||63,65,70,64,31,49,56,67|66|1|0|0
Luismi Redondo|1998-02-04|28|ESP|AM|254|400|2027|left|172|||71,65,65,65,35,46,54,65|65|1|0|0
Álvaro Killane|1996-05-25|30|ARG|GK|254|75|2028|right|193|||70,56,64,57,64,57,57,39|63|1|0|0
Mario García|1998-10-15|28|ESP|DM|254|400|2027|right|185|||60,54,64,61,68,67,72,60|65|1|0|0
Salva Ruiz|1995-05-17|31|ESP|LB|254|550|2028|left|175|||66,58,75,71,70,61,62,68|69|1|0|0
Diego Collado|2001-01-09|25|ESP|LW|254|400|2026|right|180|||67,56,63,69,25,45,54,60|64|0|0|0
Agustín Juárez|2005-05-24|21|ARG|RW|254|2400|2027|right|177|||78,51,53,71,31,42,41,64|74|1|0|0
Cristian Herrera|1991-03-13|35|ESP|ST|254|250|2026|right|181|||58,73,61,70,25,68,64,62|68|1|0|0
Marc Aznar|2006-01-10|20|ESP|CB|254|2000|2026|right|188|||56,33,62,53,61,60,65,55|79|1|0|0
Diego Gómez|2004-07-31|22|ESP|LW|254|1600|2027|right|177|||70,62,59,66,25,40,49,64|74|1|0|0
Ander Gorostidi|1996-02-23|30|ESP|CM|254|275|2028|right|185|||57,62,64,71,63,59,68,64|64|1|0|0
Víctor García|1994-06-11|32|VEN|RB|254|200|2027|right|178|||62,50,62,67,64,63,64,72|64|1|0|0
Diego Aznar|2003-09-20|23|ESP|ST|254|950|2028|left|190|||54,69,54,64,30,65,65,66|69|1|0|0
Jesús Ruiz|1997-01-20|29|ESP|GK|255|250|2026|right|185|||67,66,71,63,56,63,63,41|66|1|0|0
Hodei Arrillaga|2004-05-21|22|ESP|LB|255|1600|2026|left|175|||58,46,58,64,67,63,70,71|74|1|0|0
Carlos Navarro|2004-01-30|22|ESP|CB|255|1600|2028|right|191|58||52,34,59,49,64,70,74,59|74|1|0|0
David de la Iglesia|1999-10-27|27|ESP|DM|255|400|2027|right|182|||56,59,61,65,67,65,66,72|65|1|0|0
Raúl Martínez|2003-03-05|23|ESP|CB|255|1000|2028|right|185|||48,35,59,49,70,62,65,59|72|0|0|0
Iker Unzueta|1998-08-04|28|ESP|ST|255|325|2026|right|181|||71,62,62,71,21,55,64,61|64|1|0|0
Nico Espinosa|1999-11-11|27|ESP|AM|255|650|2028|right|177|||74,63,73,64,39,47,57,71|67|1|0|0
Aitor Uzkudun|2000-12-13|26|ESP|LW|255|325|2026|right|183|243||71,63,67,59,31,43,52,66|64|1|0|0
Jorge González|2001-08-28|25|ESP|CM|255|325|2028|right|0|||62,60,66,72,54,53,61,69|64|1|0|0
Edgar Badia|1992-02-12|34|ESP|GK|255|75|2029|right|180|||61,64,67,53,66,63,64,48|63|1|0|0
Iker Pedernales|2007-07-04|19|ESP|RB|255|3200|2029|right|186|||66,41,61,63,59,60,60,66|79|1|0|0
Markel Lozano|1996-05-03|30|ESP|AM|255|275|2026|left|189|||64,64,65,68,41,49,54,63|65|1|0|0
Pablo Pérez|2001-08-18|25|ESP|LB|255|400|2026|left|174|||64,44,66,67,68,58,60,61|65|1|0|0
Rodri Val|2001-01-05|25|ESP|LW|255|250|2028|right|178|||68,61,61,64,32,45,49,61|63|1|0|0
Riki de Morais|1996-11-06|30|BRA|CM|255|275|2027|right|0|57||62,63,68,68,58,50,55,73|65|1|0|0
Aron Rodrigo|2004-07-10|22|AND|RW|255|1600|2026|right|178|243||74,55,55,70,34,40,41,65|74|1|0|0
Aritz Arambarri|1998-01-31|28|ESP|CB|255|600|2026|right|186|||57,31,57,62,67,71,69,62|66|0|0|0
Martín Aguirregabiria|1996-05-10|30|ESP|RB|255|350|2027|right|178|||69,42,68,61,65,65,58,70|66|1|0|0
Josué Dorrio|1994-03-03|32|ESP|RW|255|250|2028|right|170|||71,70,64,61,32,46,51,64|65|1|0|0
Joaquín Fernández|1996-05-31|30|ESP|CB|255|1500|2028|right|190|||58,42,63,62,77,74,67,64|71|0|0|0
Julen Martínez|2005-04-20|21|ESP|ST|255|2400|2028|left|181|||69,67,60,61,25,58,59,69|75|1|0|0
Adrián Zango|2006-08-02|20|ESP|GK|255|400|2026|right|192|||64,57,60,54,67,60,59,33|78|1|0|0
Miquel Parera|1996-05-18|30|ESP|GK|256|75|2027|right|182|||69,61,64,57,61,57,65,43|63|1|0|0
Guzmán Ortega|2004-01-12|22|ESP|RB|256|2400|2027|right|174|||76,46,69,63,63,57,56,70|74|1|0|0
Jaime Vázquez|2006-02-01|20|ESP|CB|256|1600|2027|right|184|||54,32,59,50,65,53,58,60|76|1|0|0
Rodri|2002-11-14|24|ESP|CB|256|650|2026|right|186|||53,33,58,47,66,71,65,56|68|1|0|0
Róber Pier|1995-02-16|31|ESP|CB|256|800|2026|right|182|||63,36,63,57,74,72,67,60|70|0|0|0
Sergi Maestre|1990-11-18|36|ESP|DM|256|200|2026|left|187|||51,48,64,57,75,70,67,70|67|1|0|0
Pedro Benito|2000-03-27|26|ESP|ST|256|325|2028|right|182|||65,66,53,63,25,66,66,62|64|1|0|0
Assane Ndiaye|1999-10-10|27|ESP|CM|256|400|2026|right|177|||57,56,69,76,56,52,56,65|65|1|0|0
Jorge Delgado|2002-11-09|24|ESP|RW|256|650|2029|right|185|||67,64,63,64,36,39,58,63|67|1|0|0
Álex Cardero|2003-08-25|23|ESP|AM|256|650|2027|right|174|56||69,55,63,67,31,40,47,59|71|1|0|0
Hugo García|2005-09-08|21|ESP|LW|256|2400|2028|left|175|||72,51,60,69,26,40,50,64|78|1|0|0
Miguel San Román|1997-07-14|29|ESP|GK|256|150|2027|right|189|||66,65,63,66,59,65,56,34|64|1|0|0
Bicho|1996-02-20|30|ESP|AM|256|275|2026|left|173|||68,60,66,66,41,52,56,67|64|1|0|0
Antxón Jaso|1997-09-23|29|ESP|CB|256|325|2027|right|187|||64,37,58,57,69,65,62,59|65|1|0|0
Oier López|2002-04-28|24|ESP|LB|256|800|2026|left|180|||70,52,64,65,64,57,61,66|69|1|0|0
Carlos Pomares|1992-12-05|34|ESP|LB|256|150|2028|left|182|||65,49,56,63,67,63,71,72|65|1|0|0
João Fersura|2005-04-20|21|BRA|LW|256|2400|2027|left|180|46||71,54,69,64,28,40,52,61|78|1|0|0
Antón Escobar|1998-06-16|28|ESP|ST|256|400|2029|left|179|||68,66,59,64,29,62,66,63|65|1|0|0
Iago López|1999-04-06|27|ESP|RB|256|400|2028|right|177|||67,56,66,64,67,61,62,64|65|1|0|0
Dani Queipo|2002-05-22|24|ESP|RW|256|475|2026|right|168|||74,56,60,66,27,26,35,58|67|1|0|0
Ángel Algobia|1999-06-23|27|ESP|DM|256|500|2026|right|180|||54,45,66,59,69,55,68,65|65|0|0|0
Bogdan Țîru|1994-03-15|32|ROU|CB|256|200|2026|right|185|||63,42,62,50,69,66,66,61|66|0|0|0
Luca Trombini|2003-04-02|23|ITA|GK|257|1600|2027|right|193|||70,65,64,65,74,69,66,45|69|1|0|0
Julián Illanes|1997-03-10|29|ARG|CB|257|275|2026|right|188|||49,29,62,60,68,64,65,57|64|1|0|0
Alessandro Renzi|2006-11-10|20|ITA|AM|257|2400|2027|right|172|||75,61,59,66,27,36,42,63|76|1|0|0
Kevin Leone|2001-05-24|25|ITA|DM|257|400|2026|right|190|80||51,54,70,59,65,67,71,63|65|1|0|0
Shaka Mawuli|1998-05-16|28|GHA|CM|257|725|2026|right|185|||58,55,71,68,60,64,72,75|67|1|0|0
Alberto Cerri|1996-04-16|30|ITA|ST|257|600|2028|right|194|||71,70,53,59,29,73,71,73|68|0|0|0
Emiliano Pattarello|1999-07-30|27|ITA|RW|257|550|2027|right|178|||73,65,65,66,27,42,57,61|66|1|0|0
Matteo Gilli|1999-04-10|27|ITA|LB|257|550|2028|left|168|||75,47,62,70,63,49,52,70|66|1|0|0
Alessandro Nunziante|2007-03-14|19|ITA|GK|257|1800|2026|right|193|82||64,65,61,52,60,62,63,41|79|0|0|0
Mattia Sala|2003-06-01|23|ITA|AM|257|1600|2029|left|182|||66,57,71,69,32,56,59,62|72|1|0|0
Artur Ioniță|1990-08-17|36|MDA|CM|257|200|2026|right|182|||52,60,75,71,61,59,79,71|69|0|0|0
Marco Chiosa|1993-11-19|33|ITA|CB|257|200|2029|left|181|||62,34,58,55,67,64,60,68|64|1|0|0
Camillo Tavernelli|1999-07-10|27|ITA|CM|257|250|2029|right|171|||62,58,66,64,58,52,60,70|63|1|0|0
Francesco Șerban|2006-07-25|20|ROU|GK|257|950|2028|right|205|||66,59,65,56,74,61,62,39|77|1|0|0
Mattia Viviani|2000-09-04|26|ITA|DM|257|725|2027|right|187|||55,54,72,72,64,67,68,72|67|1|0|0
Luca Chierico|2001-09-26|25|ITA|CM|257|250|2027|right|176|||56,59,69,69,61,48,56,56|63|1|0|0
Filippo De Col|1993-10-28|33|ITA|RB|257|200|2027|right|184|||63,53,61,64,67,58,67,65|64|1|0|0
Alessandro Arena|1999-08-08|27|ITA|RW|257|550|2026|right|181|||78,58,71,60,36,49,56,68|66|1|0|0
Andrea Cagnano|1998-06-17|28|ITA|LB|257|725|2026|left|182|||72,47,61,68,69,54,63,72|67|1|0|0
Davide Mancini|2005-02-04|21|ITA|CB|257|2400|2029|right|193|||55,27,62,56,59,75,77,62|75|1|0|0
Samuele Righetti|2001-10-10|25|ITA|CB|257|475|2026|right|182|||63,34,58,51,74,59,64,60|66|1|0|0
Aleandro Manes|2003-03-12|23|ITA|DM|257|800|2028|right|174|||51,47,62,70,68,50,59,68|71|1|0|0
Gian Marco Ferrari|1992-05-15|34|ITA|CB|257|225|2029|left|189|||54,34,58,55,73,65,66,60|67|1|0|0
Pietro Cianci|1996-02-02|30|ITA|ST|257|275|2027|left|195|||68,65,51,64,22,69,67,64|65|1|0|0
Gennaro Iaccarino|2005-03-16|21|ITA|AM|257|4800|2026|right|180|||65,61,73,69,35,44,58,66|78|1|0|0
Marco Olivieri|1999-06-30|27|ITA|LW|257|400|2026|right|177|90||69,63,66,66,29,40,43,63|65|1|0|0
Antonio Prisco|2006-09-26|20|ITA|CM|258|3200|2027|right|184|||57,61,64,64,56,52,63,73|79|1|0|0
Luca Caldirola|1991-02-01|35|ITA|CB|258|400|2026|left|186|||58,37,71,55,74,70,66,70|70|0|0|0
Antonis Siatounis|2002-08-26|24|GRE|DM|258|650|2028|left|186|||56,50,66,62,63,63,71,68|69|1|0|0
Mattia Maita|1994-07-29|32|ITA|CM|258|200|2027|right|182|||64,57,71,68,57,44,55,62|64|1|0|0
Francesco Salvemini|1997-05-08|29|ITA|RW|258|275|2029|right|176|||72,57,57,68,28,42,52,68|64|1|0|0
Luigi Cherubini|2004-01-15|22|ITA|LW|258|1600|2026|right|175|||74,58,65,63,26,36,45,70|74|1|0|0
Davide Lamesta|2000-04-19|26|ITA|LW|258|400|2028|left|173|||69,65,64,67,37,43,48,58|65|1|0|0
Stefano Scognamillo|1994-05-04|32|ITA|CB|258|275|2029|right|183|||53,27,57,57,70,61,73,62|66|1|0|0
Mattia Mannini|2006-07-08|20|ITA|RB|258|3200|2028|right|170|||73,47,56,71,58,40,47,75|77|1|0|0
Leonardo Sernicola|1997-07-30|29|ITA|LB|258|2000|2027|right|188|||77,51,68,69,69,68,76,73|71|0|0|0
Vincenzo Battista|2001-02-14|25|ITA|RW|258|400|2027|right|180|||68,69,59,64,39,47,49,67|65|1|0|0
Pietro Beruatto|1998-12-21|28|ITA|LB|258|400|2028|left|190|||70,42,55,65,67,66,63,71|65|1|0|0
Manuel Esposito|2001-01-17|25|ITA|GK|258|400|2028|right|196|||64,61,73,67,71,65,63,46|67|1|0|0
Pietro Saio|2003-06-17|23|ITA|RB|258|1200|2028|right|170|||68,48,59,65,66,49,57,76|73|1|0|0
Raffaele Romano|2003-06-13|23|ITA|CB|258|800|2026|right|194|||52,35,56,41,64,74,67,59|69|1|0|0
Gianmarco Vannucchi|1995-07-30|31|ITA|GK|258|75|2028|right|184|||64,67,65,58,55,63,65,43|63|1|0|0
Christian Kouan|1999-12-20|27|CIV|AM|258|325|2028|left|178|||66,61,63,70,30,42,51,61|64|1|0|0
David Okereke|1997-08-29|29|NGA|ST|258|1400|2026|right|182|||71,75,56,64,29,68,75,64|70|0|0|0
Logan|1996-02-10|30|BRA|ST|258|275|2028|right|0|||62,66,59,66,22,60,65,57|64|1|0|0
Guglielmo Mignani|2004-11-03|22|ITA|RW|258|1200|2028|right|179|||64,61,65,65,32,42,48,62|75|1|0|0
Angelo Talia|2003-03-10|23|ITA|CM|258|1200|2028|right|175|||68,55,72,66,59,47,53,70|71|1|0|0
Matteo Donatiello|2007-04-12|19|ITA|CM|258|3200|2026|right|175|||63,53,68,65,48,48,59,65|79|1|0|0
Matteo Del Gaudio|2004-07-17|22|ITA|DM|258|2000|2027|left|180|||54,52,65,57,72,61,59,64|74|1|0|0
Simone Verdi|1992-07-12|34|ITA|AM|258|500|2028|right|174|||64,69,72,79,44,53,60,62|71|0|0|0
Marco Tumminello|1998-11-06|28|ITA|ST|258|400|2027|left|186|||67,66,54,64,29,67,67,57|65|1|0|0
Alioune Sylla|1996-08-18|30|SEN|GK|258|100|2028|right|194|||64,62,63,50,60,58,57,40|61|1|0|0
Semuel Pizzignacco|2001-09-01|25|ITA|GK|259|750|2026|right|185|76||72,66,69,58,65,68,63,53|68|0|0|0
Colin Dagba|1998-09-09|28|FRA|RB|259|2500|2027|right|170|||77,52,64,61,73,58,62,76|70|0|0|0
David Vujević|2006-10-20|20|CRO|CB|259|1200|2029|right|193|||50,28,54,44,59,54,64,47|78|0|0|0
Tommaso Macchioni|2006-04-04|20|ITA|CB|259|1600|2028|right|0|80||49,37,48,54,67,56,59,58|73|1|0|0
Filippo Oliana|1999-06-30|27|ITA|CB|259|800|2028|right|183|||58,34,60,54,75,68,60,58|68|1|0|0
Niccolò Belloni|1994-07-10|32|ITA|RW|259|250|2026|left|176|||72,59,58,68,39,46,53,67|65|1|0|0
Yanis Khafi|2006-04-23|20|MAR|CM|259|2000|2029|right|180|||50,47,66,62,62,53,55,69|75|1|0|0
Fabio Abiuso|2003-02-02|23|ITA|LW|259|1200|2029|right|185|||67,67,60,66,41,48,59,72|71|1|0|0
Fabio Andrea Ruggeri|1997-05-20|29|ITA|LB|259|275|2027|left|188|||62,52,61,62,69,63,64,67|64|1|0|0
Luka Topalović|2006-02-23|20|SVN|CM|259|2500|2028|right|187|||47,58,64,65,59,55,62,65|76|0|0|0
Nicolás Schiavi|1995-02-01|31|ARG|DM|259|275|2028|right|173|||67,52,64,72,64,61,64,81|66|1|0|0
Nicholas Bonfanti|2002-03-28|24|ITA|ST|259|800|2026|right|178|85||67,66,51,65,23,63,71,61|73|1|0|0
Matthias Braunöder|2002-03-27|24|AUT|CM|259|1200|2026|right|172|||58,57,73,72,56,53,55,72|70|0|0|0
Giulio Cianti|2007-01-05|19|ITA|CB|259|3200|2028|left|193|||55,22,53,50,62,66,66,62|81|1|0|0
Jacopo Martini|2004-12-28|21|ITA|AM|259|2400|2028|left|186|||59,59,68,69,28,44,56,61|76|1|0|0
Nicola Ravaglia|1988-12-12|38|ITA|GK|259|50|2028|right|184|||66,62,71,55,53,70,60,48|64|1|0|0
Mattia Finotto|1992-12-28|33|ITA|ST|259|250|2028|right|183|||64,68,58,69,25,71,67,66|67|1|0|0
Filippo Reale|2007-01-15|19|ITA|CB|259|3200|2027|right|193|||51,28,52,46,64,69,63,60|76|1|0|0
Lorenzo Romani|2001-01-10|25|ITA|CB|259|400|2028|right|0|68||52,31,59,47,70,60,73,60|65|1|0|0
Pietro Pinelli|2006-02-18|20|ITA|DM|259|2400|2026|left|183|||58,54,61,51,65,57,61,66|79|1|0|0
Nicolò Cudrig|2002-08-07|24|ITA|CM|259|650|2027|right|185|72||56,59,71,60,57,59,69,70|69|1|0|0
Giulio Baroncelli|2000-01-17|26|ITA|DM|259|550|2027|left|174|||60,49,64,72,67,59,70,72|66|1|0|0
Jonas Rouhi|2004-01-07|22|SWE|LB|259|2000|2027|left|184|72||72,50,60,70,65,57,61,59|74|0|0|0
Gabriele Parlanti|2004-01-28|22|ITA|AM|259|4000|2028|right|180|||69,60,71,73,43,48,56,62|76|1|0|0
Stefano Mazzini|1998-12-06|28|ITA|GK|259|400|2027|right|191|||71,60,70,59,68,66,68,44|67|1|0|0
Giacomo Marconi|2002-10-15|24|ITA|RW|259|1200|2028|left|176|||70,68,60,71,30,46,53,59|75|1|0|0
Ante Vuković|2004-08-10|22|CRO|GK|260|800|2027|right|192|85||69,63,66,59,59,60,59,48|70|1|0|0
Manuel Ricciardi|2000-04-17|26|ITA|RB|260|550|2026|right|184|||71,47,69,61,65,55,64,71|66|1|0|0
Matteo Baldi|2002-10-18|24|ITA|CB|260|800|2026|left|196|||52,32,60,44,66,72,71,65|69|1|0|0
Thomas Battistella|2001-07-29|25|ITA|CM|260|325|2027|right|172|||58,57,70,67,56,47,62,66|64|1|0|0
Marco Bellich|1999-05-05|27|ITA|CB|260|550|2027|right|188|||52,41,55,59,69,70,68,59|66|1|0|0
Nicola Patanè|2005-05-22|21|ITA|RW|260|2800|2026|right|178|||69,62,62,69,26,42,49,64|73|1|0|0
Davide Buglio|1998-02-26|28|ITA|CM|260|400|2028|left|178|||58,57,70,70,55,49,60,69|65|1|0|0
Antonio Di Nardo|1998-09-30|28|ITA|ST|260|475|2028|right|183|||67,67,62,72,31,62,62,68|66|1|0|0
Christian Pierobon|2005-12-03|21|ITA|DM|260|4000|2027|left|178|||57,44,69,59,69,60,65,69|74|1|0|0
Daniel Perin|2005-06-24|21|ITA|DM|260|4800|2027|right|183|||56,52,64,61,70,69,74,72|74|1|0|0
Nicola Pietrangeli|2000-12-05|26|ITA|RB|260|725|2027|left|178|||66,48,66,62,71,64,63,68|67|1|0|0
Luigi Caccavo|2003-11-10|23|ITA|RW|260|1200|2028|right|181|65||73,60,60,65,31,51,55,69|69|1|0|0
Pietro Boer|2002-05-12|24|ITA|GK|260|475|2026|right|195|||65,67,64,55,77,65,57,44|67|1|0|0
Justin Kumi|2004-07-16|22|ITA|CM|260|1600|2026|right|182|80||63,56,68,67,55,59,64,71|75|1|0|0
Terrence Douglas|2001-09-14|25|NED|LB|260|400|2029|left|186|||70,44,60,64,67,67,58,69|65|1|0|0
Leonardo Candellone|1997-09-15|29|ITA|ST|260|400|2028|right|186|||69,69,54,62,22,67,63,68|66|1|0|0
Romeo Sandrucci|1999-12-14|27|ITA|LW|260|400|2028|left|185|81||71,63,65,64,28,44,55,63|65|1|0|0
Giuseppe Sibilli|1996-08-07|30|ITA|AM|260|350|2027|left|180|||66,65,66,70,31,55,53,61|66|1|0|0
Fabio Maistro|1998-04-05|28|ITA|CM|260|725|2028|right|180|||62,53,75,66,66,52,64,70|67|1|0|0
Giulio Scuderi|1998-01-06|28|ITA|LB|260|950|2026|left|178|68||67,54,63,75,69,62,63,75|68|1|0|0
Federico Artioli|2005-01-01|21|ITA|DM|260|4800|2027|right|191|||52,50,68,58,67,78,70,75|77|1|0|0
Davide Bettella|2000-04-07|26|ITA|CB|260|300|2027|right|185|||50,27,50,51,71,62,66,58|64|0|0|0
Francesco Gallea|2000-06-13|26|MLI|CB|260|550|2027|right|191|66||56,37,62,56,68,69,70,60|66|1|0|0
Paolo Vismara|2003-09-05|23|ITA|GK|260|1050|2027|left|191|||68,68,70,55,64,64,60,44|74|1|0|0
Tommaso Maggioni|1998-02-20|28|ITA|CB|260|475|2027|right|0|||64,39,60,57,65,68,75,59|66|1|0|0
Alessio Sorace|2001-04-19|25|ITA|RW|260|475|2028|right|185|||73,63,64,66,34,52,54,67|66|1|0|0
Luca Gemello|2000-07-03|26|ITA|GK|261|325|2026|right|190|||66,72,70,59,57,61,69,49|66|1|0|0
Bodin Tomašević|2006-05-12|20|MNE|CB|261|3200|2026|right|193|65||50,23,56,47,65,70,68,59|78|1|0|0
Jean-Pierre Longonda|1996-11-23|30|BEL|DM|261|350|2029|right|192|||53,48,61,59,68,74,83,70|66|1|0|0
Rareș Ilie|2003-04-19|23|ROU|AM|261|1800|2028|right|186|||60,66,64,70,30,52,54,68|69|0|0|0
Ettore Gliozzi|1995-09-23|31|ITA|ST|261|325|2026|right|180|||76,66,67,72,27,55,62,76|67|1|0|0
David Wieser|2002-02-13|24|ITA|DM|261|950|2026|right|182|||54,53,66,66,68,62,69,65|70|1|0|0
Ismael Cajazzo|2003-03-15|23|CAN|AM|261|2000|2029|right|180|||61,67,70,69,32,46,55,64|74|1|0|0
Manuel Gasparini|2002-05-19|24|ITA|GK|261|350|2027|right|186|||71,68,64,54,55,66,60,37|66|1|0|0
Andrea Meroni|1997-01-09|29|ITA|RB|261|400|2026|right|188|||76,43,60,68,64,53,59,72|66|1|0|0
Nicolò Radaelli|1999-03-06|27|ITA|RB|261|550|2028|right|172|||70,45,62,71,62,56,60,77|66|1|0|0
Sambaly Keïta|2004-10-01|22|FRA|CM|261|2400|2028|right|185|||61,55,72,64,60,64,64,69|77|1|0|0
Francesco Ruocco|2004-02-03|22|ITA|RW|261|1600|2029|left|173|||65,56,61,73,27,34,51,68|73|1|0|0
Flavio Paoletti|2003-01-16|23|ITA|CM|261|800|2026|right|182|||55,61,68,65,64,53,55,61|74|1|0|0
Simone Trimboli|2002-04-19|24|ITA|CM|261|800|2026|right|176|||68,55,69,68,65,50,55,60|75|1|0|0
Francesco Bardi|1992-01-18|34|ITA|GK|261|150|2027|right|188|||73,70,64,62,64,67,67,49|68|1|0|0
Lorenzo Ignacchiti|2004-01-03|22|ITA|CM|261|2000|2026|right|186|||56,60,69,70,61,59,63,64|74|1|0|0
Alessio Castellini|2006-12-11|20|ITA|LB|261|2000|2028|left|174|||66,44,61,54,64,56,54,60|72|1|0|0
Stefano Cella|2002-03-17|24|ITA|CB|261|800|2027|right|196|||56,34,54,45,67,68,74,63|67|1|0|0
Davide Bragantini|2007-12-02|19|ITA|LW|261|3200|2027|left|180|||66,63,52,63,28,44,53,60|75|1|0|0
Cristian Marai|2005-04-21|21|ITA|CB|261|4800|2026|left|185|||55,38,56,55,72,64,72,61|75|1|0|0
Jonathan Silva|2001-02-27|25|BRA|DM|261|650|2026|right|187|81||54,54,65,69,70,66,69,66|67|1|0|0
Yassin Banna|2005-09-09|21|ITA|AM|261|2800|2026|right|181|||62,57,69,70,39,51,51,61|76|1|0|0
Federico Chinetti|2004-03-04|22|ITA|RW|261|2000|2027|left|173|67||63,61,66,70,28,39,49,69|75|1|0|0
Filippo Vesentini|1996-10-23|30|ITA|CM|261|350|2027|right|176|||57,61,68,71,58,53,63,78|66|1|0|0
Rachid Kouda|2002-07-25|24|BFA|DM|261|950|2029|right|188|||55,56,63,60,69,62,66,77|68|1|0|0
Vanja Vlahović|2004-03-23|22|SRB|ST|261|5000|2028|right|184|64||72,70,53,68,20,66,67,58|76|0|0|0
Davide Veroli|2003-01-29|23|ITA|CB|262|1200|2028|right|188|66||61,37,58,49,68,71,63,61|71|1|0|0
Riccardo Stivanello|2004-04-24|22|ITA|CB|262|2400|2028|right|188|65||53,29,60,56,70,65,69,67|75|1|0|0
Simone Tronchin|2002-10-17|24|ITA|AM|262|800|2027|right|183|||60,61,61,76,36,51,64,63|70|1|0|0
Niklas Pyyhtiä|2003-09-25|23|FIN|CM|262|1200|2028|left|188|65||60,61,63,60,62,63,66,74|73|0|0|0
Rareș Burnete|2004-01-31|22|ROU|ST|262|600|2028|right|185|||65,60,50,49,14,55,63,56|68|0|0|0
Fabio Rispoli|2004-08-07|22|ITA|DM|262|2000|2027|right|169|67||46,47,68,66,66,58,63,72|71|1|0|0
Vasco Lopes|1999-09-02|27|CPV|RW|262|400|2027|left|185|||74,61,64,58,35,46,59,68|64|0|0|0
Rok Vadjunec|2004-01-11|22|SVN|GK|262|1200|2029|right|191|||69,67,61,62,73,67,63,46|73|1|0|0
Marco Varnier|1998-06-08|28|ITA|CB|262|325|2028|right|190|||55,34,54,47,66,69,70,57|64|1|0|0
Aljoša Vasić|2002-04-21|24|SRB|AM|262|800|2026|right|188|87||64,65,66,67,34,47,58,61|71|1|0|0
Lorenzo Anghelè|2005-02-26|21|ITA|ST|262|2400|2027|right|185|72||72,62,53,71,25,61,62,62|73|1|0|0
Kevin Zeroli|2005-01-11|21|ITA|CM|262|2000|2027|right|187|||57,56,61,64,52,54,60,78|77|0|0|0
Mattia Pellini|2007-02-23|19|ITA|CB|262|3200|2028|right|192|81||49,30,51,44,63,69,69,58|76|1|0|0
Bjarki Bjarkason|2000-05-11|26|ISL|LW|262|700|2026|right|180|||69,63,58,73,37,41,53,62|66|0|0|0
Fabian Tait|1993-02-10|33|ITA|CM|262|250|2027|right|186|||64,54,72,64,63,61,64,74|67|1|0|0
Alessandro Plizzari|2000-03-12|26|ITA|GK|262|400|2028|right|191|83||70,63,67,61,71,66,67,50|67|1|0|0
Federico Davi|2006-05-27|20|ITA|RB|262|4000|2028|right|182|||64,45,60,61,67,62,63,65|77|1|0|0
Simone Davi|1999-09-16|27|ITA|LB|262|550|2029|left|176|||72,45,61,67,67,50,55,74|66|1|0|0
Kenny Mixtur|2003-10-09|23|GLP|LW|262|1200|2027|right|185|||69,68,57,68,28,46,54,60|72|1|0|0
Giacomo Stabile|2005-04-12|21|ITA|CB|262|4800|2027|left|187|||55,37,58,54,72,64,73,63|80|1|0|0
Dhirar Brik|2007-10-13|19|TUN|DM|262|4000|2027|right|183|||51,50,65,59,65,59,66,66|78|1|0|0
Andrea Giorgini|2003-02-15|23|ITA|LB|262|2000|2026|left|180|||71,48,64,72,63,60,58,74|72|1|0|0
Salvatore Molina|1992-01-01|34|ITA|RW|262|325|2029|right|177|||70,61,72,72,37,34,46,65|68|1|0|0
Elias Schrott|2005-05-07|21|ITA|CM|262|7200|2028|right|174|||72,63,73,72,60,51,61,76|78|1|0|0
Alvin Okoro|2005-03-26|21|ITA|ST|262|4000|2026|right|182|83||70,69,59,65,24,64,59,60|78|1|0|0
Hamza El Kaouakibi|1998-05-22|28|MAR|RB|262|400|2027|right|185|||63,56,66,64,65,57,72,71|65|1|0|0
Fabrizio Bagheria|2001-04-05|25|ITA|GK|263|1200|2028|right|185|||72,68,72,62,63,69,68,48|69|1|0|0
Marco Carraro|1998-01-09|28|ITA|DM|263|400|2028|left|190|||56,53,68,65,62,68,72,67|65|1|0|0
Riccardo Marchizza|1998-03-26|28|ITA|LB|263|475|2026|left|185|||69,48,64,72,64,65,66,68|66|1|0|0
Maxime Leverbe|1997-02-15|29|FRA|CB|263|225|2028|right|188|||52,26,50,48,71,61,63,62|63|1|0|0
Nicola Rauti|2000-04-17|26|ITA|ST|263|725|2028|right|180|||69,70,59,67,23,64,64,57|67|1|0|0
Alessandro Bellemo|1995-08-07|31|ITA|CM|263|275|2026|right|184|||58,63,70,61,61,64,65,71|65|1|0|0
Claudio Morra|1995-01-22|31|ITA|ST|263|275|2027|right|185|||69,69,61,66,27,62,62,60|66|1|0|0
Mattia Valoti|1993-09-06|33|ITA|CM|263|600|2029|right|187|||53,58,80,69,65,58,71,71|70|0|0|0
Gabriele Moncini|1996-04-26|30|ITA|ST|263|350|2028|right|184|||67,68,65,68,24,58,67,67|66|1|0|0
Giuseppe Cuomo|1998-02-02|28|ITA|CB|263|475|2026|right|190|||64,36,61,55,70,67,62,50|66|1|0|0
Riccardo Gagno|1997-07-26|29|ITA|GK|263|325|2028|left|179|||75,59,68,64,66,62,56,51|67|1|0|0
Tommaso Corazza|2004-06-29|22|ITA|LW|263|1500|2026|right|174|65||66,59,52,67,32,39,51,62|70|0|0|0
Nicolò Brighenti|1989-08-01|37|ITA|CB|263|150|2028|right|178|||50,30,62,57,67,66,70,59|65|1|0|0
Filippo Alessio|2004-12-24|22|ITA|ST|263|3200|2026|right|189|||64,66,55,69,29,72,75,63|76|1|0|0
Giulio Pellizzari|2002-03-02|24|ITA|AM|263|1200|2028|right|178|||67,59,71,72,37,42,61,57|70|1|0|0
Thomas Sandon|2006-02-16|20|ITA|LB|263|6400|2026|left|185|||69,43,65,65,68,65,65,68|79|1|0|0
Lorenzo Caferri|1996-11-25|30|ITA|RB|263|275|2029|right|180|||61,52,61,65,64,70,67,74|64|1|0|0
Loris Zonta|1997-05-22|29|ITA|CM|263|325|2026|right|178|||63,51,67,72,64,57,60,68|65|1|0|0
Matteo Vescovi|1996-04-02|30|ITA|RB|263|350|2028|right|172|||72,45,64,70,63,58,59,67|66|1|0|0
Filippo Costa|1995-05-21|31|ITA|LB|263|275|2027|left|175|||72,47,65,61,61,53,64,76|65|1|0|0
Silvio Merkaj|1997-12-04|29|ALB|ST|263|400|2028|left|188|||71,68,59,61,27,63,68,58|66|1|0|0
Raul Talarico|1999-02-03|27|ITA|DM|263|550|2026|right|186|||49,53,67,56,70,66,73,66|66|1|0|0
Andrea Papetti|2002-07-03|24|ITA|CB|263|1200|2029|right|191|||57,34,56,53,69,76,67,62|68|1|0|0
Elia Tantalocchi|1996-11-12|30|ITA|GK|263|125|2027|left|190|||68,60,62,63,64,68,64,48|64|1|0|0
Frank Tsadjout|1999-07-28|27|ITA|ST|263|400|2027|left|190|||66,65,58,63,28,69,75,56|65|1|0|0
Armand Rada|2004-03-04|22|ALB|AM|263|1600|2026|right|184|||66,60,66,67,31,52,46,60|74|1|0|0
Nicolas Previtali|1996-11-14|30|ITA|CB|264|400|2028|right|182|||64,40,56,55,74,62,64,62|67|1|0|0
Niccolò Squizzato|2002-01-07|24|ITA|CM|264|800|2027|right|186|||56,55,72,68,54,60,67,67|69|1|0|0
Andrea Tiritiello|1995-03-28|31|ITA|CB|264|250|2026|right|188|||53,27,59,48,69,64,66,54|64|1|0|0
Davide Bariti|1991-07-07|35|ITA|AM|264|150|2027|right|173|||64,64,69,66,36,41,47,61|65|1|0|0
Luca Vignali|1996-01-11|30|ITA|RB|264|275|2026|right|183|||66,52,60,62,68,60,62,68|65|1|0|0
Giacomo Corona|2004-02-24|22|ITA|ST|264|1600|2027|right|195|87||70,61,62,66,26,61,66,64|74|1|0|0
Luigi Cuppone|1997-08-06|29|ITA|RW|264|325|2026|right|178|||71,60,57,69,31,46,57,63|65|1|0|0
Bernat Guiu|2000-09-20|26|ESP|LW|264|725|2028|right|179|||70,57,65,76,41,51,57,60|67|1|0|0
Edoardo Torrielli|1999-08-04|27|ITA|GK|264|250|2029|left|192|||68,61,67,58,72,58,51,53|65|1|0|0
Ivan Marconi|1989-10-25|37|ITA|CB|264|150|2027|left|182|||47,28,56,55,75,64,65,50|66|1|0|0
Mattia Tirelli|2002-06-30|24|ITA|RW|264|1200|2027|right|183|||73,60,62,70,35,57,55,65|73|1|0|0
Tommaso Annoni|2006-10-06|20|ITA|DM|264|950|2028|right|185|||53,45,51,50,64,63,76,61|72|1|0|0
Federico Del Frate|1999-12-23|27|ITA|GK|264|400|2027|right|185|||71,68,65,58,66,61,65,49|67|1|0|0
Luca Parodi|1995-04-06|31|ITA|RB|264|400|2027|right|169|||69,55,60,64,75,56,61,70|68|1|0|0
Andrea Franzoni|1998-11-05|28|ITA|AM|264|400|2029|right|187|||61,63,68,66,36,56,58,63|65|1|0|0
Stefano Di Mario|2004-05-24|22|ITA|CM|264|2400|2026|right|180|||62,62,74,63,57,54,63,72|77|1|0|0
Mattia Alborghetti|1996-10-14|30|ITA|LB|264|275|2027|left|183|||69,44,67,64,63,70,63,68|65|1|0|0
Mattia Valori|1996-04-15|30|ITA|CM|264|275|2027|left|0|||61,55,76,66,54,47,64,65|65|1|0|0
Francesco Forte|1993-05-01|33|ITA|ST|264|200|2027|left|190|||58,70,62,64,20,60,63,57|65|1|0|0
Mattia Motolese|1998-10-16|28|ITA|CB|264|1200|2029|right|189|||64,38,56,63,73,68,73,72|69|1|0|0
Gabriele Costa|2006-05-17|20|ITA|DM|264|4000|2028|right|184|||57,48,65,60,65,64,67,63|78|1|0|0
Lucas Felippe|2000-05-03|26|BRA|CM|264|550|2028|left|178|||61,55,70,70,63,55,60,73|66|1|0|0
Marwane Kritta|2006-06-09|20|ITA|CB|264|3200|2026|left|185|||64,27,59,59,64,65,64,57|77|1|0|0
Leonardo Benedetti|2000-06-06|26|ITA|DM|264|550|2026|right|182|||57,51,73,53,65,62,68,74|66|1|0|0
Simone Colombi|1991-07-01|35|ITA|GK|264|75|2026|right|188|||68,68,65,59,64,63,64,48|66|1|0|0
Francesco Mezzoni|2000-07-24|26|ITA|AM|264|400|2026|left|181|||65,59,69,67,37,55,57,63|65|1|0|0
Jozef Vojtek|2005-11-06|21|HUN|GK|265|1600|2028|right|191|||67,74,68,68,64,67,66,50|73|1|0|0
Valerio Mantovani|1996-07-18|30|ITA|CB|265|150|2027|right|180|||65,30,58,45,67,59,59,54|62|1|0|0
Ebrima Darboe|2001-06-06|25|GAM|DM|265|325|2029|right|178|||64,42,61,57,63,63,75,72|64|1|0|0
Vasile Mogoș|1992-10-31|34|ROU|CB|265|400|2027|right|186|||58,35,69,57,71,61,82,67|69|0|0|0
Karlo Butić|1998-08-21|28|CRO|ST|265|400|2029|left|187|||65,66,53,64,22,70,66,60|65|1|0|0
Lukas Grgić|1995-08-17|31|AUT|DM|265|600|2026|left|183|||66,56,70,74,68,68,75,70|69|0|0|0
Guido Gómez|1994-05-19|32|ITA|RW|265|200|2026|right|185|||70,58,62,67,28,46,56,60|64|1|0|0
Giacomo Manzari|2000-09-21|26|ITA|LW|265|325|2028|left|178|||74,66,63,59,33,46,47,62|64|1|0|0
Alessio Tribuzzi|1998-11-19|28|ITA|AM|265|325|2027|left|183|91||64,63,64,69,27,47,54,62|64|1|0|0
Moussa Mané|2004-07-08|22|ITA|RB|265|1600|2027|right|182|||70,45,56,61,66,63,59,66|74|1|0|0
Francesco Falbo|2004-03-13|22|ITA|GK|265|400|2028|left|185|||64,64,71,57,53,58,63,42|73|1|0|0
Francesco Vicari|1994-08-03|32|ITA|CB|265|325|2028|right|190|||50,39,57,48,74,70,62,57|67|1|0|0
Giulio Maggiore|1998-03-12|28|ITA|CM|265|475|2029|right|187|||64,58,71,70,61,66,67,63|66|1|0|0
Riccardo Burgio|2001-05-05|25|ITA|RB|265|400|2026|right|183|||59,43,62,70,68,63,60,70|65|1|0|0
Michele Cerofolini|1999-01-04|27|ITA|GK|265|400|2026|right|191|||68,71,67,57,69,63,61,46|67|1|0|0
Vincenzo Colangiuli|2001-07-12|25|ITA|CM|265|325|2028|left|181|||66,54,65,75,57,51,61,63|64|1|0|0
Alessandro Celli|1994-01-28|32|ITA|LB|265|200|2027|left|182|||65,47,60,64,65,65,62,67|64|1|0|0
Leonardo Mendicino|2006-06-25|20|ITA|DM|265|1600|2027|right|182|||52,50,57,58,60,64,75,58|73|1|0|0
Nicolò Cocetta|2003-12-19|23|ITA|CB|265|1200|2028|left|184|||46,29,53,50,73,65,62,56|72|1|0|0
Mirko Elia|2006-10-10|20|ITA|LB|265|2000|2027|left|174|68||70,49,61,54,62,53,50,58|78|1|0|0
Flavio Bianchi|2000-01-24|26|ITA|ST|265|400|2028|right|178|||68,65,60,68,24,60,64,55|65|1|0|0
Matteo Della Morte|1999-10-13|27|ITA|LW|265|650|2028|right|170|||73,61,69,69,31,37,48,69|67|1|0|0
Alessandro Micai|1993-07-24|33|ITA|GK|266|500|2027|right|186|||72,76,71,72,69,66,67,45|72|0|0|0
Damiano Cancellieri|2002-08-03|24|ITA|LB|266|650|2028|left|182|||68,40,64,59,67,55,60,65|68|1|0|0
Joselito|2004-02-09|22|ESP|DM|266|3200|2028|right|184|||50,46,68,66,65,69,75,73|75|1|0|0
Giuseppe Di Serio|2001-07-20|25|ITA|ST|266|475|2026|right|182|||73,70,58,56,20,60,65,56|66|1|0|0
Aldo Florenzi|2002-04-02|24|ITA|AM|266|950|2029|right|183|||63,60,73,66,35,55,60,67|66|1|0|0
Simone Mazzocchi|1998-08-17|28|ITA|ST|266|475|2026|right|180|||60,74,59,62,25,60,68,60|66|1|0|0
Alessandro Cardinali|2006-03-02|20|ITA|LW|266|2000|2027|right|174|||67,56,48,69,27,38,34,61|81|1|0|0
Motiejus Šapola|2001-09-03|25|LTU|CB|266|325|2027|right|183|85||63,37,59,54,68,61,64,67|64|1|0|0
Simone Bastoni|1996-11-05|30|ITA|CM|266|350|2028|left|181|||65,55,71,65,59,55,63,71|66|1|0|0
Pietro Candelari|2003-06-25|23|ITA|AM|266|1200|2026|right|171|||66,61,64,73,42,39,54,62|70|1|0|0
Giuseppe Ciocci|2002-01-14|24|ITA|GK|266|275|2027|right|193|||57,67,67,62,69,63,59,47|64|1|0|0
Sergio Kalaj|2000-01-28|26|ALB|CB|266|800|2026|right|193|||54,34,53,55,69,79,75,63|68|1|0|0
Carmelo Limonelli|2007-09-12|19|ITA|CM|266|1200|2027|right|188|||53,47,66,61,55,57,53,62|76|1|0|0
Massimo Zilli|2002-07-17|24|ITA|RW|266|800|2028|right|194|||64,62,64,69,38,45,59,73|70|1|0|0
Jérémy Oyono|2007-11-11|19|GAB|RB|266|3200|2026|right|176|69||67,44,61,67,62,61,61,57|78|1|0|0
Kevin Cannavò|2000-02-09|26|MLT|CM|266|400|2027|right|183|83||60,58,70,69,52,45,56,73|65|1|0|0
Aleš Matějů|1996-06-03|30|CZE|RB|266|350|2027|right|184|||65,49,68,64,67,62,66,70|66|1|0|0
Mattia Benvenuto|2004-03-21|22|ITA|LB|266|1200|2026|left|188|||61,39,59,62,65,58,66,62|74|1|0|0
Simone Giorgeschi|2006-12-23|20|ITA|CB|266|950|2026|right|0|||51,25,51,47,65,61,55,48|76|1|0|0
Samuele Capolupo|2003-01-01|23|ITA|CB|266|1600|2026|right|191|76||57,33,51,47,69,73,71,63|74|1|0|0
Mert Durmush|2005-10-25|21|BUL|RW|266|2400|2026|left|183|85||67,61,60,67,26,50,55,63|74|1|0|0
Denis Cazzadori|2004-10-10|22|ITA|ST|266|1200|2028|right|0|||63,66,58,59,18,59,61,66|78|1|0|0
Jacopo Furlan|1993-02-22|33|ITA|GK|267|75|2026|right|191|||63,63,71,67,60,66,68,40|65|1|0|0
Alessandro Tripaldelli|1999-02-09|27|ITA|LB|267|250|2028|left|182|||61,39,64,62,69,48,59,60|63|1|0|0
Paolo Rozzio|1992-07-22|34|ITA|CB|267|150|2027|left|190|||49,37,57,48,66,69,72,50|64|1|0|0
Lorenzo Crisetig|1993-01-20|33|ITA|DM|267|225|2028|left|184|||57,45,62,59,66,57,69,67|63|1|0|0
Thomas Henry|1994-09-20|32|FRA|ST|267|500|2026|right|192|||70,69,52,67,23,71,74,60|68|0|0|0
Francesco Borriello|2005-07-25|21|ITA|GK|267|950|2028|left|189|||62,68,70,58,57,62,66,45|72|1|0|0
Matteo Battistini|1994-02-18|32|ITA|CB|267|150|2027|left|187|||54,34,54,51,66,62,64,66|62|1|0|0
Danilo Quaranta|1997-03-23|29|ITA|RB|267|150|2027|right|192|||70,42,58,65,60,57,64,57|62|1|0|0
Michele Cavion|1994-12-08|32|ITA|CM|267|200|2028|right|180|||56,55,69,66,59,52,58,66|64|1|0|0
Lorenzo Libutti|1997-09-17|29|ITA|CB|267|225|2027|right|180|||51,30,59,54,68,62,64,56|63|1|0|0
Damiano Basili|2002-10-04|24|ITA|AM|267|650|2026|left|180|||68,62,69,63,36,51,52,60|65|1|0|0
Michele Castagnetti|1989-12-27|36|ITA|DM|267|700|2026|left|180|||57,52,77,73,70,63,80,73|72|0|0|0
Francesco Vallarelli|2005-07-13|21|ITA|CM|267|1200|2026|right|0|||59,61,63,59,57,47,60,66|73|1|0|0
Matteo Sorzi|2001-09-09|25|ITA|GK|267|150|2027|right|190|||60,61,62,56,55,59,56,39|61|1|0|0
Matteo Rover|1999-02-20|27|ITA|ST|267|550|2026|right|186|||64,66,55,64,25,71,71,66|66|1|0|0
Leon Šipoš|2000-02-28|26|CRO|RW|267|150|2026|right|193|||69,57,55,63,21,41,55,56|61|1|0|0
Massimo Bertagnoli|1999-02-26|27|ITA|CM|267|250|2027|right|178|||57,55,68,62,63,49,62,64|63|1|0|0
Fabio Ponsi|2001-02-12|25|ITA|LB|267|250|2027|right|186|||68,45,64,60,63,62,57,65|63|1|0|0
Matteo Tessitori|2001-08-17|25|ITA|DM|267|450|2028|right|172|||53,48,63,63,66,55,53,61|61|1|0|0
Natan Girma|2001-12-11|25|SUI|RW|267|325|2028|right|190|||68,54,57,67,31,42,48,61|62|1|0|0
Manolo Portanova|2000-06-02|26|ITA|CM|267|150|2028|right|183|||62,56,63,74,50,51,64,64|62|1|0|0
Tomas Lepri|2001-11-17|25|ITA|CB|267|325|2026|right|0|||55,28,50,44,64,69,66,48|62|1|0|0
Jonas Kersken|2000-09-01|26|GER|GK|268|400|2027|right|190|||75,60,65,63,68,64,61,49|67|1|0|0
Felix Hagmann|2004-01-29|22|GER|CB|268|2000|2027|right|178|||57,30,57,57,66,66,71,60|75|1|0|0
Joel Felix|1998-01-13|28|DEN|CB|268|325|2026|left|190|||58,31,52,50,71,63,61,65|64|1|0|0
Maximilian Bauer|2000-02-09|26|GER|CB|268|1500|2026|right|189|||63,30,61,52,72,70,70,61|69|0|0|0
Marvin Mehlem|1997-09-11|29|GER|AM|268|800|2026|right|174|||71,65,71,73,36,45,49,66|69|1|0|0
Henri Koudossou|1999-09-03|27|TOG|RB|268|1200|2026|right|180|||65,59,65,63,70,65,65,78|68|0|0|0
Sam Schreck|1999-01-29|27|GER|CM|268|325|2026|right|180|||55,50,70,65,58,56,68,72|64|1|0|0
David Min|1999-06-23|27|NED|ST|268|1500|2027|right|194|307||67,69,59,66,25,79,75,67|69|0|0|0
Jannik Rochelt|1998-09-27|28|GER|AM|268|725|2027|right|183|||65,63,71,68,39,46,52,68|67|1|0|0
Joel Grodowski|1997-11-30|29|GER|ST|268|275|2027|left|185|||60,71,55,58,19,60,69,59|64|1|0|0
Thaddäus-Monju Momuluh|2002-02-18|24|GER|RW|268|1600|2029|right|181|||77,62,60,72,43,45,56,72|72|1|0|0
Arne Sicker|1997-04-17|29|GER|LB|268|325|2029|left|184|||69,43,66,60,62,61,71,75|65|1|0|0
Maximilian Großer|2001-07-23|25|GER|DM|268|475|2027|right|189|||48,51,72,60,66,66,70,66|66|1|0|0
Stefano Russo|2000-06-29|26|GER|DM|268|550|2028|right|183|||52,57,64,65,69,67,68,66|66|1|0|0
Leon Schneider|2000-06-19|26|GER|RB|268|400|2027|right|184|||68,48,66,64,61,66,68,69|65|1|0|0
Benjamin Boakye|2005-03-07|21|GER|LW|268|1200|2028|right|180|||66,58,59,58,22,33,42,59|68|0|0|0
Tim Handwerker|1998-05-19|28|GER|LB|268|475|2028|left|182|||64,51,67,68,65,62,62,73|66|1|0|0
Isaiah Young|1998-03-30|28|USA|RW|268|725|2028|right|181|||75,59,66,68,34,47,48,65|67|1|0|0
Leon Jensen|1997-05-19|29|GER|CM|268|325|2026|right|175|||59,54,72,68,58,51,67,65|65|1|0|0
Marius Wörl|2004-04-05|22|GER|CM|268|3200|2027|right|178|||62,60,72,77,57,58,65,66|76|1|0|0
Till Wegener|2005-10-25|21|GER|CM|268|2800|2027|right|180|||56,59,75,62,60,53,59,64|82|1|0|0
Daniel Richter|2003-10-24|23|GER|DM|268|2000|2028|right|178|||63,53,70,65,65,68,63,74|74|1|0|0
Eyyüb Yasar|1996-06-12|30|TUR|AM|268|650|2028|right|175|||63,66,69,76,39,47,65,63|69|1|0|0
Philip Hildesheim|1998-12-01|28|GER|GK|268|550|2028|right|0|||75,65,70,58,68,61,64,44|69|1|0|0
Mino Jäger|2000-11-13|26|GER|GK|268|325|2026|right|0|||61,74,66,55,70,64,60,45|66|1|0|0
Marcel Lotka|2001-05-25|25|POL|GK|269|500|2027|right|190|||69,65,65,60,63,65,62,49|65|0|0|0
King Manu|2007-07-01|19|GER|CB|269|1200|2028|right|198|||49,27,56,43,55,70,70,56|77|1|0|0
Henry Rorig|2000-03-03|26|GER|RB|269|250|2029|left|181|||69,47,58,62,61,58,59,69|63|1|0|0
Tim Campulka|1999-04-28|27|GER|CB|269|150|2026|right|186|||49,27,49,41,68,58,67,61|62|1|0|0
Dominik Pelivan|1996-06-08|30|GER|CB|269|150|2026|right|185|||50,34,62,52,62,63,65,58|61|1|0|0
Jonas Hofmann|1997-02-07|29|GER|DM|269|550|2028|right|174|||57,45,67,65,72,50,57,76|67|1|0|0
Christian Kinsombi|1999-08-24|27|GER|LW|269|550|2028|right|177|||65,65,64,70,40,47,54,67|66|1|0|0
Lukas Michelbrink|2005-04-15|21|LTU|CM|269|2000|2027|right|181|||46,62,65,72,54,49,58,67|76|1|0|0
Lucas Copado|2004-01-10|22|GER|ST|269|2000|2026|right|181|||60,66,58,71,25,61,66,67|78|1|0|0
Tolcay Ciğerci|1995-01-24|31|TUR|AM|269|225|2026|left|180|||72,59,63,66,36,49,53,59|63|1|0|0
Moritz Hannemann|1996-05-28|30|GER|RW|269|400|2028|right|172|||78,64,64,66,31,36,53,64|67|1|0|0
Dmytro Bohdanov|2007-03-06|19|UKR|ST|269|2250|2026|left|184|97||62,63,50,56,14,61,63,51|77|1|0|0
Julian Guttau|1999-10-29|27|GER|DM|269|400|2027|right|180|||59,51,65,64,66,56,62,72|65|1|0|0
Erik Engelhardt|1998-04-18|28|GER|RW|269|325|2026|right|179|||75,59,69,60,36,44,48,61|64|1|0|0
Jannis Boziaris|2007-07-07|19|GER|AM|269|2250|2027|right|183|||58,56,62,64,36,45,52,62|79|1|0|0
Axel Borgmann|1994-07-08|32|GER|LB|269|225|2027|left|178|||70,43,66,64,59,47,49,67|63|1|0|0
Luca Erlein|2007-07-05|19|GER|RB|269|1300|2027|right|190|107||57,33,56,51,56,56,58,62|78|0|0|0
Fousseny Doumbia|2005-02-23|21|MLI|CB|269|2800|2026|left|190|101||51,33,54,49,68,68,72,54|79|1|0|0
Anderson Lucoqui|1997-07-06|29|ANG|LB|269|275|2026|left|181|||69,44,59,62,67,57,56,64|64|1|0|0
Kevin Kratzsch|2002-06-15|24|GER|GK|269|350|2027|right|188|||67,62,66,61,64,65,64,42|66|1|0|0
Max Böhnke|2005-02-03|21|GER|GK|269|1200|2027|right|193|||67,69,64,58,72,62,61,41|69|1|0|0
Justin Butler|2001-03-23|25|USA|LW|269|325|2027|left|185|||58,56,64,71,25,41,55,57|62|1|0|0
Leonardo Bittencourt|1993-12-19|33|GER|CM|269|900|2028|right|171|||67,63,83,72,62,57,68,61|71|0|0|0
Jannis Zaydan|2005-08-19|21|GER|CB|269|2800|2026|right|184|||52,23,55,47,71,61,68,57|74|1|0|0
Aaron Reschke|1998-12-15|28|GER|CM|269|250|2028|right|0|||55,53,68,65,60,57,63,68|63|1|0|0
Joey Taubeneck|2006-01-02|20|GER|RB|269|950|2027|right|187|||52,45,58,62,62,60,64,64|77|1|0|0
Hans Christian Bernat|2000-11-13|26|DEN|GK|270|225|2028|right|192|||64,60,70,59,63,63,61,47|64|1|0|0
Sebastian Jung|1990-06-22|36|GER|RB|270|275|2029|right|179|||59,52,62,77,75,54,64,67|68|1|0|0
Deniz Ofli|2007-03-29|19|TUR|LB|270|4000|2026|left|175|110||69,47,62,63,64,54,56,63|80|1|0|0
Héliton|1995-11-13|31|BRA|CB|270|1000|2028|left|196|||50,33,58,51,74,78,83,62|71|0|0|0
Kwon Hyeok-kyu|2001-03-13|25|KOR|DM|270|1000|2026|right|192|||57,54,63,60,70,73,79,68|67|0|0|0
Santeri Väänänen|2002-01-01|24|FIN|DM|270|900|2026|right|177|||55,50,69,71,62,62,63,67|68|0|0|0
Kevin Wiethaup|2005-02-18|21|GER|AM|270|2000|2027|right|175|||56,56,71,63,34,36,56,67|72|1|0|0
Moritz Broschinski|2000-09-23|26|GER|ST|270|600|2026|right|190|170||66,64,53,71,25,64,72,67|65|0|0|0
Marvin Wanitzek|1993-05-07|33|GER|CM|270|250|2026|right|179|||56,61,69,68,65,51,62,69|66|1|0|0
Noel Eichinger|2001-08-02|25|GER|ST|270|475|2026|right|183|||71,65,52,66,27,73,70,60|66|1|0|0
Shiō Fukuda|2004-04-08|22|JPN|ST|270|800|2026|right|178|||65,63,53,58,24,61,50,60|75|0|0|0
Paul Scholl|2006-07-23|20|GER|CB|270|2000|2029|right|193|||51,35,52,52,66,62,62,58|80|1|0|0
Eymen Laghrissi|2007-08-13|19|GER|RW|270|4000|2026|right|174|||68,56,61,67,32,38,41,66|78|1|0|0
Ferdinand Gebert|1996-03-05|30|GER|GK|270|200|2028|right|188|||66,72,69,60,54,61,62,47|66|1|0|0
Louey Ben Farhat|2006-07-19|20|GER|LW|270|1600|2029|right|175|102||72,50,59,63,20,30,41,55|75|1|0|0
Christoph Kobald|1997-08-18|29|AUT|CB|270|225|2027|right|184|||48,39,54,54,66,65,66,60|63|1|0|0
Tim Civeja|2002-01-04|24|ALB|CM|270|650|2026|right|180|||61,58,72,57,60,44,59,69|66|1|0|0
Sandro Trémoulet|1999-11-18|27|MAD|CB|270|350|2026|left|190|||57,28,48,55,66,72,73,62|65|0|0|0
Lilian Egloff|2002-08-20|24|GER|AM|270|1200|2026|right|182|||66,66,68,69,34,47,50,67|68|1|0|0
Danyal Zor|2002-04-11|24|GER|CM|270|950|2026|right|190|||56,57,71,66,62,59,67,73|72|1|0|0
John Davis Meyer|2000-10-11|26|GER|RW|270|400|2027|right|184|||71,63,64,65,32,50,63,60|65|1|0|0
Marcel Franke|1993-04-05|33|GER|CB|270|400|2026|right|183|||54,37,68,58,73,70,69,59|69|1|0|0
Robin Himmelmann|1989-02-05|37|GER|GK|270|75|2027|right|186|||69,72,62,61,59,63,65,46|66|1|0|0
Viktor Bergh|1999-06-27|27|SWE|LB|270|400|2029|left|172|||72,44,64,67,62,49,50,73|65|1|0|0
Rafael Pinto Pedrosa|2007-09-30|19|GER|RB|270|4000|2026|right|180|||66,43,62,61,64,61,69,69|80|1|0|0
Jason Ponente-Ramirez|2003-12-28|22|ITA|LW|270|2000|2029|left|182|||71,60,64,66,27,45,52,74|74|1|0|0
Niklas Sauter|2003-04-06|23|GER|GK|271|275|2029|right|186|||68,58,63,58,55,62,60,40|71|1|0|0
Joel Abu Hanna|1998-01-22|28|ISR|CB|271|350|2029|left|184|||55,39,58,60,69,65,68,63|65|0|0|0
Jonathan Wensing|2005-01-16|21|GER|LW|271|2800|2026|right|182|||69,70,58,64,31,49,59,61|74|1|0|0
Bryan Henning|1995-03-16|31|GER|CM|271|225|2026|right|172|||56,54,71,67,58,49,55,57|63|1|0|0
Daniel-Kofi Kyereh|1996-03-08|30|GHA|AM|271|100|2028|right|179|||61,60,69,71,35,39,46,61|65|0|0|0
Leonhard Münst|2002-01-22|24|GER|ST|271|800|2027|left|183|||69,68,54,58,19,70,60,62|65|1|0|0
Ismail Badjie|2001-12-08|25|GER|CM|271|475|2028|right|181|||60,55,69,68,63,58,64,74|66|1|0|0
Robin Meißner|1999-10-08|27|GER|ST|271|325|2026|right|182|||72,66,57,57,24,62,59,59|64|1|0|0
Bjarke Jacobsen|1993-08-21|33|DEN|DM|271|250|2027|right|190|||53,61,63,65,68,69,72,68|66|1|0|0
Luca Raimund|2005-04-09|21|GER|RW|271|400|2027|left|188|||57,51,53,60,23,43,41,58|69|0|0|0
Leon Flach|2001-02-28|25|USA|DM|271|1200|2026|left|178|||70,54,71,67,73,52,61,62|68|0|0|0
Leon Opitz|2005-04-11|21|GER|AM|271|600|2026|left|183|98||47,52,61,61,25,42,54,49|67|0|0|0
Theo Janotta|2006-09-07|20|GER|RB|271|950|2028|right|177|||69,39,55,50,59,45,53,64|71|1|0|0
Adrian Beck|1997-06-09|29|GER|AM|271|1500|2027|right|186|116||69,61,75,79,43,58,63,66|71|0|0|0
Bernd Riesselmann|1997-06-23|29|GER|RW|271|325|2027|right|176|||72,62,58,67,34,46,57,65|65|1|0|0
Tony Lesueur|2000-08-19|26|FRA|LW|271|150|2026|right|177|||66,54,57,70,26,34,44,61|62|1|0|0
Jannik Müller|1994-01-18|32|GER|CB|271|250|2027|right|187|||48,28,63,53,70,62,66,51|65|1|0|0
Niklas Wiemann|2007-11-10|19|GER|RB|271|2250|2027|right|170|||69,40,54,69,58,43,46,59|76|1|0|0
Fridolin Wagner|1997-09-23|29|GER|CM|271|275|2027|right|182|||59,52,65,65,63,52,69,71|64|1|0|0
Robin Fabinski|1997-07-11|29|GER|LB|271|325|2027|left|188|||66,46,61,63,67,63,65,66|65|1|0|0
Konrad Faber|1997-11-14|29|GER|CB|271|275|2029|right|179|||53,36,60,50,69,66,59,55|64|1|0|0
Patrick Kammerbauer|1997-02-11|29|GER|DM|271|325|2026|right|174|||59,56,64,61,68,61,62,72|65|1|0|0
Jonas Krumrey|2003-11-25|23|GER|GK|271|1200|2026|right|191|121||72,61,66,61,66,58,59,49|69|0|0|0
Luca Böggemann|2001-10-25|25|GER|GK|271|200|2028|right|187|||63,64,65,56,65,60,64,43|64|1|0|0
Elias Bakatukanda|2004-04-13|22|COD|CB|271|300|2027|right|193|105||45,23,51,44,59,57,59,45|68|0|0|0
Jonathan Gómez|2003-09-01|23|USA|LB|271|800|2027|left|178|203||58,48,64,60,64,54,50,64|67|0|0|0
Lasse Rieß|2001-07-27|25|GER|GK|272|500|2026|right|191|||70,71,63,57,61,66,61,48|67|0|0|0
Steven van der Sloot|2002-07-06|24|NED|RB|272|1200|2027|right|175|||74,53,65,64,66,61,54,73|76|1|0|0
Dominique Heintz|1993-08-15|33|GER|CB|272|600|2027|left|188|||53,42,63,56,73,77,76,64|71|0|0|0
Lukas Bornschein|2006-07-24|20|GER|CB|272|2000|2027|right|198|271||50,32,51,50,59,77,68,59|73|1|0|0
Andreas Müller|2000-07-20|26|GER|DM|272|325|2026|right|173|270||57,51,62,66,64,66,68,72|64|1|0|0
Erik Wekesser|1997-07-03|29|GER|LB|272|650|2029|left|186|||66,51,72,70,65,61,66,75|68|1|0|0
Jorrit Hendrix|1995-02-06|31|NED|DM|272|275|2026|left|182|||53,55,64,64,70,57,70,69|66|1|0|0
Eric Hottmann|2000-02-08|26|GER|RW|272|800|2026|right|187|||69,66,69,68,35,60,56,70|68|1|0|0
Philipp Förster|1995-02-04|31|GER|AM|272|325|2028|left|189|||60,64,68,71,29,46,59,69|67|1|0|0
Lukas Eixler|2001-07-07|25|GER|LW|272|475|2028|right|183|||68,58,63,72,31,45,55,67|66|1|0|0
Jomaine Consbruch|2002-01-26|24|GER|CM|272|950|2027|right|174|||65,58,72,70,60,42,51,67|71|1|0|0
Tim Oberdorf|1996-08-16|30|GER|CB|272|225|2026|right|185|||51,30,56,55,64,68,65,61|63|1|0|0
Marcel Benger|1998-07-02|28|GER|DM|272|475|2026|right|188|||57,52,68,68,62,65,76,74|66|1|0|0
Louis Lord|2001-08-04|25|GER|GK|272|150|2027|left|190|||58,61,60,62,61,65,60,41|61|1|0|0
Filimon Gerezgiher|2000-07-04|26|ERI|LW|272|800|2029|left|193|||69,68,67,69,26,59,63,67|68|1|0|0
Fabian Schleusener|1991-10-24|35|GER|ST|272|250|2026|right|186|||64,73,59,68,26,59,67,62|68|1|0|0
Matthias Zimmermann|1992-06-16|34|GER|RB|272|225|2029|right|177|||58,53,66,68,73,61,68,68|67|1|0|0
Sascha Risch|2000-04-13|26|GER|LB|272|550|2029|left|175|||71,44,66,72,61,50,45,79|66|1|0|0
Kilian Sauck|2006-11-18|20|GER|RW|272|3200|2027|right|175|||68,60,62,66,29,34,43,64|76|1|0|0
Hamza Anhari|2004-01-30|22|MAR|AM|272|2000|2029|right|178|||73,63,62,70,32,42,55,65|76|1|0|0
Milán Czakó|2006-01-25|20|HUN|GK|272|400|2026|right|192|||65,57,60,50,62,64,63,33|75|1|0|0
Noah Egouli|2003-08-09|23|GER|CB|272|2000|2029|right|190|||56,40,59,51,70,72,70,58|71|1|0|0
Morten Behrens|1997-04-01|29|GER|GK|273|225|2027|right|193|||67,62,67,56,69,64,58,47|65|1|0|0
Tim Dietrich|2001-07-08|25|GER|RB|273|250|2028|right|182|||63,49,63,54,68,57,61,67|63|1|0|0
Antonio Tikvić|2004-04-21|22|CRO|CB|273|700|2027|left|195|||53,37,52,46,60,67,59,54|70|0|0|0
Wesley Adeh|2007-01-08|19|GER|DM|273|250|2026|right|187|98||48,42,56,46,55,54,49,57|72|0|0|0
Joshua Mees|1996-04-15|30|GER|LW|273|150|2029|left|180|||59,58,64,69,29,38,49,58|62|1|0|0
Marvin Schulz|1995-01-15|31|GER|RW|273|700|2028|right|186|||77,68,68,68,37,51,52,67|69|0|0|0
Oscar Vilhelmsson|2003-10-02|23|SWE|ST|273|1200|2027|left|188|||70,64,51,67,32,68,68,69|71|1|0|0
Charalambos Makridis|1996-07-05|30|GER|LW|273|275|2027|left|180|||69,61,66,65,33,45,51,62|65|1|0|0
Simon Scherder|1993-04-02|33|GER|CB|273|200|2028|right|189|||51,28,64,50,69,64,64,51|64|1|0|0
Torge Paetow|1995-08-14|31|GER|CB|273|250|2027|right|188|||65,36,51,49,69,60,68,66|64|1|0|0
Mika Stuhlmacher|2001-02-14|25|GER|CM|273|325|2027|right|184|||49,48,74,67,53,50,66,66|64|1|0|0
Mikail Demirhan|2004-12-27|21|GER|CM|273|1600|2026|right|176|||66,53,64,69,57,49,56,64|73|1|0|0
Ryan Johansson|2001-02-15|25|IRL|RB|273|325|2026|right|186|||65,54,55,67,65,55,62,71|64|1|0|0
Rico Preißinger|1996-07-21|30|GER|DM|273|350|2027|right|185|||56,55,62,60,65,74,78,73|66|1|0|0
Malik Batmaz|2000-03-17|26|TUR|ST|273|325|2026|right|178|||64,65,57,68,27,62,63,58|64|1|0|0
Luca Bolay|2003-09-03|23|GER|CB|273|800|2028|right|185|||55,33,63,57,67,60,63,59|69|1|0|0
Felix Higl|1997-01-08|29|GER|ST|273|325|2027|right|194|||67,68,53,60,18,68,67,62|65|1|0|0
Niklas Varelmann|2004-01-11|22|GER|RB|273|1200|2029|right|186|||62,40,59,62,62,62,61,68|67|1|0|0
Matthis Harsman|1999-10-08|27|GER|GK|273|275|2027|right|190|||67,63,62,62,75,71,62,55|66|1|0|0
Paul Ervens|2001-07-12|25|GER|GK|273|250|2029|right|185|||69,66,65,64,57,59,62,46|65|1|0|0
Romario Rösch|1999-07-01|27|GER|AM|273|250|2026|right|182|||55,64,68,62,39,51,62,57|63|1|0|0
Samuel Althaus|2005-05-16|21|GER|CM|273|4000|2027|right|169|||68,61,67,74,54,49,57,73|80|1|0|0
Florian Escales|1996-02-03|30|FRA|GK|274|75|2027|right|184|||65,62,67,63,55,58,60,41|63|1|0|0
Ahmed Kashi|1988-11-18|38|ALG|DM|274|150|2027|right|178|||62,51,69,64,66,54,67,74|66|1|0|0
François Lajugie|1996-05-31|30|FRA|CB|274|275|2027|left|190|||50,37,51,50,71,66,64,58|64|1|0|0
Alan Mondesir|2001-06-21|25|FRA|RW|274|250|2028|right|183|||72,62,56,63,27,42,52,58|63|1|0|0
Alexis Casadei|2002-11-08|24|FRA|CM|274|475|2029|right|0|||56,63,64,69,58,49,62,68|64|1|0|0
Thibault Rambaud|1997-04-19|29|FRA|RW|274|400|2028|right|192|||72,69,59,65,37,52,58,66|66|1|0|0
Souleymane Fofana|2005-06-02|21|CIV|AM|274|2000|2027|right|177|||66,60,63,68,34,36,56,58|75|1|0|0
Kadan Young|2006-01-19|20|ENG|LW|274|200|2026|right|176|1||58,51,48,57,15,33,36,50|69|0|0|0
Mohamed Koné|2003-08-09|23|CIV|CM|274|475|2027|right|0|||57,55,69,57,52,46,58,67|70|1|0|0
Pascal Mozie|2008-05-06|18|POL|DM|274|600|2026|left|186|||52,41,53,47,58,46,52,56|79|0|0|0
Thomas Callens|1998-09-06|28|FRA|GK|274|150|2028|left|182|||66,69,65,61,58,55,59,46|64|1|0|0
Zépiqueno Redmond|2006-06-22|20|NED|ST|274|2000|2029|right|184|1||68,58,55,62,20,56,67,55|73|1|0|0
Kilyan Jusseron-Veniere|2004-01-25|22|FRA|AM|274|800|2027|left|174|||62,56,62,69,32,36,44,59|75|1|0|0
Adam Yahi|2004-10-01|22|FRA|ST|274|1600|2028|right|189|||60,64,53,68,16,66,67,61|76|1|0|0
Esteban Marre|2005-01-25|21|FRA|CB|274|2000|2027|right|197|||50,23,53,43,66,68,67,50|78|1|0|0
Clément Billemaz|1998-09-22|28|FRA|LW|274|325|2026|left|175|||67,62,70,62,31,42,48,65|64|1|0|0
Nolan Ferro|2001-06-17|25|FRA|CM|274|325|2028|right|0|||58,56,67,63,57,53,58,64|62|1|0|0
Paul Venot|2001-05-20|25|FRA|CM|274|325|2028|right|0|||51,52,66,65,61,49,54,68|62|1|0|0
Jonathan Do Marcolino|2006-05-10|20|GAB|LB|274|3200|2026|left|186|||62,45,59,65,67,65,58,66|77|1|0|0
Julien Kouadio|1999-09-22|27|CTA|CB|274|550|2028|right|175|||61,32,63,51,69,59,73,61|66|1|0|0
Antoine Larose|2001-06-26|25|FRA|ST|274|475|2026|right|184|||71,65,55,66,32,66,66,62|66|1|0|0
Matéo Gonzalez|2007-09-14|19|FRA|GK|274|400|2029|right|195|||58,57,59,51,63,61,53,40|78|1|0|0
David Oduro|2006-06-12|20|GHA|LB|274|3200|2028|left|174|||69,37,65,62,63,44,48,66|76|1|0|0
Esteban Riou|2001-06-25|25|FRA|CB|274|325|2029|right|0|||59,37,53,41,70,60,67,67|64|1|0|0
Thibault Delphis|2001-05-07|25|FRA|CB|274|400|2028|right|185|||55,33,53,49,73,58,66,55|65|1|0|0
Moïse Sahi Dion|2001-12-20|25|CIV|ST|274|700|2028|left|175|||73,67,62,65,29,62,68,64|67|0|0|0
Xavier Lenogue|1996-12-27|29|MTQ|GK|275|225|2026|right|194|||62,67,64,65,68,65,60,43|65|1|0|0
Jonathan Kapenga|2001-03-02|25|FRA|CB|275|325|2028|right|0|||54,36,58,49,69,59,68,57|64|1|0|0
Aymane Nassiri|2001-03-26|25|FRA|RW|275|450|2029|right|167|||69,57,54,63,20,29,38,66|61|1|0|0
Jonas Martin|1990-04-09|36|FRA|DM|275|300|2028|right|184|||49,60,73,67,72,69,77,62|69|0|0|0
Martin Lecolier|2005-02-16|21|FRA|ST|275|1600|2028|right|186|||60,67,47,63,20,54,62,59|78|1|0|0
Abdel Hbouch|2001-10-21|25|FRA|CM|275|325|2028|left|179|||63,58,63,71,56,48,63,75|64|1|0|0
Noah Fatar|2007-09-22|19|FRA|RW|275|4000|2026|left|170|||70,61,56,67,23,29,39,58|81|1|0|0
Julien Boyer|1998-04-10|28|FRA|LB|275|950|2027|left|176|||66,49,71,68,68,56,60,73|68|1|0|0
Ludéric Etonde|2000-08-30|26|FRA|ST|275|325|2027|right|190|||66,66,61,62,24,62,65,60|64|1|0|0
Joffrey Bultel|2001-06-27|25|FRA|AM|275|325|2027|right|175|||64,55,67,63,34,49,47,64|62|1|0|0
Adrien Pinot|2001-05-06|25|FRA|CB|275|400|2028|right|194|||50,36,58,47,67,72,72,60|65|1|0|0
Ibrahim Koné|1989-12-05|37|GUI|GK|275|50|2028|left|190|||67,68,60,54,58,62,56,46|63|1|0|0
Benjamin Bešić|2007-08-03|19|BIH|LW|275|1200|2029|right|180|||62,54,60,63,26,45,48,54|78|1|0|0
Demba Thiam|1989-12-02|37|FRA|LB|275|150|2027|left|179|||66,51,66,67,62,68,59,73|65|1|0|0
Nolan Binet|2001-03-05|25|FRA|CM|275|350|2026|left|0|||51,48,66,58,50,44,65,74|60|1|0|0
Théo Brusco|2001-06-03|25|FRA|CB|275|450|2026|right|0|||49,33,54,47,66,61,63,51|61|1|0|0
Aurélien Platret|2003-12-12|23|FRA|RB|275|800|2026|right|185|||57,42,64,60,65,51,67,73|66|1|0|0
Sonny Duflos|2001-10-21|25|FRA|CB|275|325|2029|left|194|||58,34,61,50,62,70,73,63|64|1|0|0
Louis Siliadin|2001-09-28|25|FRA|CB|275|450|2029|right|0|||53,42,49,47,65,62,64,57|61|1|0|0
Antoine Kerriou|2001-02-21|25|FRA|CB|275|250|2026|right|189|||62,34,57,43,63,65,71,54|63|1|0|0
Oscar Lenne|2006-09-09|20|FRA|LB|275|1200|2029|left|183|||59,40,56,55,65,55,51,52|76|1|0|0
Sohan Paillard|2001-12-02|25|FRA|DM|275|450|2026|right|180|||54,42,63,64,63,52,64,58|61|1|0|0
Mathieu Mion|2003-04-02|23|FRA|RB|275|800|2026|right|178|||61,38,61,66,65,59,53,66|71|1|0|0
Théo Epailly|1999-02-10|27|FRA|LW|275|400|2026|right|178|||68,65,69,64,34,40,51,63|65|0|0|0
Zoran Moco|2003-06-27|23|GLP|RB|275|475|2027|right|181|||58,37,61,59,62,57,63,73|67|1|0|0
Blondy Nna Noukeu|2001-09-17|25|CMR|GK|275|200|2028|right|195|||68,60,65,52,65,57,59,52|64|1|0|0
Teddy Bartouche|1997-11-12|29|GLP|GK|276|325|2026|left|178|||64,71,73,63,63,63,70,49|67|1|0|0
Erwin Koffi|1995-01-10|31|FRA|RB|276|325|2026|right|175|||72,45,67,64,68,51,57,73|67|1|0|0
Jérémie Matumona|2001-05-18|25|FRA|CB|276|250|2027|right|0|||57,36,58,54,64,65,68,62|63|1|0|0
Dylan Louiserre|1995-02-02|31|FRA|DM|276|325|2029|right|172|||61,51,72,64,65,55,64,76|67|1|0|0
Tuomas Ollila|2000-04-25|26|FIN|LB|276|400|2026|left|175|||60,45,62,68,69,50,63,63|64|0|0|0
Darly Nlandu|2000-07-14|26|FRA|CM|276|200|2026|left|173|||59,57,69,68,61,49,57,61|64|0|0|0
Donatien Gomis|1994-11-07|32|SEN|CB|276|275|2027|right|188|||46,30,59,47,72,69,67,52|66|1|0|0
Florent Sanchez Da Silva|2003-04-02|23|FRA|CM|276|950|2026|right|178|||55,54,70,63,60,54,64,69|69|1|0|0
Amine Hemia|1998-01-22|28|FRA|AM|276|325|2027|left|178|||67,62,69,65,33,46,52,55|64|1|0|0
Teddy Averlant|1999-10-02|27|GAB|LW|276|400|2026|left|180|||74,59,58,68,35,42,61,65|65|1|0|0
Adrián Ortolá|1993-08-20|33|ESP|GK|276|125|2028|left|187|||69,66,64,59,64,67,60,47|66|1|0|0
Amadou Samoura|2003-11-21|23|FRA|ST|276|2400|2026|right|188|||62,70,60,65,27,72,77,65|73|1|0|0
Stanislas Kielt|2002-06-03|24|FRA|RW|276|650|2026|right|171|||66,62,67,64,42,38,48,63|64|1|0|0
Samir Ben Brahim|2003-01-22|23|FRA|DM|276|1200|2028|left|184|||50,54,70,59,65,64,64,67|73|1|0|0
Tanguy Ahile|2001-05-13|25|FRA|AM|276|475|2028|right|180|||65,64,66,71,38,47,52,62|66|1|0|0
Brandon Bokangu|2002-01-28|24|COD|ST|276|650|2028|left|184|||66,62,61,65,29,68,70,66|70|1|0|0
Jasser Chamakh|2005-10-16|21|FRA|CM|276|2000|2026|right|190|||55,58,63,66,56,60,62,75|77|1|0|0
Jeovanni Dianganga|2001-04-11|25|BEL|CB|276|475|2027|right|0|||55,33,56,58,72,64,65,64|66|1|0|0
Tom Ducrocq|1999-08-25|27|FRA|CM|276|550|2026|right|176|||64,58,70,69,58,50,61,75|66|1|0|0
Gautier Ott|2002-01-07|24|FRA|LW|276|800|2027|right|175|||68,58,62,71,24,37,43,62|70|1|0|0
Joël Matondo|2001-11-19|25|FRA|DM|276|475|2027|right|189|||60,56,63,63,65,66,78,70|66|1|0|0
Ibrahima Diakité|2001-10-01|25|FRA|RB|276|475|2028|right|180|||73,54,61,68,64,54,58,68|66|1|0|0
Nathan Fondja|2002-08-24|24|FRA|LB|276|650|2027|left|175|||67,44,61,70,61,59,60,72|68|1|0|0
Albin Demouchy|2001-05-01|25|FRA|CB|276|325|2027|right|183|||60,34,63,53,68,62,60,60|64|1|0|0
Vimoj Muntu Wa Mungu|2001-09-18|25|FRA|CB|276|325|2026|right|0|||52,35,58,57,63,71,71,48|64|1|0|0
Noah Marec|2007-08-19|19|FRA|GK|276|475|2026|right|0|||69,60,58,53,53,53,55,36|76|1|0|0
Quentin Braat|1997-07-06|29|FRA|GK|277|150|2026|right|193|||66,56,68,61,66,67,62,42|64|1|0|0
Raphaël Lipinski|2002-07-30|24|FRA|LB|277|800|2029|left|181|||70,48,63,68,63,62,63,64|72|1|0|0
Mathis Magnin|2003-07-18|23|SUI|CB|277|800|2026|left|185|||57,36,61,56,67,58,64,52|70|1|0|0
Mohamed Sylla|2006-09-03|20|FRA|RB|277|2000|2026|right|178|||63,39,53,63,63,46,55,68|78|1|0|0
Jordan Mendes|2004-03-07|22|CPV|DM|277|1200|2027|right|180|||51,48,65,58,63,61,68,69|69|1|0|0
Kenny Nagera|2002-02-21|24|FRA|ST|277|950|2029|right|177|||69,70,55,61,27,65,63,53|70|1|0|0
Damjan Pavlović|2001-07-09|25|SRB|DM|277|350|2026|right|179|||58,49,62,59,66,57,61,69|63|0|0|0
Nachon Nsingi|2001-04-24|25|BEL|ST|277|300|2026|right|176|||68,62,59,66,25,62,63,65|64|0|0|0
Mathis Saka|2006-09-20|20|FRA|AM|277|150|2028|right|172|144||54,46,58,54,17,38,34,46|66|0|0|0
Mathis Touho|2004-11-24|22|FRA|RW|277|1600|2027|right|185|||69,67,64,62,28,49,51,58|74|1|0|0
Corentin Issanchou|2003-05-17|23|FRA|RW|277|650|2027|right|170|||69,58,62,62,27,39,41,66|72|1|0|0
Jean Lambert Evans|1998-12-17|28|FRA|CB|277|400|2027|right|180|||59,35,58,55,72,60,62,63|65|1|0|0
Lucas Margueron|2001-05-06|25|FRA|GK|277|200|2027|right|189|||65,62,58,54,66,62,62,46|63|1|0|0
Dylan Vangi|2006-10-28|20|FRA|CB|277|950|2026|right|180|||63,29,58,40,61,58,59,54|77|1|0|0
Hermann Tebily|2002-01-24|24|FRA|LW|277|800|2028|right|183|||67,58,58,73,30,42,52,69|72|1|0|0
Ryan Ponti|1998-06-22|28|MAD|LB|277|250|2027|left|185|||68,44,61,57,62,63,60,69|63|1|0|0
Kélian Nsona|2002-05-11|24|FRA|LW|277|600|2026|right|189|||69,59,62,69,32,39,53,60|69|0|0|0
Octave Joly|2001-07-07|25|FRA|CM|277|325|2028|right|0|||58,57,68,66,53,47,61,63|62|1|0|0
Cheick Doumbia|2001-10-17|25|MLI|RB|277|450|2029|right|178|||63,44,55,66,66,50,58,56|61|1|0|0
Loni Laurent|2002-09-22|24|FRA|CB|277|600|2027|right|185|||48,37,54,51,66,62,63,62|62|1|0|0
Marco Essimi|1999-02-18|27|FRA|LW|277|550|2029|left|182|||68,59,70,68,32,57,55,66|66|1|0|0
Steven Luyambula|2001-04-14|25|FRA|CB|277|325|2028|left|185|||56,34,44,47,74,58,67,57|64|1|0|0
Antonin Cartillier|2004-06-23|22|FRA|LB|277|2400|2026|left|176|||67,47,64,64,67,58,63,70|75|1|0|0
Enzo Crombez|2002-09-05|24|FRA|GK|277|200|2029|left|187|||67,63,60,60,60,56,62,37|63|1|0|0
Yanis Dahalani|2004-06-03|22|FRA|CM|277|1600|2026|right|181|||53,64,72,62,57,54,60,65|73|1|0|0
Théo De Percin|2001-02-02|25|FRA|GK|278|400|2028|right|185|129||67,70,67,60,57,62,56,39|65|0|0|0
Noah Zilliox|2001-06-01|25|FRA|CB|278|325|2026|right|0|||58,34,60,54,61,65,70,62|62|1|0|0
Hamidou Makalou|2006-07-15|20|MLI|DM|278|1000|2028|right|164|||54,42,57,55,54,55,59,57|74|0|0|0
Anthony Roncaglia|2000-08-30|26|FRA|CB|278|550|2027|left|180|||60,38,56,56,72,63,65,60|66|1|0|0
Clément Rodrigues|2000-12-04|26|FRA|ST|278|325|2027|right|184|||58,67,55,62,23,66,68,63|64|1|0|0
Félix Tomi|2000-08-31|26|FRA|AM|278|550|2026|right|181|||70,57,72,66,35,47,53,66|66|1|0|0
Alexandre Zaouai|2004-05-14|22|CIV|CM|278|800|2026|right|183|||43,57,68,58,61,55,59,62|70|1|0|0
Maxime Blé|2003-09-02|23|FRA|LW|278|800|2027|right|182|||63,62,66,64,33,44,50,54|67|1|0|0
Lakhdar Belal|2006-04-12|20|FRA|AM|278|800|2026|right|181|||57,48,61,63,20,39,40,46|72|1|0|0
Cléo Mélières|2005-08-14|21|FRA|RB|278|2000|2026|right|175|148||68,48,54,64,63,61,61,72|74|1|0|0
Daouda Tamba|2003-02-27|23|SEN|ST|278|475|2026|right|190|||55,62,58,58,21,68,70,60|70|1|0|0
Sacha Contena|2001-09-03|25|FRA|GK|278|200|2027|right|183|||62,61,63,53,61,59,59,42|62|1|0|0
Joachim Eickmayer|1993-01-11|33|FRA|DM|278|200|2027|right|178|||57,56,61,65,67,54,68,63|64|1|0|0
Ruben Beliandjou|2001-10-09|25|FRA|RW|278|400|2027|right|182|||70,63,57,69,30,41,55,56|65|1|0|0
Gustave Akueson|1995-12-20|31|TOG|CB|278|325|2027|right|190|||53,29,59,46,71,73,70,58|67|1|0|0
Nassim Douce Boumaza|2003-04-05|23|FRA|RB|278|650|2029|right|176|||65,36,69,62,60,53,55,64|68|1|0|0
Isaac Monnier|2006-09-09|20|FRA|LB|278|1200|2028|left|184|135||59,42,54,56,62,55,51,63|76|1|0|0
Erawan Garnier|2006-01-05|20|THA|RW|278|200|2026|right|182|||60,46,54,56,26,45,48,53|69|0|0|0
Dramane Diarra|2002-07-19|24|MLI|CM|278|600|2027|right|184|||63,51,65,65,54,56,60,69|64|1|0|0
Matteo Petrignani|2005-11-08|21|FRA|CM|278|1200|2028|right|191|||54,51,65,58,53,52,63,68|72|1|0|0
Mohamed Boumaaoui|2001-06-02|25|FRA|LW|278|450|2027|left|182|||57,60,63,67,26,47,53,56|61|1|0|0
Luca Pausé|2007-08-13|19|FRA|GK|278|475|2027|right|194|||63,64,58,54,62,55,55,40|76|1|0|0
Victor Delins|2001-06-25|25|FRA|GK|279|200|2026|right|193|||59,67,61,56,61,60,57,37|62|1|0|0
Adrien Julloux|2001-05-24|25|FRA|RB|279|325|2027|right|187|||65,41,63,62,60,55,63,69|62|1|0|0
Keny Mbala|2001-05-10|25|FRA|CB|279|325|2027|right|190|||41,35,57,49,63,71,67,64|62|1|0|0
Thomas Monconduit|1991-02-10|35|FRA|DM|279|150|2027|right|184|||53,52,59,63,65,64,67,68|63|1|0|0
Gatien Foll|2002-01-17|24|FRA|AM|279|650|2026|right|184|||60,59,69,68,36,52,57,60|69|1|0|0
Ćazim Suljić|1996-10-29|30|BIH|CM|279|350|2026|right|178|||56,55,74,65,63,51,56,70|66|1|0|0
Anthony Ribelin|1996-04-08|30|FRA|RW|279|275|2027|right|177|||75,53,64,65,37,41,44,65|64|1|0|0
Mathis Colin|2001-08-04|25|FRA|LW|279|250|2026|right|171|||68,54,63,68,25,30,46,67|63|1|0|0
Calvin Obin|2003-08-12|23|FRA|GK|279|400|2028|right|191|||61,68,65,51,64,62,61,39|71|1|0|0
Alexis Giacomini|2003-12-19|23|FRA|AM|279|650|2027|right|178|||61,60,61,68,30,42,54,58|71|1|0|0
Messy Manitu|2005-10-07|21|COD|CM|279|1600|2027|right|175|||63,53,66,71,52,52,58,61|74|1|0|0
Lucas Llort|2004-09-11|22|FRA|LB|279|650|2027|left|178|||59,42,61,59,65,51,53,61|69|1|0|0
Rémy Boissier|1994-02-22|32|FRA|CB|279|200|2028|right|178|||49,33,66,52,66,63,68,54|64|1|0|0
Nolan Hérissé|2001-10-01|25|FRA|CM|279|250|2028|right|174|||62,54,69,67,56,52,60,60|63|1|0|0
Enzo Somon|2006-03-15|20|FRA|DM|279|650|2026|left|180|||44,43,56,52,58,52,64,61|72|1|0|0
Enzo Genton|2006-03-31|20|FRA|CB|279|1600|2029|right|188|135||55,29,55,47,63,58,61,52|76|1|0|0
Christ Letono|2001-07-13|25|CMR|RW|279|325|2027|right|171|||66,62,58,65,32,39,44,58|62|1|0|0
Ely Julien|2001-08-09|25|FRA|LW|279|325|2029|left|171|||70,52,61,64,31,34,52,61|62|1|0|0
Amine Chabane|2006-08-15|20|MAR|CB|279|2000|2027|right|191|||50,28,54,51,60,66,74,57|76|1|0|0
Yannick Pandor|2001-05-01|25|COM|GK|279|400|2026|left|192|||68,65,66,56,75,60,59,46|67|0|0|0
Nathan Talbot|2003-08-08|23|FRA|RB|279|1200|2028|right|175|||74,47,60,66,63,49,54,69|71|1|0|0
Yanis Rafii|2005-01-28|21|FRA|ST|279|2000|2026|right|182|||64,65,58,63,24,60,60,59|74|1|0|0
Marcos Lavín|1996-09-02|30|ESP|GK|280|275|2028|right|187|||64,75,70,63,69,66,64,55|68|1|0|0
Nikos Michelis|2001-03-23|25|GRE|CB|280|400|2026|left|192|||60,19,56,55,66,71,71,58|65|1|0|0
Miguel Ángel Brau|2001-12-27|24|ESP|LB|280|2400|2026|left|183|6||69,44,65,72,74,69,67,68|77|1|0|0
Pedro Barcelos|1996-01-19|30|BRA|CB|280|400|2027|left|188|||57,37,62,56,70,66,72,64|67|1|0|0
André Ceitil|1995-03-11|31|POR|DM|280|275|2026|right|184|||50,57,59,64,73,56,69,73|66|1|0|0
Luís Silva|1992-09-29|34|POR|CM|280|75|2027|left|184|||42,57,78,67,56,54,62,63|65|0|0|0
Cihan Kahraman|1998-10-08|28|TUR|AM|280|475|2029|right|175|||69,65,67,70,32,46,48,64|66|1|0|0
Mohamed Bouldini|1995-11-27|31|MAR|ST|280|250|2026|right|187|||65,64,60,62,25,64,65,59|64|1|0|0
Álvaro Zamora|2002-03-09|24|CRC|LW|280|1300|2029|right|180|||68,60,63,74,33,43,54,66|76|0|0|0
Juan Soriano|1997-08-23|29|ESP|GK|280|1000|2026|right|185|||65,73,73,64,69,70,72,57|69|0|0|0
Soufiane Messeguem|2001-02-05|25|GER|CM|280|400|2029|right|180|||66,64,67,70,54,51,56,72|65|1|0|0
Valery Fernández|1999-11-23|27|ESP|RW|280|1000|2027|right|179|||74,64,64,69,38,46,59,74|68|0|0|0
Cristian Ferreira|1999-09-12|27|ARG|CM|280|225|2027|right|172|||65,56,71,69,57,52,53,59|64|0|0|0
Tomás Domingos|1999-05-01|27|POR|RB|280|325|2028|right|175|||72,48,61,65,65,45,53,65|64|1|0|0
Nils Mortimer|2001-06-11|25|ESP|RW|280|400|2027|left|178|||77,63,55,66,30,43,55,55|65|1|0|0
Andro Babić|2004-09-08|22|CRO|DM|280|1600|2029|right|181|||48,46,68,60,65,59,66,65|73|1|0|0
João Guilherme|2000-10-30|26|BRA|LW|280|725|2026|left|180|||69,59,70,72,34,40,51,60|67|1|0|0
André Clóvis|1997-11-21|29|BRA|ST|280|650|2027|right|186|||66,70,60,71,22,63,68,61|68|1|0|0
Anthony Correia|1999-09-06|27|FRA|CB|280|650|2028|right|185|||60,35,60,52,74,61,66,69|67|1|0|0
Rúben Pereira|1998-04-19|28|POR|CB|280|725|2027|right|193|||62,45,58,59,68,67,72,70|67|1|0|0
Alejandro Mestanza|2004-12-07|22|ESP|AM|280|3200|2026|right|177|||64,65,71,70,33,53,53,62|74|1|0|0
Gustavo Costa|2005-09-15|21|POR|LB|280|4000|2027|left|180|||67,52,61,69,67,57,65,72|82|1|0|0
Igor Milioransa|1996-09-12|30|BRA|CB|280|275|2028|right|185|||61,39,59,55,69,63,68,58|65|1|0|0
Robinho|1997-07-31|29|POR|RB|280|550|2027|right|171|||69,47,59,67,72,60,65,71|67|1|0|0
Paulinho|1999-09-21|27|POR|ST|280|650|2027|right|186|||75,66,63,69,32,63,62,67|67|1|0|0
Ewerton|1998-05-07|28|BRA|GK|280|250|2027|right|190|||63,72,66,63,68,60,68,47|66|1|0|0
Nabil Touaizi|2001-02-01|25|MAR|RW|281|800|2027|right|183|||66,63,64,73,35,60,57,65|67|0|0|0
Julián Martínez|2003-12-01|23|HON|CB|281|500|2028|left|185|||53,30,50,43,66,58,63,57|72|0|0|0
Yaya Bojang|2004-09-10|22|GAM|CB|281|800|2026|right|192|||49,36,47,46,63,66,72,61|73|0|0|0
Sabit Abdulai|1999-05-11|27|GHA|DM|281|700|2027|right|185|||58,63,68,69,69,62,74,61|67|0|0|0
Davy Gui|2006-06-15|20|CIV|CM|281|600|2027|right|185|||53,48,61,59,51,52,63,53|71|0|0|0
Vasco Moreira|2001-05-07|25|POR|DM|281|1000|2027|right|180|||67,49,64,61,68,65,82,69|67|0|0|0
Vivaldo Semedo|2005-01-28|21|POR|ST|281|75|2029|left|192|29||53,47,44,46,14,52,57,49|60|1|0|0
Chiquinho|2000-02-05|26|POR|LW|281|5000|2027|right|179|||79,72,70,74,42,53,68,73|74|0|0|0
Cédric Nuozzi|2006-01-30|20|BEL|LW|281|800|2027|right|177|||61,48,47,66,21,30,37,48|74|0|0|0
Isaac James|2004-08-28|22|NGA|LB|281|600|2026|left|175|||63,39,58,57,55,61,57,65|71|0|0|0
Steven Baseya|2005-01-14|21|FRA|CB|281|400|2027|right|189|||46,20,50,45,59,55,60,50|72|0|0|0
Zakaria Kassary|2006-01-25|20|MAR|CM|281|150|2028|right|178|||44,44,63,54,39,38,37,58|65|0|0|0
Dawda Camara|2002-11-04|24|MTN|ST|281|1000|2026|right|190|||66,64,60,69,33,72,69,56|69|0|0|0
Diogo Spencer|2004-04-17|22|POR|RB|281|900|2027|right|178|||65,37,53,61,66,42,58,62|71|0|0|0
Sergi Gómez|1992-03-28|34|ESP|CB|281|300|2026|right|185|||52,37,62,58,73,69,65,55|67|0|0|0
Figueiredo|2001-08-14|25|BRA|LW|281|4000|2027|right|178|||75,74,70,73,33,48,50,64|72|0|0|0
André Paulo|1996-12-18|30|POR|GK|281|100|2026|right|188|||68,63,68,63,68,60,67,45|66|0|0|0
Ian Luccas|2003-02-11|23|BRA|DM|281|75|2026|right|184|||39,38,56,57,53,53,51,58|61|1|0|0
Matheus França|2004-04-01|22|BRA|AM|281|6000|2028|right|178|7||72,66,71,71,39,45,58,62|82|0|0|0
Toni Tamarit|2005-11-22|21|ESP|RB|281|75|2029|right|187|||54,34,41,45,50,45,50,54|61|1|0|0
Matheus Mendes|1999-03-10|27|BRA|GK|281|600|2027|right|194|||69,70,66,61,68,59,67,47|67|0|0|0
Bastien Meupiyou|2006-03-19|20|FRA|CB|281|7000|2027|left|191|||55,35,61,55,74,63,65,61|78|0|0|0
Rayan Lucas|2005-01-03|21|BRA|DM|281|50|2028|right|185|||36,34,44,47,59,42,57,57|63|1|0|0
Francisco Chissumba|2005-05-29|21|POR|LB|281|5000|2027|left|180|176||68,49,64,70,65,49,56,73|75|0|0|0
Jhonatan|1991-05-08|35|BRA|GK|281|200|2026|right|189|||69,72,68,62,69,69,71,46|69|0|0|0
Zé Rafael|1993-06-16|33|BRA|CM|281|1500|2027|right|175|||65,69,85,78,62,61,60,73|74|0|0|0
Jakub Vinarčík|2005-07-11|21|SVK|GK|282|300|2027|right|202|||50,62,56,56,63,56,54,40|64|0|0|0
Leo Shahar|2007-03-18|19|ENG|RB|282|75|2029|right|178|16||52,24,46,46,47,47,39,44|63|1|0|0
José Fontán|2000-02-11|26|ESP|CB|282|1800|2026|left|183|||60,34,62,62,73,77,68,61|70|0|0|0
Diogo Monteiro|2005-01-28|21|POR|CB|282|300|2027|right|184|||50,21,45,47,56,56,58,47|67|0|0|0
Boris Popović|2000-02-26|26|SRB|CB|282|1000|2027|right|189|||57,42,59,61,68,73,77,63|68|0|0|0
Espen van Ee|2003-07-05|23|NED|CM|282|1200|2028|right|179|||49,54,70,72,57,55,56,63|70|0|0|0
Naïs Djouahra|1999-11-23|27|FRA|LW|282|1500|2026|right|171|||76,68,70,67,30,42,61,66|69|0|0|0
Taichi Fukui|2004-07-15|22|JPN|CM|282|5000|2027|right|177|||72,63,71,68,60,54,64,78|75|0|0|0
Fally Mayulu|2002-07-15|24|FRA|ST|282|1500|2028|right|193|||68,70,56,57,22,61,80,65|70|0|0|0
Pablo Gozálbez|2001-04-30|25|ESP|AM|282|700|2028|right|170|||69,65,69,69,42,47,55,62|67|0|0|0
Miguel Puche|2001-04-30|25|ESP|LW|282|400|2027|right|179|||72,57,60,69,35,43,59,66|65|0|0|0
Ignacio de Arruabarrena|1997-01-16|29|URU|GK|282|1000|2027|right|186|||64,76,76,69,65,68,67,53|70|0|0|0
Lee Hyun-ju|2003-02-07|23|KOR|AM|282|2500|2027|right|172|||73,63,68,74,45,34,49,66|74|0|0|0
Javi Sánchez|1997-03-14|29|ESP|CB|282|800|2026|right|189|||49,36,55,61,72,71,69,62|67|0|0|0
Iván Barbero|1998-08-17|28|ESP|ST|282|1000|2026|right|187|||70,69,61,65,27,70,68,64|68|0|0|0
Orest Lebedenko|1998-09-23|28|UKR|LB|282|500|2027|left|174|||67,43,66,66,67,50,64,69|66|0|0|0
Alfonso Trezza|1999-06-22|27|URU|RW|282|1500|2026|right|166|||76,63,67,74,41,33,51,67|70|0|0|0
Gabriel Rukavina|2004-01-16|22|CRO|LW|282|500|2027|right|180|||63,59,47,62,23,38,50,60|70|0|0|0
Mateo Flores|2004-04-07|22|ESP|CM|282|1000|2028|left|178|||54,58,64,67,61,44,55,58|70|0|0|0
Dylan Nandín|2002-02-28|24|URU|ST|282|1000|2027|right|181|||66,69,55,59,22,58,66,60|68|0|0|0
Brian Mansilla|2002-05-14|24|URU|LW|282|800|2027|left|176|||71,62,64,65,38,32,50,63|70|0|0|0
Tiago Esgaio|1995-08-01|31|POR|RB|282|1000|2026|right|175|||70,59,65,73,77,62,60,71|71|0|0|0
Mario Climent|2002-01-30|24|ESP|LB|282|75|2028|left|176|||53,38,53,55,52,44,42,52|57|1|0|0
Martim Duarte|2001-02-12|25|POR|GK|282|75|2029|right|0|||46,56,53,41,49,46,48,30|53|1|0|0
Park Si-hoo|2001-04-12|25|KOR|RW|282|75|2028|left|183|||56,47,43,54,20,33,38,51|52|1|0|0
Pedro Santos|2000-10-12|26|POR|CM|282|600|2027|right|183|||61,60,71,63,60,64,58,71|66|0|0|0
Patrick Sequeira|1999-03-01|27|CRC|GK|283|3500|2026|right|190|||76,79,74,69,62,71,70,49|74|0|0|0
Khaly|2003-11-27|23|ANG|CB|283|50|2026|right|192|||44,22,39,43,53,55,55,45|58|1|0|0
João Goulart|2000-01-27|26|POR|CB|283|1500|2026|right|191|||56,30,51,50,76,73,66,58|69|0|0|0
Abdu Conté|1998-03-24|28|POR|LB|283|700|2027|left|183|||76,51,65,64,68,59,64,66|68|0|0|0
Gabi|2000-04-18|26|POR|AM|283|50|2028|left|181|||49,52,55,49,32,34,47,53|51|1|0|0
Henrique Araújo|2002-01-19|24|POR|ST|283|1000|2026|right|182|||67,68,63,61,26,63,60,65|65|0|0|0
Rochinha|1995-05-03|31|POR|LW|283|500|2026|right|169|||74,59,67,72,30,33,47,69|68|0|0|0
Mo Salah|2004-05-27|22|BEL|LW|283|75|2027|right|180|||51,49,47,49,23,36,39,53|62|1|0|0
Selvi Clua|2005-01-29|21|ESP|DM|283|300|2027|left|189|54||41,34,50,48,59,58,62,61|70|0|0|0
Evans Maurin|2001-03-30|25|FRA|ST|283|75|2027|left|179|||50,54,47,52,16,48,55,47|54|1|0|0
André Geraldes|1991-05-02|35|POR|RB|283|150|2026|right|180|||67,52,77,76,67,63,60,56|68|0|0|0
Kevin Prieto|2003-06-27|23|URU|RW|283|500|2028|right|184|||67,60,62,58,27,47,43,66|70|0|0|0
Alassana Jatta|1999-01-12|27|GAM|ST|283|50|2027|right|192|||54,55,40,45,14,52,50,47|51|1|0|0
Daniel Azevedo|1998-02-12|28|POR|GK|283|100|2026|right|195|||59,65,65,51,69,55,58,44|62|0|0|0
Seba Pérez|1993-03-29|33|COL|DM|283|500|2026|right|175|||44,60,69,66,72,60,84,68|69|0|0|0
Kaique Rocha|2001-02-28|25|BRA|CB|283|1000|2027|right|195|||58,46,58,54,67,72,82,54|68|0|0|0
Jérémy Livolant|1998-01-09|28|FRA|RW|283|2500|2026|right|175|||79,65,66,76,36,40,55,71|72|0|0|0
André Gomes|2004-10-20|22|POR|GK|283|3000|2027|left|182|||70,65,64,71,68,64,61,51|74|0|0|0
David Sousa|2001-07-04|25|BRA|CB|283|1000|2027|left|190|||52,31,55,49,72,75,71,67|68|0|0|0
Lipe|2002-02-19|24|BRA|CB|283|75|2028|right|188|||53,21,49,40,55,45,56,44|61|1|0|0
João Rego|2005-06-20|21|POR|AM|283|3000|2029|right|183|171||73,60,66,68,37,52,53,56|75|0|0|0
Pedro Rosas|2000-11-28|26|POR|LB|283|450|2026|left|189|||69,44,67,60,64,56,74,69|65|0|0|0
Benjamin Pauwels|2004-10-29|22|BEL|LW|283|800|2028|right|181|55||64,61,57,61,25,37,47,56|72|0|0|0
Lawrence Ofori|1998-06-28|28|GHA|CM|283|1500|2026|right|181|||66,66,68,73,69,62,73,74|70|0|0|0
Cassiano|1989-06-16|37|BRA|ST|283|150|2028|right|185|||53,75,58,66,29,67,67,44|67|0|0|0
JP|2005-04-19|21|BRA|CM|283|2000|2027|right|176|||54,62,68,68,51,51,60,63|79|0|0|0
Joel Robles|1990-06-17|36|ESP|GK|284|350|2027|right|197|||66,72,73,64,81,77,69,54|71|0|0|0
Ricard Sánchez|2000-02-22|26|ESP|RB|284|3000|2026|right|175|||79,49,66,68,70,64,62,73|70|0|0|0
Ferro|1997-03-26|29|POR|CB|284|1000|2026|right|191|||61,38,61,53,72,70,71,62|69|0|0|0
Antef Tsoungui|2002-12-30|23|BEL|CB|284|1000|2028|right|185|||63,31,62,52,64,64,68,52|70|0|0|0
Xavi Sintes|2001-08-05|25|ESP|CM|284|75|2026|right|191|||43,38,58,53,43,45,52,59|54|1|0|0
André Lacximicant|2001-05-19|25|POR|LW|284|800|2027|left|188|||73,65,65,70,32,52,52,53|68|0|0|0
Xeka|1994-11-10|32|POR|CM|284|800|2027|right|185|||57,61,82,72,61,61,68,66|70|0|0|0
Axel Camblan|2003-08-30|23|FRA|RW|284|500|2026|right|169|||66,59,57,62,23,32,36,55|67|0|0|0
Jordan Holsgrove|1999-09-10|27|SCO|DM|284|5000|2027|left|180|||66,61,69,70,75,71,71,77|72|0|0|0
Nail Omerović|2002-10-20|24|BIH|LW|284|2000|2027|right|174|||74,77,60,67,37,45,58,59|73|0|0|0
João Carvalho|1997-03-09|29|POR|AM|284|5000|2026|right|172|||76,77,77,70,47,53,65,75|74|0|0|0
Yanis Begraoui|2001-07-04|25|MAR|ST|284|12000|2027|right|179|||81,77,66,82,36,67,70,71|76|0|0|0
Ismael Sierra|2003-03-17|23|ESP|CB|284|200|2026|right|192|||50,27,48,47,58,65,56,57|62|0|0|0
Martin Turk|2003-08-21|23|SVN|GK|284|300|2027|left|191|||60,56,68,53,61,60,48,43|64|0|0|0
Peixinho|2004-05-23|22|POR|RW|284|200|2027|left|185|||58,54,56,54,19,42,44,58|66|0|0|0
Tiago Parente|2004-01-14|22|POR|LB|284|500|2028|left|178|||64,44,53,60,61,50,49,58|71|0|0|0
Roko Jurišić|2001-09-28|25|CRO|LB|284|650|2026|left|173|||72,45,65,72,61,50,49,76|66|0|0|0
Pedro Carvalho|2003-02-14|23|POR|RB|284|800|2027|right|176|||62,46,62,64,62,44,55,69|72|0|0|0
Diogo Dias|2003-06-17|23|POR|GK|284|200|2028|right|188|||62,63,59,53,53,61,56,41|65|0|0|0
Stelios Andreou|2002-07-24|24|CYP|CB|284|2000|2028|right|188|||53,34,57,55,72,69,72,63|76|0|0|0
Samuel Amissah|2007-03-07|19|ENG|CB|284|75|2028|right|184|9||42,14,42,36,49,47,45,45|60|1|0|0
Israel Salazar|2003-05-10|23|ESP|ST|284|150|2027|right|177|||54,60,49,54,14,63,52,50|63|0|0|0
Luís Gomes|2004-04-24|22|POR|AM|284|50|2027|right|172|||53,46,54,53,18,42,42,48|66|1|0|0
Tiago Brito|2004-04-16|22|POR|DM|284|200|2028|right|190|||35,41,54,42,56,59,64,59|66|0|0|0
Rafik Guitane|1999-05-26|27|ALG|RW|284|5000|2026|left|170|||83,63,72,75,41,46,53,73|73|0|0|0
Khayon Edwards|2003-09-12|23|ENG|ST|284|400|2027|right|180|||70,63,45,59,23,56,50,50|68|0|0|0
Lucas Mincarelli|2004-01-05|22|FRA|LB|285|1000|2026|left|180|||61,41,60,58,65,56,52,63|69|0|0|0
Bernardo Schappo|1999-03-22|27|BRA|CB|285|750|2027|left|191|||59,36,54,47,72,67,74,65|67|0|0|0
Stefan Leković|2004-01-09|22|SRB|CB|285|2500|2028|right|192|||49,39,62,50,69,62,70,59|77|0|0|0
Kevin Höög Jansson|2000-09-29|26|SWE|DM|285|400|2027|left|190|||52,55,59,59,63,65,79,67|63|0|0|0
Robinho|2002-08-07|24|BRA|CM|285|600|2027|right|180|||46,56,67,75,53,47,60,64|65|0|0|0
Ianis Stoica|2002-12-08|24|ROU|LW|285|1500|2027|right|180|||69,61,69,72,33,38,55,61|68|0|0|0
Rodrigo Dudok|2007-07-23|19|URU|LW|285|3200|2027|right|175|||67,56,64,64,30,39,50,59|76|1|0|0
Lovro Zvonarek|2005-05-08|21|CRO|AM|285|1800|2026|right|180|||66,59,58,67,29,51,54,62|72|0|0|0
Jefferson Encada|1998-04-17|28|GNB|RB|285|400|2027|right|188|||68,42,66,73,60,62,60,72|65|0|0|0
Vuk Pavićević|2007-09-28|19|MNE|AM|285|3200|2028|right|183|||62,56,62,64,29,47,58,62|79|1|0|0
Joan Jordán|1994-07-06|32|ESP|CM|285|1000|2026|right|183|||60,65,75,76,67,67,79,70|71|0|0|0
David Grilo|1996-08-13|30|POR|GK|285|100|2027|right|184|||68,60,69,68,53,68,58,45|65|0|0|0
Léo Linck|2001-03-03|25|BRA|GK|285|2500|2028|right|195|175||63,77,77,68,76,71,70,54|72|0|0|0
Tom Moustier|2002-05-02|24|FRA|CM|285|400|2027|right|185|||57,53,66,72,56,57,64,70|66|0|0|0
Jeremy Arévalo|2005-03-19|21|ECU|ST|285|7000|2030|left|182|113||72,70,55,68,20,69,70,74|75|0|0|0
Luan Patrick|2002-01-20|24|BRA|CB|285|2000|2027|right|190|||58,39,59,56,69,71,74,68|68|0|0|0
Yang Si-Woo|2002-01-13|24|KOR|RW|285|2000|2026|right|179|||69,67,70,71,34,42,49,71|69|1|0|0
René Mitongo|2008-01-18|18|BEL|ST|285|1000|2027|right|187|222||59,54,49,53,15,54,60,49|77|0|0|0
Diogo Pinto|2004-06-18|22|POR|GK|285|300|2027|right|195|||63,56,56,50,58,59,55,40|68|0|0|0
Rafa Soares|1995-05-09|31|POR|LB|285|1000|2028|left|177|||69,49,70,74,72,63,64,77|71|0|0|0
Emerson Vanga|2005-09-17|21|FRA|CM|285|4000|2026|right|190|||62,59,64,68,66,67,70,71|82|1|0|0
Henrique Poniewas|2006-09-25|20|BRA|ST|285|4800|2027|right|193|||67,69,49,63,27,67,76,57|79|1|0|0
Santiago Serra|2003-09-01|23|POR|DM|285|1200|2027|right|185|||54,51,70,60,63,66,69,68|76|1|0|0
Atanas Chernev|2002-03-25|24|BUL|CB|285|700|2027|right|195|||59,30,52,46,65,67,69,53|64|0|0|0
Bénito|2007-10-26|19|FRA|RW|285|4000|2027|left|175|||69,60,59,67,29,36,42,55|80|1|0|0
Abraham Marcus|2000-01-02|26|NGA|RW|285|1000|2027|left|178|||71,70,71,64,31,43,53,61|67|0|0|0
Ivan Zlobin|1997-03-07|29|RUS|GK|286|1000|2026|right|191|||72,74,70,63,64,68,65,51|70|0|0|0
Gustavo Garcia|2002-01-04|24|BRA|RB|286|1500|2028|right|169|||72,41,66,60,70,52,56,71|69|0|0|0
Leo Realpe|2001-02-26|25|ECU|CB|286|5000|2028|right|186|||68,37,67,63,75,71,76,69|72|0|0|0
Finn van Breemen|2003-02-25|23|NED|CB|286|1000|2029|left|193|||55,33,50,49,67,61,65,60|68|0|0|0
Leny Meyer|2004-07-01|22|SUI|LB|286|50|2028|left|182|||57,32,46,50,53,50,41,54|58|1|0|0
Tom van de Looi|1999-07-02|27|NED|DM|286|5000|2026|right|186|||60,59,75,71,73,73,87,76|74|0|0|0
Sorriso|2001-02-23|25|BRA|LW|286|5000|2028|right|176|||76,70,74,74,36,53,62,73|73|0|0|0
Marcos Peña|2005-01-22|21|ESP|CM|286|1500|2028|right|180|||49,56,63,66,58,57,61,62|74|0|0|0
Umar Abubakar|2006-02-15|20|NGA|ST|286|1000|2029|right|190|||60,57,55,48,17,55,59,56|72|0|0|0
Pedro Santos|2003-02-10|23|POR|RW|286|600|2027|left|178|||67,53,54,70,27,34,41,57|69|0|0|0
Óscar Aranda|2002-04-29|24|ESP|LW|286|3000|2028|right|181|||70,66,75,73,31,52,47,70|73|0|0|0
Mathias De Amorim|2004-12-10|22|POR|CM|286|10000|2027|right|174|||67,65,74,77,71,54,68,70|80|0|0|0
Víctor Rofino|2002-07-28|24|GNB|CB|286|75|2027|right|185|||46,24,40,44,51,53,56,46|54|1|0|0
Rodrigo Pinheiro|2002-08-28|24|POR|RB|286|5000|2026|right|183|||72,62,77,75,68,66,77,71|79|0|0|0
Roméo Beney|2005-01-19|21|SUI|LW|286|1500|2029|right|187|||66,46,55,70,31,50,55,64|77|0|0|0
Paulo Moreira|2000-02-17|26|POR|CM|286|1500|2028|right|178|||64,61,70,74,67,53,62,78|69|0|0|0
Tamás Szűcs|2005-01-16|21|HUN|DM|286|125|2026|right|177|||46,40,58,48,54,42,41,54|61|1|0|0
Gabriel Cabral|2003-04-19|23|BRA|GK|286|75|2028|right|196|||43,51,49,35,47,43,48,16|51|1|0|0
Gil Dias|1996-09-28|30|POR|RW|286|2000|2026|left|183|||69,68,73,78,39,53,64,74|72|0|0|0
Mathis Jangéal|2008-06-24|18|FRA|AM|286|75|2030|right|180|||50,48,44,52,14,17,28,45|63|1|0|0
Lazar Carević|1999-03-16|27|MNE|GK|286|5000|2027|right|195|||77,70,77,68,77,74,71,56|75|0|0|0
Pedro Bondo|2004-11-16|22|ANG|LB|286|2000|2028|left|172|||68,45,55,66,69,40,55,62|78|0|0|0
Vojin Serafimović|2005-10-14|21|SRB|CB|286|400|2030|left|190|||51,17,53,42,56,58,58,44|69|0|0|0
Patricio Salas|2004-02-17|22|MEX|ST|286|4000|2026|left|180|179||63,75,56,65,21,59,62,63|77|0|0|0
Matheus Mattara|2006-09-01|20|BRA|CB|286|75|2026|right|191|||40,17,44,31,47,49,49,47|62|1|0|0
Georgios Koutsias|2004-02-08|22|GRE|ST|286|2000|2027|right|180|||73,64,53,63,18,56,61,61|71|0|0|0
André Picornell|2004-04-03|22|SWE|GK|287|75|2028|left|191|||56,49,49,45,49,56,40,34|60|1|0|0
José Silva|2005-08-20|21|POR|RB|287|500|2028|right|180|||58,40,59,56,55,49,49,57|67|0|0|0
Antonio Espigares|2004-09-05|22|ESP|CB|287|500|2028|right|187|||51,31,38,43,63,60,63,51|71|0|0|0
Marvin Elimbi|2003-02-20|23|FRA|CB|287|4000|2027|right|186|||63,33,62,59,75,67,69,65|71|0|0|0
Zé Carlos|2001-10-30|25|POR|CM|287|800|2027|right|181|||59,59,76,67,58,61,64,69|67|0|0|0
Tidjany Touré|2002-07-15|24|FRA|LW|287|500|2026|right|181|||63,60,63,66,29,50,49,64|68|0|0|0
Mohamed Bamba|2004-10-08|22|CIV|DM|287|1500|2026|left|188|||51,43,65,58,60,63,72,68|75|0|0|0
Walace França|2005-08-24|21|BRA|ST|287|75|2026|right|187|||49,50,46,52,14,52,44,45|67|1|0|0
Santi García|2001-08-29|25|ESP|AM|287|4000|2027|right|184|||69,69,74,77,43,58,65,69|72|0|0|0
Joelson Fernandes|2003-02-28|23|POR|LW|287|1000|2028|right|172|||66,56,61,70,30,29,40,67|74|0|0|0
Sergio Bermejo|1997-08-17|29|ESP|RW|287|600|2026|left|170|||75,54,64,72,24,30,42,57|66|0|0|0
Guilherme Gomes|2006-02-02|20|BRA|AM|287|75|2028|right|181|||47,48,50,48,15,21,36,44|60|1|0|0
Gil Martins|2006-05-12|20|POR|AM|287|200|2027|right|180|||59,50,58,50,25,38,52,49|66|0|0|0
Héctor Hernández|1995-09-14|31|ESP|ST|287|800|2026|right|180|||71,69,70,75,29,66,62,61|69|0|0|0
Weverson|2000-07-05|26|BRA|LB|287|800|2027|left|185|||70,52,57,68,69,62,63,72|67|0|0|0
Lucão|2001-02-26|25|BRA|GK|287|1200|2027|right|190|||66,69,73,67,71,67,59,51|69|0|0|0
Martín Fernández|2003-06-23|23|URU|AM|287|450|2028|left|171|||65,56,65,62,35,39,40,45|65|0|0|0
Jonathan Buatu|1993-09-27|33|ANG|CB|287|600|2027|right|187|||57,42,62,63,75,73,73,64|71|0|0|0
David Moreira|2004-04-18|22|CPV|CB|287|800|2029|left|177|||67,25,59,53,63,57,55,59|70|0|0|0
Ricardo Esgaio|1993-05-16|33|POR|RB|287|700|2027|right|173|||68,55,75,73,72,62,63,74|71|0|0|0
Murilo Costa|1994-10-31|32|BRA|RW|287|800|2027|left|176|||74,65,71,69,30,43,62,68|69|0|0|0
Gonçalo Maia|2005-11-30|21|POR|CM|287|100|2027|right|173|||48,48,58,53,42,36,42,56|63|0|0|0
Diogo Prioste|2004-03-26|22|POR|CM|287|2000|2026|right|179|171||60,56,72,65,58,41,58,66|73|0|0|0
Bassco Soyer|2006-10-17|20|PER|LW|287|250|2027|right|172|||68,45,49,57,22,29,35,54|73|0|0|0
Samuel Portugal|1994-03-29|32|BRA|GK|287|800|2026|right|188|||74,76,73,72,67,69,64,58|73|0|0|0
Arthur Tchaptchet|2006-05-10|20|FRA|CB|287|100|2026|right|190|||42,19,39,49,56,55,53,44|67|0|0|0
Igor Julião|1994-08-23|32|BRA|RB|288|275|2028|right|173|||72,45,56,66,70,47,55,69|66|1|0|0
Nathanael Ogbeta|2001-04-28|25|ENG|LB|288|1200|2027|left|184|||66,46,66,74,73,63,69,68|69|1|0|0
Rafael Fernandes|2002-06-28|24|POR|CB|288|500|2026|right|191|||54,27,61,47,63,70,74,60|71|0|0|0
Nilton Varela|2001-05-25|25|POR|LB|288|1200|2027|left|182|||74,56,68,66,69,56,61,73|69|0|0|0
Rodrigo Andrade|2001-11-24|25|POR|DM|288|950|2028|right|180|||57,60,69,66,70,63,72,65|68|1|0|0
Enrique Zauner|2000-03-04|26|VEN|LW|288|1200|2027|right|177|||75,59,70,72,39,43,60,70|69|1|0|0
Maxime Dominguez|1996-02-01|30|SUI|AM|288|600|2029|left|173|||67,64,69,73,37,49,53,64|68|0|0|0
José Melro|2004-05-26|22|POR|LW|288|3200|2026|left|177|||75,58,69,69,29,33,49,62|81|1|0|0
Martín Tejón|2004-04-12|22|ESP|RW|288|1000|2026|right|165|||65,59,56,66,31,38,41,60|70|0|0|0
Simo Bouzaidi|1999-11-16|27|MAR|LW|288|400|2027|right|171|||69,61,61,69,40,45,60,63|65|1|0|0
Mons Bassouamina|1998-05-28|28|CGO|ST|288|475|2029|right|172|||78,70,56,61,26,53,55,59|66|1|0|0
Alfonso Pastor|2000-10-04|26|ESP|GK|288|250|2027|right|189|||65,68,69,55,60,58,51,41|65|0|0|0
Raphael Guzzo|1995-01-06|31|POR|CM|288|325|2028|right|177|||62,57,70,69,59,52,59,78|67|1|0|0
Tomás Tavares|2001-03-07|25|POR|RB|288|300|2028|right|182|||60,41,64,59,68,56,62,73|64|0|0|0
Adrián Butzke|1999-03-30|27|ESP|ST|288|300|2029|right|193|||64,64,59,57,28,62,61,60|62|0|0|0
Vladan Danilović|1999-07-27|27|BIH|DM|288|400|2027|right|183|||53,57,68,68,65,61,71,64|65|1|0|0
Francisco Gomes|2004-04-14|22|POR|RW|288|3200|2026|right|175|||72,69,61,68,23,44,54,70|79|1|0|0
Gábor Szalai|2000-06-09|26|HUN|CB|288|1000|2026|left|191|186||56,36,57,54,70,70,75,61|67|0|0|0
Paulo Henrique|1996-10-23|30|POR|LB|288|600|2026|right|182|||67,48,76,64,66,64,60,79|68|0|0|0
Yellu Santiago|2004-05-25|22|ESP|CM|288|700|2027|right|192|86||56,49,57,68,55,56,71,62|69|0|0|0
Fran Vieites|1999-05-07|27|ESP|GK|288|500|2026|left|196|||72,65,59,59,74,65,63,38|66|0|0|0
Kimiss Zavala|2004-05-08|22|MOZ|GK|288|1600|2026|right|186|||67,65,72,65,71,61,65,42|78|1|0|0
Bryan Limbombe|2001-05-14|25|BEL|RW|288|400|2026|right|172|||77,58,56,65,29,42,48,66|64|0|0|0
Romain Correia|1999-09-06|27|POR|CB|288|550|2026|right|187|||59,27,55,54,71,66,67,59|66|1|0|0
Nélio Batista|2001-10-28|25|POR|AM|288|950|2027|right|168|||72,68,70,68,38,39,49,67|68|1|0|0
Maurice Boakye|2004-09-01|22|GER|ST|288|2400|2028|right|179|||71,66,56,68,30,62,65,58|73|1|0|0
Aranha|2005-02-07|21|BRA|GK|289|650|2028|right|190|205||65,64,62,58,65,58,59,39|71|1|0|0
Leandro|2005-09-28|21|POR|RB|289|1000|2029|right|181|||61,40,55,57,58,53,54,63|74|0|0|0
Manuel Mendonça|2005-03-24|21|POR|AM|289|4800|2027|left|172|||62,64,67,75,35,44,46,68|79|1|0|0
Mateja Stjepanović|2004-02-20|22|SRB|DM|289|3000|2028|right|185|||61,47,62,61,71,66,74,70|75|0|0|0
Alexandre Parsemain|2003-05-27|23|MTQ|ST|289|1200|2029|right|185|||65,67,57,65,25,64,69,63|71|1|0|0
Kiko Bondoso|1995-11-17|31|POR|LW|289|800|2026|right|169|||76,63,53,83,27,40,44,62|70|0|0|0
Landerson|2006-12-12|20|BRA|LW|289|1000|2029|right|168|||62,48,57,63,25,28,43,47|75|0|0|0
André Ferreira|1996-05-29|30|POR|GK|289|600|2027|right|193|||71,77,66,62,75,65,69,46|70|0|0|0
Álvaro Martínez|2002-05-04|24|ESP|LB|289|400|2027|left|181|||62,48,57,68,62,58,58,65|65|0|0|0
Tiago Andrade|2005-10-21|21|POR|LW|289|2800|2026|right|170|||70,62,66,67,29,36,49,62|75|1|0|0
João Veloso|2005-06-26|21|POR|CM|289|1500|2027|right|186|171||54,54,65,60,61,47,58,62|74|0|0|0
Rodri|2003-01-04|23|ESP|CM|289|2000|2027|right|172|||57,55,71,72,59,47,61,71|71|0|0|0
Afonso Assis|2006-07-15|20|POR|DM|289|500|2029|left|183|||43,42,49,55,61,54,60,64|74|0|0|0
Maracás|1994-04-27|32|BRA|CB|289|700|2026|right|184|||55,33,59,63,74,72,67,57|69|0|0|0
Kiko|2002-04-16|24|POR|LB|289|1500|2028|left|180|||67,40,61,72,71,50,58,71|68|0|0|0
Chipyoka Songa|2004-09-24|22|ZAM|RW|289|4000|2029|right|177|||73,62,59,75,32,43,49,66|76|1|0|0
Pedro Jesus|2006-02-23|20|BRA|CB|289|2400|2028|right|193|||50,28,51,53,62,65,74,51|77|1|0|0
Janderson|2005-08-31|21|BRA|CB|289|4800|2028|right|189|||61,37,58,62,70,68,71,63|78|1|0|0
Michael Dacosta|2005-03-05|21|ESP|RW|289|5600|2026|left|186|||72,63,63,72,39,51,60,70|79|1|0|0
Guilherme Liberato|2001-06-05|25|BRA|AM|289|400|2027|right|176|||70,65,62,70,38,44,45,62|65|1|0|0
Gilberto Batista|2003-12-29|22|GNB|CB|289|1500|2026|right|187|||54,34,54,53,68,58,68,59|73|0|0|0
Dinis Pinto|2000-08-24|26|POR|RB|289|3000|2026|right|178|||77,48,65,71,72,56,65,76|71|0|0|0
Koby Mottoh|2006-08-31|20|ENG|ST|289|4000|2029|right|186|||69,63,58,63,19,65,72,56|81|1|0|0
Leonardo Vonić|2003-07-10|23|CRO|ST|289|1200|2027|right|185|||66,67,57,64,28,68,64,58|68|1|0|0
Afonso Vieira|2001-02-04|25|POR|RW|289|650|2026|right|166|||74,58,67,70,35,37,47,65|67|1|0|0
Yan Maranhão|2002-09-13|24|BRA|ST|289|600|2028|right|184|||60,64,60,67,20,61,65,63|65|0|0|0
Renato Marin|2006-07-10|20|ITA|GK|290|1000|2026|right|190|141||67,60,57,49,62,52,57,40|72|0|0|0
Daniel de la Cruz|2004-03-06|22|ECU|LW|290|2400|2029|left|189|||67,60,62,73,32,53,65,68|75|1|0|0
Ulisses|1999-09-28|27|BRA|CB|290|1000|2027|right|186|||59,37,64,55,71,65,65,67|67|0|0|0
José Gomes|1996-07-20|30|POR|LB|290|1000|2026|left|185|||66,49,69,70,73,60,60,71|69|0|0|0
Matheus Dias|2002-05-09|24|BRA|DM|290|1500|2029|right|187|||55,56,71,66,68,70,73,65|68|0|0|0
Miguel Baeza|2000-03-27|26|ESP|AM|290|400|2028|left|177|||65,62,67,70,39,46,49,55|65|0|0|0
Allen Obando|2006-06-13|20|ECU|ST|290|900|2026|right|189|193||69,57,52,53,15,56,60,55|71|0|0|0
Daniel Júnior|2002-05-09|24|BRA|AM|290|2000|2029|right|177|||71,61,65,80,42,51,56,68|76|1|0|0
Stavros Gavriil|2002-01-29|24|CYP|LW|290|2000|2027|right|178|||72,68,60,75,35,54,53,65|69|1|0|0
Song Min-kyu|1999-09-12|27|KOR|LW|290|1000|2026|right|181|||72,56,64,76,33,49,56,70|68|0|0|0
João Gonçalves|2000-11-05|26|POR|GK|290|500|2027|right|188|||70,69,63,63,68,59,62,47|66|0|0|0
Ivanildo Fernandes|1996-03-26|30|CPV|CB|290|200|2026|left|193|||61,34,60,52,69,57,73,59|65|0|0|0
Chiheb Labidi|2001-06-01|25|TUN|CM|290|500|2026|left|190|||52,51,65,67,61,58,64,76|64|0|0|0
Fernando Nava|2004-06-08|22|BOL|RW|290|500|2026|right|184|||64,63,53,59,28,42,46,56|69|0|0|0
Matchoi Djaló|2003-04-10|23|POR|AM|290|500|2026|right|180|||54,64,68,61,30,36,44,61|71|0|0|0
William Kokolo|2000-06-09|26|FRA|LB|290|325|2027|left|180|125||67,39,63,62,63,68,62,67|64|1|0|0
Filipe Soares|1999-05-20|27|POR|AM|290|700|2026|right|180|||71,68,66,68,31,50,56,62|67|0|0|0
Joel Silva|2003-02-11|23|POR|CM|290|400|2028|left|185|||50,55,59,71,52,56,60,68|71|0|0|0
Igor Liziero|1998-02-07|28|BRA|CM|290|1500|2027|left|175|||67,62,70,72,68,50,67,72|69|0|0|0
Njoya Abdel|2005-06-05|21|CMR|ST|290|1600|2027|right|0|||57,65,53,58,17,63,67,61|71|1|0|0
Danel Dongmo|2001-01-31|25|CMR|CM|290|450|2028|left|182|||58,58,72,65,54,57,59,73|65|0|0|0
Léo Santos|1998-12-09|28|BRA|CB|290|1000|2026|right|186|||62,34,60,60,74,59,66,65|67|0|0|0
Zé Vitor|2001-02-09|25|BRA|CB|290|2500|2026|left|189|||63,40,60,57,77,71,70,58|71|0|0|0
Kevyn|2005-07-01|21|BRA|GK|290|200|2029|right|192|||58,55,49,44,58,52,51,44|66|0|0|0
Wesley Gasolina|2000-03-13|26|BRA|RB|290|550|2026|right|170|||66,49,67,61,67,52,58,76|66|1|0|0
Josué|2005-04-25|21|BRA|CM|290|2800|2027|right|170|||56,59,70,65,64,55,67,66|71|1|0|0
Cezary Miszta|2001-10-30|25|POL|GK|291|5000|2026|right|193|||73,78,74,66,77,67,64,54|74|0|0|0
Zé Carlos|1998-07-31|28|POR|RB|291|2000|2027|right|177|||76,46,71,66,74,62,59,71|71|0|0|0
Simón García|2005-01-11|21|COL|CB|291|1400|2026|right|189|||50,34,53,53,60,63,65,50|74|0|0|0
Andreas Ntoi|2003-02-02|23|GRE|CB|291|5000|2027|right|190|||64,32,62,66,75,69,71,55|73|0|0|0
Nelson Abbey|2003-08-28|23|ENG|CB|291|1500|2027|left|187|||50,29,56,52,67,73,63,63|71|0|0|0
Diogo Bezerra|2002-07-16|24|BRA|RW|291|1800|2029|right|186|||72,65,62,71,33,55,59,64|70|0|0|0
Ryan Guilherme|2002-12-07|24|BRA|CM|291|900|2029|right|188|||51,60,70,72,60,54,66,62|70|0|0|0
Tamble Monteiro|2000-11-15|26|GNB|ST|291|1000|2026|right|191|||67,69,54,70,31,72,61,65|67|0|0|0
Brandon Aguilera|2003-06-28|23|CRC|CM|291|1500|2026|left|179|||57,54,72,73,57,51,62,65|77|0|0|0
Jalen Blesa|2001-02-24|25|ESP|LW|291|50|2026|right|187|||58,43,49,53,15,45,40,52|53|1|0|0
Julien Lomboto|2002-05-13|24|FRA|CB|291|300|2027|right|192|||54,29,50,51,59,67,73,57|65|0|0|0
Jakub Brabec|1992-08-06|34|CZE|CB|291|400|2026|right|186|||54,38,66,47,76,66,71,68|70|0|0|0
Marios Vrousai|1998-07-02|28|GRE|RB|291|3000|2026|right|183|||73,56,78,70,68,67,68,75|71|0|0|0
Malik Sellouki|2000-03-21|26|FRA|RW|291|75|2028|right|177|||60,48,48,54,28,32,30,50|52|1|0|0
João Tomé|2003-02-12|23|POR|RB|291|600|2026|right|185|||65,35,62,63,60,50,51,68|67|0|0|0
Kevin Chamorro|2000-04-08|26|CRC|GK|291|300|2028|left|187|||66,62,67,51,59,70,60,37|64|0|0|0
Francisco Petrasso|2002-01-28|24|ARG|CB|291|1200|2027|right|191|||59,32,56,55,67,73,71,64|70|0|0|0
Pedro Amaral|1997-08-25|29|POR|LB|291|2000|2026|left|178|||72,52,68,73,71,66,69,75|71|0|0|0
Roland Galčík|2001-07-13|25|SVK|LW|291|75|2026|right|173|||55,50,42,57,20,30,38,52|54|1|0|0
Gustavo Mancha|2004-07-25|22|BRA|CB|291|1500|2026|left|188|201||61,31,56,50,64,67,70,62|76|0|0|0
Tamás Nikitscher|1999-11-03|27|HUN|DM|291|800|2028|right|193|||52,53,69,68,67,74,81,68|68|0|0|0
Georgios Liavas|2001-02-12|25|GRE|DM|291|700|2028|right|181|||73,52,72,65,65,61,64,78|68|0|0|0
Dario Špikić|1999-03-22|27|CRO|RW|291|1000|2027|right|182|||76,60,60,70,31,53,55,70|67|0|0|0
Sebastian Clemmensen|2003-09-01|23|TOG|ST|291|500|2028|left|183|||64,60,48,56,21,65,60,54|64|0|0|0
Diogo Nascimento|2002-11-02|24|POR|CM|291|4000|2028|right|166|201||65,65,77,73,61,50,69,71|75|0|0|0
Ennio van der Gouw|2000-02-14|26|NED|GK|291|400|2028|right|195|||70,60,73,63,64,60,71,46|67|0|0|0
Lucas França|1996-01-19|30|BRA|GK|292|600|2029|right|194|||68,70,73,67,74,71,62,54|70|0|0|0
Henrique Silva|2005-10-17|21|BRA|CB|292|500|2028|right|188|||60,30,45,46,60,56,58,59|70|0|0|0
Pedro Pacheco|1997-01-27|29|POR|CB|292|400|2027|right|187|||58,41,59,52,66,70,67,59|65|0|0|0
Guilherme Romão|1997-10-07|29|BRA|LB|292|400|2029|left|179|||68,53,61,67,64,67,62,74|66|0|0|0
Pedro Ferreira|1998-01-05|28|POR|DM|292|3000|2027|right|183|||66,62,70,62,76,70,72,75|72|0|0|0
Fernando|2005-04-12|21|BRA|RW|292|400|2028|right|175|||63,47,58,55,20,36,40,50|69|0|0|0
Djé Tavares|2003-06-02|23|CPV|CM|292|800|2029|right|178|||47,58,67,72,53,51,52,59|67|0|0|0
Gonçalo Paciência|1994-08-01|32|POR|ST|292|700|2027|right|184|||70,72,64,71,29,64,71,67|70|0|0|0
Brenner Lucas|2002-01-02|24|BRA|RW|292|1300|2027|right|171|||73,61,65,65,34,42,49,54|68|0|0|0
Welinton Torrão|1999-06-30|27|BRA|RW|292|400|2027|right|183|||67,62,63,68,31,44,55,65|65|0|0|0
Neneca|2003-08-27|23|BRA|GK|292|400|2028|right|192|||63,62,56,61,61,65,60,46|67|0|0|0
João Vasconcelos|2005-02-26|21|POR|AM|292|1500|2027|left|180|||55,52,65,67,34,45,52,65|74|0|0|0
Afonso Duarte|2001-09-14|25|POR|LW|292|250|2028|left|168|||77,47,59,68,32,31,36,60|63|1|0|0
Ythallo|2004-07-22|22|BRA|CB|292|300|2027|right|193|||49,25,54,49,55,65,61,47|67|0|0|0
Tiago Ribeiro|2002-03-14|24|POR|CM|292|950|2027|left|185|||68,67,68,63,62,65,73,68|70|1|0|0
Emanuel Moreira|2003-03-23|23|POR|CB|292|2000|2026|right|190|||58,33,59,48,71,72,62,60|77|1|0|0
Vitinho|2004-02-18|22|BRA|CM|292|1200|2026|left|173|||62,53,65,58,64,50,61,71|72|1|0|0
Fredy|2001-10-21|25|POR|AM|292|325|2027|right|173|||66,57,67,71,35,42,48,58|64|1|0|0
MT|2001-03-01|25|BRA|CB|292|3500|2027|left|185|||64,38,64,56,79,67,71,67|72|0|0|0
Dani Borges|2003-04-06|23|BRA|DM|292|500|2029|right|183|||57,48,61,62,60,59,70,59|69|0|0|0
Lucas Soares|1998-05-04|28|BRA|RB|292|1500|2026|right|174|||76,53,65,67,73,52,55,73|70|0|0|0
Vinícius Lopes|1999-05-07|27|BRA|RW|292|2500|2027|right|180|||80,62,64,74,34,50,58,67|70|0|0|0
Léo Jacó|2005-04-06|21|BRA|ST|292|4000|2029|left|192|||69,67,60,59,22,70,70,63|78|1|0|0
Kamika|2003-12-18|23|POR|RB|292|650|2027|right|185|||59,42,63,59,64,56,64,71|70|1|0|0
Miguel Maga|2002-11-16|24|POR|RB|293|1500|2026|right|175|||73,46,61,72,69,58,49,66|71|0|0|0
Óscar Rivas|2000-03-27|26|ESP|CB|293|1000|2027|right|190|||59,37,56,48,68,72,75,63|67|0|0|0
Matija Mitrović|2004-12-12|22|SRB|CM|293|2000|2028|right|182|||55,61,69,72,51,56,59,68|71|0|0|0
Oumar Camara|2007-05-11|19|FRA|LW|293|8000|2028|right|176|||75,56,64,70,31,36,41,63|80|0|0|0
Gonçalo Nogueira|2003-12-28|22|POR|CM|293|4000|2027|right|185|||63,57,76,70,57,59,70,66|73|0|0|0
Arnel Jakupović|1998-05-29|28|AUT|ST|293|800|2026|left|186|||74,68,60,67,25,60,66,61|67|0|0|0
Alan|2000-03-08|26|BRA|AM|293|5000|2028|right|161|||78,70,68,87,40,44,51,73|74|0|0|0
Gustavo Silva|1999-06-01|27|BRA|RW|293|4000|2027|right|180|||80,71,69,73,43,50,55,66|73|0|0|0
João Mendes|2000-04-13|26|POR|LB|293|2500|2027|left|179|||76,47,71,70,68,67,69,73|71|0|0|0
Yeimar Mosquera|2005-02-06|21|COL|CB|293|50|2028|right|190|||45,14,43,36,54,52,57,41|65|1|0|0
Beni Mukendi|2002-05-21|24|ANG|CM|293|4000|2028|right|180|||63,56,77,73,64,65,64,73|72|0|0|0
Miguel Nogueira|2005-02-27|21|POR|RW|293|1500|2028|left|182|||64,55,59,61,24,40,48,65|76|0|0|0
Telmo Arcanjo|2001-06-21|25|CPV|RW|293|3000|2026|left|180|||76,67,72,72,38,55,58,64|71|0|0|0
Victor Andersson|2004-10-22|22|SWE|LW|293|500|2027|right|174|||61,62,51,58,27,38,50,60|68|0|0|0
Samu|1996-04-21|30|POR|AM|293|2500|2026|left|170|||66,77,72,79,42,51,59,67|73|0|0|0
Toni Borevković|1997-06-18|29|CRO|CB|293|2000|2027|right|193|342||61,41,73,51,75,72,73,60|72|0|0|0
Juan Castillo|2003-01-13|23|COL|GK|293|500|2028|right|192|||65,65,59,57,66,57,59,43|67|0|0|0
Tony Strata|2004-09-07|22|ROU|RB|293|2000|2028|right|177|||70,42,61,66,63,59,61,67|74|0|0|0
Alioune Ndoye|2001-10-05|25|SEN|ST|293|1000|2028|right|194|||65,68,56,62,19,78,77,60|67|0|0|0
Thiago Balieiro|2003-02-23|23|BRA|CB|293|1000|2028|right|190|||54,31,56,49,68,70,61,61|73|0|0|0
Fabio Blanco|2004-02-18|22|ESP|LW|293|800|2028|right|179|||59,60,55,64,32,42,50,54|72|0|0|0
Lohann Doucet|2002-09-14|24|BFA|DM|293|700|2026|right|180|||54,47,70,62,66,57,70,63|67|0|0|0
Marco Cruz|2004-02-23|22|POR|AM|293|450|2028|left|181|||66,51,58,62,30,28,47,51|70|0|0|0
Oliwier Zych|2004-06-28|22|POL|GK|293|2000|2026|right|193|1||69,71,66,60,67,66,62,36|72|0|0|0
Francisco Dias|2002-10-23|24|POR|LB|293|200|2028|left|178|||68,37,61,50,58,51,66,70|66|0|0|0
Lucas Furtado|2005-03-09|21|BRA|GK|293|75|2027|right|197|||53,50,51,43,59,45,42,26|62|1|0|0
Lucas Cañizares|2002-05-10|24|ESP|GK|294|400|2027|right|188|||67,62,60,60,66,61,54,39|63|0|0|0
Bebeto|1990-01-01|36|BRA|RB|294|50|2026|right|174|||58,49,69,69,72,54,58,66|66|0|0|0
Christian Marques|2003-01-15|23|POR|CB|294|2000|2028|right|188|||60,32,58,59,67,68,72,62|72|0|0|0
João Afonso|1990-05-28|36|POR|CB|294|50|2026|right|188|||44,43,67,50,72,66,65,56|66|0|0|0
Farru|2001-02-25|25|ESP|CB|294|325|2027|left|183|||61,27,53,45,65,48,62,55|59|1|0|0
Cascavel|2005-01-23|21|POR|AM|294|650|2026|right|182|||58,58,61,56,29,54,45,57|72|1|0|0
Hélder Tavares|1989-12-26|37|CPV|CM|294|50|2026|right|180|||56,63,76,67,64,53,62,62|67|0|0|0
Henry Addo|2003-05-01|23|GHA|LW|294|500|2026|right|180|||70,61,54,59,27,48,48,60|69|0|0|0
Zé Ricardo|1998-09-04|28|BRA|LB|294|350|2028|left|175|||62,52,62,62,65,58,68,78|65|0|0|0
Yaya Sithole|1999-03-03|27|RSA|CM|294|600|2026|right|186|||51,58,75,69,55,58,61,68|66|0|0|0
Xabi Huarte|2001-02-25|25|ESP|AM|294|200|2027|right|172|||64,62,64,62,33,49,54,58|62|0|0|0
Carraça|1993-03-01|33|POR|RB|294|350|2026|right|177|||60,45,60,59,59,60,53,69|60|1|0|0
Gastón Novero|1998-07-06|28|ARG|LW|294|150|2026|right|168|||69,53,58,56,23,32,36,57|58|1|0|0
Tomané|1992-10-23|34|POR|ST|294|150|2028|right|182|||72,64,60,72,24,69,67,64|67|0|0|0
Hugo Félix|2004-03-03|22|POR|AM|294|800|2028|right|170|||68,59,59,66,35,40,37,57|72|0|0|0
Brayan Medina|2002-03-04|24|COL|CB|294|3000|2029|left|195|||67,33,66,58,66,76,77,67|70|0|0|0
Ruly García|2001-06-23|25|ESP|GK|294|150|2026|right|189|||60,52,65,55,55,59,59,37|60|1|0|0
Arjen van der Heide|2001-11-19|25|NED|RW|294|350|2026|left|174|||66,65,59,68,37,42,53,61|64|0|0|0
Mateus Sarará|2002-06-29|24|BRA|DM|294|400|2027|right|181|||54,48,60,48,62,64,63,68|65|1|0|0
Tiago Dias|1998-05-04|28|POR|LW|294|325|2026|left|175|||68,61,64,67,34,42,55,57|64|0|0|0
Rodrigo da Silva|2002-02-15|24|POR|GK|294|250|2026|right|183|||66,62,58,59,52,51,46,36|63|1|0|0
Cícero|1997-05-10|29|BRA|DM|294|500|2026|right|178|||51,56,66,61,69,67,67,67|66|0|0|0
Dani Rebollo|1999-12-10|27|ESP|GK|295|125|2028|right|185|||66,65,66,60,52,61,66,39|63|1|0|0
Lazar Rosić|1993-06-29|33|SRB|CB|295|275|2028|right|190|||59,37,51,56,73,67,70,54|67|0|0|0
Davi Schuindt|2004-04-26|22|BRA|CB|295|250|2028|right|183|||48,29,53,48,57,53,59,53|66|0|0|0
Carlos Ponck|1990-01-13|36|CPV|CB|295|200|2028|right|183|||52,38,61,59,67,74,73,49|67|1|0|0
Guilherme Neiva|2001-03-15|25|BRA|LW|295|300|2026|right|177|||70,57,57,73,29,45,43,57|65|0|0|0
Jorge Meireles|2004-04-04|22|POR|LW|295|600|2027|right|180|||67,57,60,58,31,38,46,52|68|0|0|0
Rodrigo Pinho|1991-05-30|35|BRA|ST|295|150|2026|left|185|||57,72,62,69,31,66,71,50|67|0|0|0
Abdoulaye Keita|2002-09-01|24|ESP|LW|295|200|2027|right|186|||57,62,51,67,21,46,58,51|63|0|0|0
Daniel Rivas|2001-12-06|25|PAR|LB|295|500|2026|left|177|||67,46,63,68,68,55,62,72|66|0|0|0
Régis N'do|2001-05-22|25|BFA|RW|295|475|2027|left|181|||71,64,68,65,33,40,54,65|66|1|0|0
Rafael Lobato|2006-02-23|20|BRA|RW|295|800|2028|left|170|291||58,55,57,62,27,27,40,62|75|0|0|0
Ruan Assis|2004-04-20|22|BRA|ST|295|800|2027|right|180|||62,57,57,63,25,65,72,52|72|1|0|0
Diogo Brasido|2003-05-24|23|POR|RB|295|475|2027|right|179|||64,41,59,66,60,51,59,63|65|1|0|0
Raul Steffens|1997-07-28|29|BRA|GK|295|400|2027|right|191|||67,61,69,69,75,68,64,46|67|0|0|0
André Sousa|1998-02-26|28|POR|LB|295|150|2029|left|174|||65,42,66,60,60,45,60,65|62|1|0|0
Deandre Kerr|2002-11-29|24|CAN|ST|295|1000|2026|right|180|||68,66,56,68,27,61,60,54|70|0|0|0
Talles Wander|2003-10-24|23|BRA|ST|295|800|2029|right|176|||67,67,57,68,19,54,49,59|71|1|0|0
Pedro Pimentel|2001-09-11|25|POR|CM|295|350|2029|right|0|||50,53,64,62,57,54,54,64|60|1|0|0
Roni|1999-04-15|27|BRA|DM|295|1000|2027|right|174|||55,44,72,69,65,61,67,74|67|0|0|0
Hiago|2003-09-10|23|BRA|CM|295|250|2029|right|0|292||64,47,65,55,54,45,54,61|64|1|0|0
Fernando Almeida|2004-10-13|22|POR|DM|295|1600|2028|right|185|||52,47,64,60,64,63,71,71|69|1|0|0
Mateus Pivô|1997-12-16|29|BRA|RB|295|300|2026|right|185|||69,49,63,65,63,52,59,70|64|0|0|0
Lucas Paes|1997-12-07|29|BRA|GK|296|75|2027|right|193|||65,60,63,52,62,59,57,49|62|1|0|0
Stopira|1988-05-20|38|CPV|CB|296|125|2028|left|180|||54,36,60,58,68,57,62,55|63|1|0|0
Juan María Alcedo|2001-02-05|25|ESP|LB|296|325|2028|left|178|||72,51,62,66,62,59,58,64|64|1|0|0
Volnei|2000-04-15|26|BRA|CB|296|450|2029|right|188|||59,35,54,50,70,62,66,62|65|0|0|0
Mohamed Ali Diadié|2004-10-22|22|MTN|CB|296|1600|2027|right|189|||54,29,61,48,66,62,71,56|70|1|0|0
Amine Oudrhiri|1992-11-04|34|MAR|DM|296|275|2026|right|184|||46,56,75,61,65,76,77,59|67|0|0|0
Álex Alfaro|2002-06-15|24|ESP|CM|296|800|2027|right|183|||56,61,72,63,55,54,63,72|71|1|0|0
Costinha|1992-08-25|34|POR|AM|296|225|2026|right|170|||71,58,65,66,37,38,43,64|63|1|0|0
Manu Pozo|2001-12-12|25|ESP|RW|296|250|2027|left|168|||67,55,63,69,29,34,45,54|63|1|0|0
Jorge Aguirre|2000-01-05|26|CUB|ST|296|600|2028|right|183|||68,69,59,63,17,58,66,57|66|0|0|0
Lisandru Olmeta|2005-07-21|21|FRA|GK|296|200|2028|right|190|||53,53,55,57,55,52,50,32|66|0|0|0
Carlos Reina|2005-05-24|21|ESP|CM|296|1600|2029|right|190|||51,57,63,67,56,65,65,71|72|1|0|0
Nuha Jatta|2006-03-15|20|GER|AM|296|2000|2027|right|193|||66,52,57,69,32,49,53,68|77|1|0|0
David Bruno|1992-02-14|34|POR|RB|296|150|2027|right|176|||63,45,63,59,66,60,60,70|64|1|0|0
Javi Vázquez|2000-09-24|26|ESP|LB|296|325|2028|left|178|||66,43,65,69,63,48,61,64|64|1|0|0
Malik Abubakari|2000-05-10|26|GHA|ST|296|400|2026|right|185|||56,70,52,65,26,65,59,62|64|0|0|0
Hugo Pérez|2002-12-16|24|ESP|CB|296|650|2027|right|189|||54,32,62,55,66,66,69,55|65|1|0|0
Luis Quintero|2004-10-12|22|COL|RW|296|1200|2027|right|178|||68,64,59,59,23,35,51,67|70|1|0|0
Adriel|2001-01-14|25|BRA|GK|296|900|2026|right|195|||70,70,74,61,67,67,61,52|70|0|0|0
João Marques|2002-02-13|24|POR|LW|296|1500|2028|right|179|176||70,65,63,70,31,41,56,65|73|0|0|0
Brian Agbor|2001-06-14|25|CMR|CB|296|250|2028|right|180|||60,32,59,49,68,57,67,57|63|1|0|0
Vando Félix|2002-09-03|24|GNB|LW|296|500|2028|right|179|||69,64,63,62,28,39,49,59|67|0|0|0
Kilian Nikiema|2003-06-22|23|BFA|GK|297|1050|2026|right|187|||66,73,67,60,68,58,58,38|73|1|0|0
Othniël Raterink|2006-04-07|20|NED|RB|297|1000|2029|right|189|66||58,35,52,60,57,61,59,65|77|0|0|0
Matteo Waem|2000-06-21|26|BEL|CB|297|550|2028|right|189|||61,34,65,53,67,70,69,60|66|1|0|0
Jonas Jensen-Abbew|2002-04-20|24|DEN|CB|297|750|2028|right|189|||51,35,50,50,71,68,69,58|65|0|0|0
Daryl van Mieghem|1989-12-05|37|NED|RW|297|150|2027|left|175|||63,63,61,76,33,43,50,58|66|1|0|0
Jan Žambůrek|2001-02-13|25|CZE|CM|297|400|2027|left|182|||62,56,70,65,59,60,62,76|66|0|0|0
Jesse Bal|2006-10-01|20|NED|LW|297|4800|2026|right|196|||74,62,64,62,33,36,55,62|79|1|0|0
Illaijh de Ruijter|2005-04-13|21|NED|ST|297|2400|2027|right|180|||76,63,57,65,24,58,54,62|78|1|0|0
Evan Rottier|2002-02-11|24|NED|ST|297|1600|2027|right|173|||73,70,59,69,30,62,56,66|71|1|0|0
Milan Hokke|2003-10-11|23|NED|RB|297|2400|2027|right|190|||68,44,67,64,69,69,73,69|72|1|0|0
Finn de Bruin|2004-04-05|22|NED|DM|297|2000|2028|right|180|||53,50,68,68,67,64,62,66|78|1|0|0
Jalen Hawkins|2001-01-24|25|USA|RW|297|650|2028|right|177|||76,56,70,66,42,51,47,70|67|1|0|0
Sekou Sylla|1999-01-09|27|GUI|LB|297|800|2028|left|180|||70,54,68,68,67,60,63,75|68|1|0|0
Luka Reischl|2004-02-10|22|AUT|ST|297|2400|2028|left|184|||75,67,57,64,24,57,73,59|75|1|0|0
Caleb Kramer|2006-08-01|20|KEN|GK|297|950|2029|left|0|||66,68,64,53,63,59,67,45|78|1|0|0
Cameron Peupion|2002-09-23|24|AUS|LW|297|350|2026|right|175|||58,60,58,67,32,45,52,60|66|0|0|0
Lasse Wilhelm|2001-05-03|25|GER|LB|297|475|2026|left|182|||61,57,67,63,67,66,67,72|66|1|0|0
Niclas Thiede|1999-04-14|27|GER|GK|297|525|2028|right|187|||72,68,68,57,64,65,66,52|68|1|0|0
Álex Pozo|1999-02-22|27|ESP|RW|297|1500|2026|right|173|||78,66,62,72,33,37,56,74|70|0|0|0
Juho Kilo|2002-06-23|24|FIN|DM|297|1600|2027|right|178|||63,58,66,65,70,65,66,74|73|1|0|0
Nigel Thomas|2001-02-01|25|CUW|LW|297|300|2026|right|177|||68,61,64,67,38,34,41,57|64|0|0|0
Dani van Loenen|2007-01-10|19|NED|RW|297|6400|2027|right|180|||73,58,70,67,29,41,53,70|80|1|0|0
Matěj Šín|2004-06-02|22|CZE|AM|297|3000|2029|right|180|||74,59,67,70,39,46,59,66|75|0|0|0
Sanyika Bergtop|2001-02-08|25|SUR|CB|297|325|2027|right|0|||58,39,65,57,64,67,67,57|64|1|0|0
Yannick Eduardo|2006-01-23|20|CZE|ST|297|2500|2026|left|193|104||57,62,55,66,19,65,68,50|81|0|0|0
Donát Bárány|2000-09-04|26|HUN|ST|297|800|2026|right|179|||66,71,64,69,14,66,68,64|68|1|0|0
Thijs Jansen|2001-11-29|25|NED|GK|298|350|2028|right|192|||69,62,68,61,69,61,61,45|67|1|0|0
Devid Eugene Bouah|2001-08-13|25|ITA|RB|298|650|2027|right|183|||70,51,66,71,65,63,69,67|67|1|0|0
Jorn Berkhout|2002-03-18|24|NED|CB|298|250|2027|right|184|||50,36,62,46,63,58,63,58|68|0|0|0
Ismaël Baouf|2006-09-17|20|MAR|CB|298|3200|2027|right|183|||59,34,56,56,64,63,69,52|79|1|0|0
Jamal Amofa|1998-11-25|28|NED|CB|298|600|2026|right|185|||57,41,62,57,67,67,72,67|66|0|0|0
Sami Bouhoudane|2008-01-13|18|MAR|ST|298|3200|2028|right|188|||64,66,47,57,15,63,63,56|84|1|0|0
Nicky Souren|1999-12-18|27|CUW|CM|298|550|2027|right|173|||61,56,72,71,55,61,66,70|66|1|0|0
Skye Vink|2006-07-01|20|NED|RW|298|3200|2026|right|187|||66,62,58,64,33,55,70,63|80|1|0|0
Rafik El Arguioui|2005-07-31|21|MAR|AM|298|500|2028|right|178|307||64,54,59,55,28,46,43,47|70|0|0|0
Ilyes Hamache|2003-02-11|23|FRA|LW|298|1600|2028|right|178|||68,62,69,69,35,45,56,62|71|1|0|0
Nicolas Binder|2002-01-13|24|AUT|ST|298|800|2029|right|192|||62,66,57,70,23,63,71,59|65|1|0|0
Billy van Duijl|2005-10-04|21|NED|CB|298|1500|2030|left|190|||53,29,49,46,63,67,65,57|76|0|0|0
Fabian Kvam|2001-04-06|25|NOR|RW|298|475|2026|right|0|||69,64,67,65,35,46,60,70|66|1|0|0
Rik Mulders|2000-08-06|26|NED|RB|298|725|2026|right|170|||70,47,59,76,64,56,52,79|67|1|0|0
Ethan Apkakou|2005-07-24|21|FRA|CM|298|1600|2027|right|184|||61,60,62,62,60,54,60,71|77|1|0|0
Wiebe van der Heide|2004-06-25|22|NED|DM|298|4000|2028|right|185|||56,58,70,67,70,72,69,68|75|1|0|0
Danyello Look|2001-08-08|25|NED|LW|298|650|2028|left|168|||81,66,58,65,40,36,51,68|67|1|0|0
Daan Visser|2001-02-20|25|NED|CM|298|400|2029|right|184|||63,66,67,60,65,60,61,71|65|1|0|0
Jasper Meijster|2002-01-28|24|NED|GK|298|550|2027|right|191|||64,76,64,64,68,70,61,48|68|1|0|0
Lucas Jetten|2007-06-07|19|NED|LB|298|700|2028|left|170|||54,35,61,62,53,48,52,52|73|0|0|0
Matthijs Kalisvaart|1998-07-18|28|NED|GK|298|400|2028|right|0|||75,67,66,61,60,59,62,50|67|1|0|0
Wiebe Kooistra|2006-07-23|20|NED|LW|298|8000|2026|right|176|||76,74,58,66,37,45,56,62|84|1|0|0
Morgan Costarelli|2005-04-28|21|FRA|LB|298|2800|2028|left|170|||69,47,59,63,70,57,57,64|78|1|0|0
Iwan Henstra|2006-10-10|20|NED|RW|298|4000|2026|left|187|||66,60,54,73,33,43,51,63|77|1|0|0
Jason Ceka|1999-11-10|27|GER|LW|298|800|2028|right|169|100||75,65,62,72,29,35,50,62|68|1|0|0
Mathieu Maertens|1995-03-27|31|BEL|AM|298|600|2028|right|182|||73,66,67,73,40,55,56,70|69|0|0|0
Stijn van Gassel|1996-10-18|30|NED|GK|299|1000|2026|left|185|||72,72,75,63,67,69,65,45|71|0|0|0
Eric da Silva Moreira|2006-05-03|20|GER|RB|299|800|2027|right|185|17||66,41,54,57,53,50,53,64|70|0|0|0
Rick Meissen|2002-02-24|24|NED|CB|299|800|2026|right|193|||52,32,60,48,65,69,70,66|72|0|0|0
Casper Widell|2003-05-05|23|SWE|CB|299|1500|2026|right|192|||51,31,65,56,67,63,74,53|72|0|0|0
Daniël van Vianen|2001-06-17|25|NED|DM|299|950|2026|right|175|||58,58,67,64,71,67,67,70|68|1|0|0
Aymen Sliti|2006-03-24|20|NED|LW|299|2000|2028|left|179|187||65,56,58,59,27,42,48,58|75|0|0|0
Irakli Yegoian|2004-03-19|22|GEO|AM|299|1800|2027|right|168|||62,62,59,75,34,38,48,57|79|0|0|0
Mario Domínguez|2004-02-10|22|ESP|ST|299|200|2027|right|175|50||45,59,50,52,14,57,60,50|65|0|0|0
Noah Naujoks|2002-05-02|24|NED|AM|299|1500|2026|right|183|||65,62,60,75,36,55,69,72|72|0|0|0
Alireza Jahanbakhsh|1993-08-11|33|IRN|RW|299|500|2026|right|180|||75,63,69,72,30,46,64,75|70|0|0|0
Kasey Bos|2004-05-08|22|AUS|LB|299|450|2028|left|180|||57,43,51,55,60,49,50,64|67|0|0|0
Jan Plug|2005-04-02|21|NED|CB|299|4000|2027|left|188|187||53,26,52,54,71,69,66,57|79|1|0|0
Simon Janssen|2000-09-25|26|NED|LB|299|400|2026|left|179|||65,46,66,64,66,53,63,59|64|0|0|0
Celton Biai|2000-08-13|26|GNB|GK|299|800|2027|right|188|||68,67,74,70,69,59,65,43|69|1|0|0
Valentin Sulzbacher|2005-03-11|21|AUT|CM|299|1000|2026|right|192|||53,52,59,61,49,62,73,65|71|0|0|0
David Garden|2005-01-20|21|SUR|RW|299|2000|2029|right|175|||70,60,54,68,28,41,44,61|76|1|0|0
Lennard Hartjes|2003-04-07|23|NED|CM|299|800|2026|right|170|||56,57,65,63,55,49,55,69|68|0|0|0
Ilano Silva Timas|2002-09-29|24|CPV|LW|299|2000|2026|left|183|||77,66,70,66,32,60,65,72|73|1|0|0
Osman Turay|2001-06-18|25|GER|CB|299|475|2027|right|0|||58,31,59,52,71,56,72,67|66|1|0|0
Yacqub Finey|2001-10-24|25|SWE|ST|299|400|2026|right|182|||64,70,53,61,21,62,65,62|65|1|0|0
Guilliano Cairo|2006-03-18|20|NED|CB|299|2400|2026|right|181|||56,30,57,61,67,61,57,54|76|1|0|0
Marlon van de Wetering|2007-11-26|19|JAM|RB|299|6400|2029|right|188|||70,50,64,57,65,61,64,69|80|1|0|0
Nesto Groen|2004-07-22|22|NED|ST|299|100|2026|right|185|||50,58,47,57,19,47,52,46|62|0|0|0
Ágúst Orri Þorsteinsson|2005-01-14|21|ISL|ST|299|12000|2028|left|193|||66,75,65,70,30,79,71,63|81|1|0|0
Tijmen Holla|2006-07-25|20|NED|GK|299|75|2026|right|194|||55,54,56,43,54,47,52,33|70|0|0|0
Luuk Koopmans|1993-11-18|33|NED|GK|300|200|2026|right|190|||71,69,67,63,69,70,65,48|69|0|0|0
Siebe Wylin|2003-05-27|23|BEL|RB|300|400|2026|right|180|||58,40,57,63,60,57,54,65|67|0|0|0
Rodrigo Guth|2000-11-10|26|BRA|CB|300|1200|2028|right|191|||58,41,64,51,71,72,67,66|68|0|0|0
Yassin Oukili|2001-01-03|25|MAR|CM|300|700|2027|right|195|||52,59,70,70,62,60,69,67|66|0|0|0
Syb van Ottele|2002-02-02|24|NED|CB|300|600|2026|right|185|||51,31,58,48,64,73,72,61|69|0|0|0
Kristoffer Peterson|1994-11-28|32|SWE|LW|300|450|2027|right|185|||70,65,65,72,31,59,50,61|68|0|0|0
Jasper Dahlhaus|2001-11-27|25|NED|LB|300|1400|2027|left|176|||76,54,70,66,65,61,65,71|68|0|0|0
Anthony Descotte|2003-08-03|23|BEL|ST|300|600|2028|right|179|315||70,65,53,61,17,49,54,58|73|0|0|0
Ole Romeny|2000-06-20|26|IDN|ST|300|800|2027|right|185|242||66,68,52,62,27,66,67,63|65|0|0|0
Ivo Pinto|1990-01-07|36|POR|RB|300|250|2026|right|182|||68,49,71,74,65,61,67,74|68|0|0|0
Sven Simons|2004-03-02|22|NED|CM|300|75|2026|left|0|||46,43,56,53,40,41,39,52|59|1|0|0
Nick de Groot|2001-08-20|25|NED|CB|300|50|2028|left|173|||53,21,50,44,53,46,50,42|53|1|0|0
Édouard Michut|2003-03-04|23|FRA|CM|300|1200|2026|right|178|||55,62,67,58,64,60,71,64|67|0|0|0
Shiloh 't Zand|2003-05-14|23|SUR|AM|300|300|2027|right|177|187||60,51,62,59,33,35,51,60|66|0|0|0
Philip Brittijn|2004-04-09|22|NED|CM|300|1600|2027|right|182|||63,59,65,68,63,45,60,65|70|0|0|0
Daley Sinkgraven|1995-07-04|31|NED|LB|300|300|2027|left|179|||72,54,70,61,63,57,69,76|67|0|0|0
Lequincio Zeefuik|2004-11-26|22|NED|ST|300|850|2026|right|197|||56,59,54,64,20,67,70,55|70|0|0|0
Justin Hubner|2003-09-14|23|IDN|CB|300|1000|2027|left|187|||59,31,57,46,68,60,64,53|74|0|0|0
Mattijs Branderhorst|1993-12-31|32|NED|GK|300|800|2028|right|192|||84,71,62,67,73,68,73,52|72|0|0|0
Kaylen Reitmaier|1996-10-24|30|GER|GK|300|75|2028|left|191|||56,50,46,46,56,46,56,33|51|1|0|0
Kevin van Burgsteden|2001-12-03|25|NED|CB|300|75|2026|right|0|||43,18,43,42,51,48,47,42|50|1|0|0
Moussa Gbemou|2007-09-09|19|BEL|CM|300|75|2027|right|0|||50,35,49,52,40,31,35,50|63|1|0|0
Gani Büyükhan|2009-10-07|17|BEL|AM|300|75|2029|right|182|||50,45,47,47,15,27,38,46|62|1|0|0
Iván Márquez|1994-06-09|32|ESP|CB|300|450|2027|right|191|||48,42,55,56,73,71,73,64|68|0|0|0
Mohamed Ihattaren|2002-02-12|24|MAR|AM|300|3000|2026|left|183|||64,72,74,67,40,55,63,69|73|0|0|0
Kjetil Haug|1998-06-12|28|NOR|GK|301|400|2028|right|191|||65,66,71,67,72,61,67,52|67|0|0|0
Alfons Sampsted|1998-04-06|28|ISL|RB|301|1500|2027|right|180|||75,51,67,68,66,62,64,81|69|0|0|0
Gerrit Nauber|1992-04-13|34|GER|CB|301|300|2026|right|186|||51,35,66,55,70,70,70,55|67|0|0|0
Joris Kramer|1996-08-02|30|NED|CB|301|1800|2027|left|187|||64,44,69,62,71,74,85,70|72|0|0|0
Dean James|2000-04-30|26|IDN|LB|301|1700|2027|left|177|||69,52,70,83,65,53,57,67|68|0|0|0
Tino Jukić|2001-10-10|25|CRO|CB|301|500|2026|right|193|||49,36,61,46,67,70,73,62|65|0|0|0
Evert Linthorst|2000-03-03|26|NED|CM|301|1200|2027|right|187|||58,63,75,65,63,60,67,72|68|0|0|0
Stefán Ingi Sigurðarson|2001-01-27|25|ISL|ST|301|2000|2029|left|194|||76,69,60,69,35,75,76,75|71|0|0|0
Søren Tengstedt|2000-06-30|26|DEN|AM|301|700|2026|left|187|||58,65,69,69,36,51,53,60|66|0|0|0
Oskar Sivertsen|2004-02-15|22|NOR|LW|301|450|2027|right|177|||62,59,49,61,29,48,43,53|66|0|0|0
Robbin Weijenberg|2004-11-08|22|NED|CM|301|200|2026|right|180|||51,45,63,59,49,45,53,52|66|0|0|0
Victor Edvardsen|1996-01-14|30|SWE|ST|301|800|2027|right|185|||68,70,64,63,33,70,73,62|68|0|0|0
Mathis Suray|2001-07-26|25|BEL|LW|301|3500|2026|right|173|||75,66,69,82,30,42,46,74|73|0|0|0
Richonell Margaret|2000-07-07|26|SUR|RW|301|75|2027|right|191|||63,44,51,56,24,32,42,45|53|1|0|0
Eus Waayers|2006-04-08|20|NED|RB|301|350|2028|right|181|||52,34,62,56,51,48,48,62|68|0|0|0
Melle Meulensteen|1999-07-04|27|NED|DM|301|2500|2028|right|188|||54,57,78,66,66,76,81,77|71|0|0|0
Nick Marsman|1990-10-01|36|NED|GK|301|125|2026|right|188|||71,65,72,63,66,58,62,44|68|0|0|0
Thibo Baeten|2002-06-04|24|BEL|ST|301|500|2028|left|182|||67,63,61,58,25,62,59,52|70|0|0|0
Giovanni van Zwam|2004-01-02|22|NED|CB|301|300|2026|right|185|||45,33,57,54,58,51,61,65|64|0|0|0
Julius Dirksen|2003-02-02|23|NED|CB|301|800|2028|left|185|||54,28,65,43,68,56,63,57|68|0|0|0
Tomas Galvez|2005-01-28|21|FIN|LB|301|50|2026|left|176|||52,32,48,55,52,38,41,54|61|1|0|0
Pim Saathof|2003-12-28|22|NED|CB|301|75|2026|right|177|||50,22,47,39,59,50,54,41|63|0|0|0
Erik Flataker|2004-12-26|22|NOR|ST|301|600|2029|right|182|||62,59,51,55,18,58,59,52|69|0|0|0
Ofosu Boakye|2007-07-10|19|GHA|ST|301|75|2028|right|181|||47,59,47,48,14,49,42,46|72|0|0|0
Nando Verdoni|2003-07-09|23|NED|GK|301|25|2028|right|189|||57,60,50,43,62,54,50,37|63|0|0|0
Yassir Salah Rahmouni|2006-06-13|20|NED|CM|301|450|2028|right|0|||46,52,57,56,47,41,47,64|71|0|0|0
Etienne Vaessen|1995-07-26|31|SUR|GK|302|2500|2028|right|187|||83,70,81,61,71,70,68,59|76|0|0|0
Wouter Prins|2004-02-06|22|NED|LB|302|450|2027|left|170|||66,26,54,60,57,45,45,61|69|0|0|0
Thijmen Blokzijl|2005-02-25|21|NED|CB|302|4000|2026|right|190|||65,29,55,56,69,63,63,61|77|0|0|0
Márk Csinger|2003-05-31|23|HUN|CB|302|800|2029|right|185|||55,30,58,54,67,67,58,57|68|1|0|0
Marco Rente|1997-02-25|29|GER|RB|302|1300|2026|right|187|||66,49,69,74,68,68,68,76|69|0|0|0
Travis Hernes|2005-11-04|21|NOR|CM|302|350|2029|right|179|||57,46,56,67,51,39,47,60|75|0|0|0
Tika de Jonge|2003-03-11|23|NED|CM|302|1800|2027|right|173|||68,56,66,72,62,43,58,72|76|0|0|0
Brynjólfur Willumsson|2000-08-12|26|ISL|ST|302|900|2026|right|185|||64,71,49,68,26,65,62,69|66|0|0|0
Jacob Ondrejka|2002-09-02|24|SWE|LW|302|5500|2028|right|180|||80,70,69,74,36,52,64,64|74|0|0|0
Nikolas Brandis|2005-05-06|21|SVK|LB|302|1600|2028|left|180|||65,45,60,57,67,51,61,60|72|1|0|0
Lovro Štubljar|2004-08-09|22|SVN|GK|302|150|2028|left|191|||55,57,56,53,59,53,51,35|65|0|0|0
Jorg Schreuders|2004-09-09|22|NED|LW|302|1700|2026|right|177|||63,52,59,72,27,50,50,61|74|0|0|0
Elvis van der Laan|2008-02-29|18|SWE|CB|302|100|2027|right|0|||41,21,41,40,57,57,42,43|65|0|0|0
Alvin Nordin|2007-12-24|19|SWE|DM|302|3200|2029|left|172|||64,52,60,60,64,49,61,63|76|1|0|0
David van der Werff|2004-08-31|22|NED|RW|302|2000|2028|right|180|||61,63,59,69,33,47,53,64|74|0|0|0
Tygo Land|2006-01-11|20|NED|CM|302|2500|2026|right|178|||62,57,64,63,53,50,54,61|75|0|0|0
Oskar Zawada|1996-02-01|30|POL|ST|302|500|2027|right|192|||67,70,47,69,31,75,65,64|68|0|0|0
Nils Eggens|2005-04-08|21|NED|ST|302|950|2028|right|186|||66,59,51,55,19,57,63,61|71|1|0|0
Malcolm Jeng|2005-03-09|21|SWE|CB|302|2000|2028|left|190|||53,33,56,52,66,66,63,55|74|0|0|0
Pelle Clement|1996-05-19|30|NED|CM|302|600|2027|right|177|||61,58,69,74,63,58,62,72|67|0|0|0
Thom van Bergen|2004-01-06|22|NED|ST|302|3000|2027|right|180|||63,73,52,59,24,58,69,63|79|0|0|0
Tyrique Mercera|2003-12-19|23|CUW|RB|302|600|2028|right|187|||61,45,63,68,59,56,59,69|71|0|0|0
Pelle Boevink|1998-01-06|28|NED|GK|302|75|2026|right|190|||62,60,60,51,54,63,52,40|59|1|0|0
Hans Hateboer|1994-01-09|32|NED|RB|302|1800|2026|right|187|||77,58,76,74,74,71,72,68|74|0|0|0
Ryan Metu|2008-08-28|18|NED|LW|302|1600|2028|right|0|||63,54,57,56,23,35,39,55|75|1|0|0
Jesper Mosselaar|2001-05-25|25|NED|CB|302|250|2028|right|190|||52,30,58,45,64,71,62,60|63|1|0|0
Mees Hilgers|2001-05-13|25|IDN|CB|303|3000|2026|right|185|||67,34,66,65,75,71,78,65|73|0|0|0
Maas Willemsen|2003-04-29|23|NED|CB|303|4500|2028|left|190|||55,38,62,54,73,76,78,68|74|0|0|0
Sam Kersten|1998-01-30|28|NED|CB|303|2000|2026|right|191|||61,33,64,57,66,77,79,60|69|0|0|0
Dirk Proper|2002-02-24|24|NED|DM|303|1500|2026|right|168|||63,52,68,71,66,62,64,67|69|0|0|0
Maxence Rivera|2002-05-30|24|FRA|LW|303|3000|2027|right|171|||75,62,63,77,32,46,55,70|76|0|0|0
Dylan Vente|1999-05-09|27|SUR|ST|303|2500|2028|right|181|||75,76,56,66,25,60,76,66|71|0|0|0
Ringo Meerveld|2002-12-21|24|NED|AM|303|5000|2028|right|174|||65,71,71,75,44,57,64,76|75|0|0|0
Luca Oyen|2003-03-14|23|BEL|LW|303|900|2028|right|172|||64,59,62,68,33,26,42,67|72|0|0|0
Mats Egbring|2006-09-17|20|NED|RB|303|300|2027|right|183|||62,39,47,54,57,49,51,54|71|0|0|0
Levi Smans|2003-03-25|23|NED|AM|303|1500|2027|right|175|||59,54,68,74,32,46,57,63|73|0|0|0
Marcus Linday|2003-06-02|23|SWE|CM|303|5000|2028|right|189|||68,69,72,67,66,69,73,76|72|0|0|0
Roberts Uldriķis|1998-04-03|28|LAT|ST|303|550|2026|right|198|||61,71,52,59,23,65,61,62|65|0|0|0
Vasilios Zagaritis|2001-05-04|25|GRE|LB|303|3000|2027|left|178|||84,57,66,69,70,64,74,76|73|0|0|0
Jacob Trenskow|2000-11-26|26|DEN|RW|303|7500|2027|left|178|||78,72,75,76,41,52,69,79|75|0|0|0
Marko Farji|2004-03-16|22|IRQ|LW|303|1700|2029|right|184|||69,61,59,63,29,46,49,56|76|0|0|0
Bernt Klaverboer|2005-09-26|21|NED|GK|303|3000|2026|right|190|||67,71,64,68,61,67,61,46|79|0|0|0
Darling Bladi|2004-06-11|22|FRA|LB|303|75|2028|left|164|||53,38,53,51,51,45,51,60|62|1|0|0
Hristiyan Petrov|2002-06-24|24|BUL|CB|303|500|2028|left|184|||52,28,62,47,66,62,67,62|66|0|0|0
Lanroy Machine|2005-10-13|21|FRA|ST|303|1500|2027|right|183|128||58,66,50,64,19,56,51,53|76|0|0|0
Timo Schreuder|2006-09-25|20|NED|GK|303|75|2026|right|195|||47,54,51,44,46,48,47,27|63|1|0|0
Nolhan Courtens|2006-12-20|20|COD|AM|303|150|2026|right|174|||56,47,55,58,26,45,41,50|65|0|0|0
Andries Noppert|1994-04-07|32|NED|GK|303|300|2026|left|203|||69,71,71,66,73,55,61,60|69|0|0|0
Oliver Braude|2004-02-21|22|NOR|RB|303|5000|2026|right|174|||69,57,64,78,66,55,59,76|76|0|0|0
Jasper Schendelaar|2000-09-02|26|NED|GK|304|1500|2026|right|186|||75,69,74,68,65,65,73,52|71|0|0|0
Sherel Floranus|1998-08-23|28|CUW|LB|304|800|2026|right|185|||64,46,70,69,67,59,61,72|67|0|0|0
Olivier Aertssen|2004-08-07|22|NED|RB|304|650|2026|right|183|||63,39,61,55,57,50,51,67|69|0|0|0
Tijs Velthuis|2002-01-12|24|NED|CB|304|500|2028|left|190|||63,30,58,55,62,68,71,56|70|0|0|0
Jan Bürger|2007-03-10|19|GER|RB|304|3000|2026|right|180|||68,46,56,59,62,50,43,61|78|0|0|0
Younes Namli|1994-06-20|32|DEN|RW|304|1000|2027|left|180|||72,70,73,74,36,53,60,69|72|0|0|0
Tobias Sommer|2001-11-27|25|DEN|DM|304|1500|2028|right|187|||57,54,72,66,70,71,69,66|68|0|0|0
Elias Sørensen|1999-09-18|27|DEN|LW|304|1200|2028|right|189|||73,66,65,68,35,54,48,60|67|0|0|0
Koen Kostons|1999-09-18|27|NED|ST|304|1500|2028|right|185|||70,72,63,68,30,67,68,62|69|0|0|0
Dylan Mbayo|2001-10-11|25|BEL|RW|304|500|2026|left|175|||71,60,65,68,31,40,56,63|66|0|0|0
Tom de Graaff|2004-12-10|22|NED|GK|304|1000|2029|left|193|||69,60,59,59,62,62,61,48|68|0|0|0
Sydney van Hooijdonk|2000-02-06|26|NED|ST|304|1000|2027|right|190|285||66,68,55,70,28,66,77,64|67|0|0|0
Odysseus Velanas|1998-06-05|28|NED|AM|304|550|2026|right|180|||66,60,69,69,40,55,53,61|66|0|0|0
Gabriël Reiziger|2005-10-10|21|NED|AM|304|250|2027|right|177|||53,46,63,59,27,35,37,45|69|0|0|0
Ibrahim Cissoko|2003-03-26|23|GUI|LW|304|50|2028|right|188|||54,49,47,52,20,35,45,53|61|1|0|0
Nick Viergever|1989-08-03|37|NED|CB|304|300|2026|left|183|||56,28,70,56,73,63,72,59|69|0|0|0
Thijs Oosting|2000-05-02|26|NED|AM|304|900|2028|left|176|||65,59,69,75,32,47,57,78|68|0|0|0
Jadiel Pereira da Gama|2009-12-15|17|NED|DM|304|1500|2028|right|182|||54,40,57,51,59,46,46,56|74|0|0|0
Simon Graves|1999-05-22|27|DEN|CB|304|1500|2027|right|191|||61,38,67,60,68,73,76,63|69|0|0|0
Ryan Thomas|1994-12-20|32|NZL|DM|304|650|2027|right|174|||61,51,71,67,68,61,67,81|69|0|0|0
Damian van der Haar|2004-01-16|22|NED|CB|304|400|2027|left|187|||50,22,54,42,63,47,60,49|67|0|0|0
Nick Fichtinger|2004-04-06|22|NED|DM|304|350|2027|right|178|||49,46,57,49,56,54,61,63|68|0|0|0
Gilles van der Wal|2008-06-24|18|NED|AM|304|75|2026|right|0|||48,37,48,51,18,37,30,45|66|1|0|0
Givaro Rahajaän|2008-02-19|18|NED|CM|304|100|2028|left|170|||45,45,54,56,49,36,35,55|69|0|0|0
Duke Verduin|2003-10-30|23|NED|GK|304|25|2027|right|195|||47,58,60,54,65,45,44,34|61|0|0|0
Filip Krastev|2001-10-15|25|BUL|AM|304|3000|2026|right|179|320||70,70,74,72,48,57,63,74|72|0|0|0
Filip Bednarek|1992-09-26|34|POL|GK|305|200|2026|right|188|||72,67,67,62,60,68,56,46|67|0|0|0
Michael Brouwer|1993-01-21|33|NED|GK|305|250|2027|right|190|||67,71,69,69,69,71,60,46|69|0|0|0
Pascal Kuiper|2004-03-17|22|NED|GK|305|75|2026|right|194|||61,59,47,45,56,52,51,33|58|0|0|0
Bas Kuipers|1994-08-17|32|NED|LB|305|800|2027|left|180|||71,54,75,72,68,64,72,70|70|0|0|0
Max de Ligt|2004-07-20|22|NED|CB|305|75|2026|right|189|||47,25,38,42,59,50,59,43|62|0|0|0
Lushendry Martes|2008-05-06|18|NED|RB|305|3000|2029|right|180|||61,37,60,61,57,57,52,71|79|0|0|0
Bruno Martins Indi|1992-02-08|34|NED|CB|305|300|2026|left|185|||56,35,68,53,71,71,66,62|68|0|0|0
Teo Quintero|1999-03-02|27|VEN|CB|305|1300|2026|left|188|||63,39,57,56,75,64,74,64|69|0|0|0
Boyd Reith|1999-05-05|27|NED|RB|305|350|2029|right|176|||70,47,66,65,64,55,54,65|65|0|0|0
Nick Verschuren|2005-01-13|21|NED|CB|305|1000|2029|right|182|||49,30,46,50,66,53,53,55|74|0|0|0
Giannino Vianello|2007-06-10|19|NED|LB|305|300|2028|left|0|||55,33,56,58,54,52,41,47|66|0|0|0
Marvin Young|2005-10-02|21|NED|CB|305|5000|2028|right|182|||56,32,56,54,69,72,69,65|75|0|0|0
Julian Baas|2002-04-16|24|NED|CM|305|700|2026|right|184|||59,63,68,61,65,54,70,64|70|0|0|0
Isaac Babadi|2005-04-06|21|NED|AM|305|1500|2027|right|179|||58,49,63,69,27,46,55,63|73|0|0|0
Robin van Cruijsen|2006-02-20|20|NED|AM|305|1200|2029|left|170|||70,57,60,57,31,38,42,51|77|0|0|0
Cedric Hatenboer|2005-03-19|21|NED|DM|305|2000|2028|right|188|||51,45,64,54,61,57,64,68|77|0|0|0
Shunsuke Mito|2002-09-28|24|JPN|LW|305|2000|2027|right|163|||72,71,55,70,35,42,48,64|71|0|0|0
Alwande Roaldsøy|2004-06-09|22|NOR|CM|305|800|2029|right|193|||59,57,65,59,46,63,68,61|72|0|0|0
Jens Toornstra|1989-04-04|37|NED|AM|305|200|2026|right|180|||70,58,69,71,37,58,62,70|67|0|0|0
Mitchell van Bergen|1999-08-27|27|NED|RW|305|1500|2028|right|170|||79,64,63,71,27,40,51,61|69|0|0|0
Joel Ideho|2003-03-17|23|NED|LW|305|2400|2027|left|175|||75,62,68,69,32,41,57,72|79|1|0|0
Andrej Kostić|2007-01-16|19|MNE|ST|305|5000|2027|right|188|||65,68,44,57,20,59,63,50|75|0|0|0
Casper Terho|2003-06-24|23|FIN|RW|305|1000|2029|left|184|||64,67,62,67,35,43,48,62|69|0|0|0
Milan Zonneveld|2003-10-08|23|NED|ST|305|450|2028|right|198|||61,58,50,60,26,69,69,66|68|0|0|0
Ronald Koeman Jr.|1995-05-23|31|NED|GK|306|700|2027|right|188|||72,72,68,67,67,77,65,54|70|0|0|0
Jeff Hardeveld|1995-02-27|31|NED|LW|306|450|2027|left|184|||66,63,70,75,34,45,54,63|68|0|0|0
Gerald Alders|2005-05-07|21|NED|RB|306|700|2026|right|179|||59,29,53,61,56,44,50,58|70|0|0|0
Abdelnour Soualhia|2001-06-27|25|FRA|CB|306|1200|2028|right|194|||52,38,53,56,71,77,75,76|69|1|0|0
Prince Aning|2004-04-23|22|NED|LB|306|2400|2028|left|176|||75,53,67,66,65,54,57,65|74|1|0|0
Isaiah Ahmed|2005-12-28|20|CUW|CM|306|125|2026|right|186|||51,42,57,49,42,50,59,63|68|0|0|0
Rui Mendes|1999-11-10|27|POR|RW|306|200|2027|right|180|||71,55,53,67,30,35,46,53|62|0|0|0
Emirhan Demircan|2005-01-20|21|TUR|LW|306|450|2027|left|181|307||63,55,52,59,24,46,50,50|69|0|0|0
Jelani Seedorf|2004-12-12|22|NED|ST|306|250|2027|right|179|||58,58,45,49,21,53,54,47|62|0|0|0
Tyrone Owusu|1999-03-05|27|NED|CM|306|600|2026|right|181|||63,53,69,67,58,61,65,77|66|0|0|0
Nökkvi Þeyr Þórisson|1999-08-13|27|ISL|RW|306|800|2026|right|188|305||76,65,66,68,41,50,60,66|68|1|0|0
Finn Mulder|2008-02-01|18|NED|GK|306|475|2028|left|188|||59,63,62,58,60,60,50,38|79|1|0|0
Harrie Kuster|2005-09-11|21|NED|CM|306|175|2026|right|183|||45,46,59,57,46,49,45,56|63|0|0|0
Nigel Ogidi Nwankwo|1998-08-04|28|NED|LW|306|125|2026|left|183|||72,57,54,64,28,42,56,60|62|0|0|0
Sem Valk|2002-02-16|24|NED|CB|306|3200|2027|right|195|||56,32,65,62,70,82,78,62|76|1|0|0
Nils Rossen|2004-08-01|22|NED|DM|306|700|2026|right|181|||46,44,59,62,56,63,65,65|66|0|0|0
Gabi Caschili|2003-07-14|23|NED|DM|306|1600|2028|right|171|||55,49,72,79,62,52,69,71|76|1|0|0
Fabiano Rust|2005-01-16|21|NED|AM|306|4800|2028|right|178|||69,62,67,75,37,43,53,62|75|1|0|0
Daan Reiziger|2001-06-18|25|NED|GK|306|100|2026|right|184|||65,58,55,58,61,58,54,31|61|0|0|0
Fofin Turay|2004-06-07|22|NED|LW|306|100|2027|right|178|||55,52,53,57,18,38,37,50|62|0|0|0
Noach Shenkman|2006-10-02|20|NED|DM|306|4800|2026|right|185|||50,47,62,59,70,67,69,67|84|1|0|0
Patrick Brouwer|2001-03-19|25|NED|AM|306|750|2027|right|176|||76,62,70,69,41,41,59,59|67|0|0|0
Rojendro Oudsten|2007-11-12|19|SUR|CM|306|100|2027|right|178|||54,44,56,49,42,41,41,60|71|0|0|0
Ar'jany Martha|2003-09-04|23|CUW|RW|306|1200|2027|left|180|||63,67,65,63,32,45,50,67|69|0|0|0
Marvin Peersman|1991-02-10|35|BEL|LB|306|250|2027|left|185|||63,47,68,71,71,60,74,69|68|0|0|0
Vasilis Barkas|1994-05-30|32|GRE|GK|307|3000|2027|left|196|||82,79,78,68,74,81,71,48|78|0|0|0
Siebe Horemans|1998-06-02|28|BEL|RB|307|3000|2027|right|186|||72,55,69,68,76,69,72,78|73|0|0|0
Matisse Didden|2001-10-08|25|BEL|CB|307|3000|2027|right|198|||63,44,56,55,72,78,85,64|72|0|0|0
Nikolas Panayiotou|2000-05-12|26|CYP|CB|307|1000|2026|left|183|||61,36,59,62,69,61,75,66|66|0|0|0
Guus Offerhaus|2001-01-03|25|NED|CB|307|800|2028|right|188|||58,40,58,52,70,70,70,61|67|0|0|0
Victor Jensen|2000-02-08|26|DEN|AM|307|2500|2026|right|175|||71,61,80,74,42,48,53,68|71|0|0|0
Joris van Overeem|1994-06-01|32|NED|DM|307|1000|2026|right|181|||61,66,75,73,71,69,74,67|71|0|0|0
Artem Stepanov|2007-08-10|19|UKR|ST|307|5000|2026|right|192|107||55,68,58,54,18,63,67,54|80|0|0|0
Yoann Cathline|2002-07-22|24|FRA|LW|307|6000|2028|right|176|||75,66,65,77,24,56,57,71|75|0|0|0
Ángel Alarcón|2004-05-15|22|ESP|LW|307|6000|2028|right|181|||73,68,59,77,33,48,47,68|80|0|0|0
Adrian Blake|2005-07-15|21|ENG|LW|307|2000|2026|right|182|||68,60,56,66,35,46,55,62|71|0|0|0
Sem van Duijn|2004-03-18|22|NED|ST|307|800|2026|right|181|||64,60,54,61,18,53,60,56|71|0|0|0
Jakov Medić|1998-09-07|28|CRO|CB|307|2000|2027|right|191|30||59,33,60,60,73,75,72,64|70|0|0|0
Dani de Wit|1998-01-28|28|NED|AM|307|3500|2027|right|184|||72,72,73,72,44,54,65,75|72|0|0|0
Neville Ogidi Nwankwo|2002-10-08|24|SUR|CB|307|800|2026|right|189|||59,32,63,51,66,65,69,52|67|0|0|0
Sergio Padt|1990-06-06|36|NED|GK|307|75|2028|right|196|||55,53,52,40,55,49,51,35|52|1|0|0
Niklas Vesterlund|1999-06-06|27|DEN|RB|307|1500|2026|right|185|||75,54,64,63,70,71,68,77|70|0|0|0
Miliano Jonathans|2004-04-05|22|IDN|RW|307|750|2027|left|178|||68,55,51,62,23,43,42,54|73|0|0|0
Alonzo Engwanda|2003-01-27|23|BEL|DM|307|8000|2027|right|173|||62,62,73,68,71,62,74,79|81|0|0|0
Noah Ohio|2003-01-16|23|NED|ST|307|1000|2026|left|183|||67,63,49,68,31,70,60,57|68|0|0|0
Kevin Paredes|2003-05-07|23|USA|LW|307|2000|2026|left|175|||67,66,62,72,33,41,47,63|70|0|0|0
Kevin Gadellaa|2003-04-08|23|NED|GK|307|250|2026|right|210|||65,57,58,49,65,50,58,33|64|0|0|0
Davy van den Berg|2000-02-04|26|NED|CM|307|1500|2027|left|190|||62,57,75,67,66,65,66,71|68|0|0|0
Nordin Amrabat|1987-03-31|39|MAR|RW|307|125|2029|right|179|||65,62,78,72,41,44,58,57|68|0|0|0
Marius Broholm|2004-12-26|22|NOR|RW|307|5000|2029|left|173|||71,64,74,69,42,45,55,66|80|0|0|0
Arthur Zagré|2001-10-04|25|BFA|LB|307|2000|2028|left|168|||75,55,70,72,70,57,57,74|70|0|0|0
Thomas Didillon-Hödl|1995-11-28|31|FRA|GK|308|800|2028|left|193|||80,75,64,66,78,64,67,47|73|0|0|0
Alessandro Ciranni|1996-06-28|30|BEL|RB|308|650|2028|right|172|||76,51,74,71,62,49,59,75|69|0|0|0
Justin Hoogma|1998-06-11|28|NED|CB|308|500|2026|left|190|||54,34,64,55,62,77,70,64|65|0|0|0
Hidde ter Avest|1997-05-20|29|NED|RB|308|550|2028|right|182|||70,47,61,61,71,61,59,73|67|1|0|0
Calvin Twigt|2003-01-30|23|NED|DM|308|750|2027|right|183|||55,51,63,57,62,65,67,66|73|0|0|0
Jaden Slory|2005-05-09|21|NED|RW|308|700|2026|right|175|187||64,51,54,59,20,34,30,57|70|0|0|0
Kasper Boogaard|2006-01-29|20|NED|DM|308|2500|2028|right|187|||54,45,58,59,63,62,56,66|77|0|0|0
Devin Haen|2004-06-18|22|NED|ST|308|2400|2028|right|173|||73,69,57,67,24,54,61,65|74|1|0|0
Jari Schuurman|1997-02-22|29|NED|CM|308|400|2027|right|180|||64,54,70,68,63,54,62,68|66|1|0|0
Armin Ćulum|2003-11-05|23|SWE|LW|308|1200|2028|right|175|||69,57,66,70,31,49,47,65|75|1|0|0
Jens Mathijsen|2006-12-22|20|NED|LB|308|2400|2029|left|176|||73,41,60,59,60,45,55,64|76|1|0|0
Amine Et-Taïbi|2003-02-05|23|MAR|RB|308|400|2027|right|186|||58,45,59,57,64,58,61,59|67|0|0|0
Chido Obi|2007-11-29|19|DEN|ST|308|5000|2028|right|188|15||57,68,53,52,17,72,61,60|85|0|0|0
Anass Zarrouk|2007-03-27|19|NED|AM|308|3200|2029|right|182|||65,62,59,65,21,50,43,62|76|1|0|0
Uriël van Aalst|2001-06-04|25|NED|CM|308|250|2028|right|0|||54,54,71,63,62,51,61,60|63|1|0|0
Thijs Muller|2006-09-08|20|NED|CM|308|1600|2026|right|0|||52,53,64,65,59,44,54,61|73|1|0|0
Wouter van der Steen|1990-06-03|36|NED|GK|308|150|2028|right|187|||71,70,66,64,63,70,63,49|68|1|0|0
Per van Loon|2006-05-06|20|NED|CB|308|1200|2026|right|0|||52,29,51,55,64,55,55,58|80|1|0|0
Maxim Dekker|2004-04-21|22|NED|CB|308|650|2028|left|190|||47,27,48,40,59,67,66,52|68|0|0|0
Nathan Tjoe-A-On|2001-12-22|25|IDN|LB|308|450|2026|left|182|||68,51,63,67,65,52,58,75|66|0|0|0
Maxime Delanghe|2001-05-23|25|BEL|GK|308|1500|2027|right|189|314||73,64,73,66,77,59,69,49|70|0|0|0
Thomas Verheydt|1992-01-24|34|NED|LW|308|200|2028|right|192|||67,58,64,73,31,47,53,58|66|1|0|0
Vito van Crooij|1996-01-29|30|NED|AM|308|900|2026|right|179|||64,69,67,73,36,39,45,69|68|0|0|0
Eser Gürbüz|2007-03-06|19|NED|RW|308|600|2028|left|178|303||62,48,53,60,25,29,44,55|74|0|0|0
Tonny Vilhena|1995-01-03|31|NED|CM|308|500|2026|left|175|||68,59,73,70,63,53,66,71|68|0|0|0
Mats Lemmens|2001-05-02|25|BEL|CB|308|250|2028|left|0|||53,30,59,48,67,65,64,53|63|1|0|0
Fabian de Keijzer|2000-05-10|26|NED|GK|309|400|2026|right|193|||69,65,69,56,68,60,65,42|66|0|0|0
Mimeirhel Benita|2003-11-17|23|NED|RB|309|500|2027|right|173|||68,51,57,68,61,40,47,61|64|0|0|0
Mario Borac|2004-02-18|22|CRO|RB|309|650|2027|right|170|||66,47,54,67,61,40,46,59|71|1|0|0
Damon Mirani|1996-05-13|30|NED|CB|309|450|2026|right|183|||63,39,57,54,73,65,67,65|67|0|0|0
Djevencio van der Kust|2001-04-30|25|SUR|LB|309|350|2027|left|178|||65,45,68,68,64,60,60,69|65|0|0|0
David Tomić|1998-02-09|28|GER|CM|309|475|2027|right|174|||63,56,67,73,57,53,61,75|66|1|0|0
Mario Engels|1993-10-22|33|GER|LW|309|300|2026|right|185|||74,61,65,70,40,52,58,64|68|0|0|0
Vincent Poppler|2006-02-20|20|SWE|ST|309|1600|2028|right|189|||51,63,58,59,14,66,60,56|75|1|0|0
Thomas Bruns|1992-01-07|34|NED|AM|309|175|2026|right|177|||60,66,70,69,38,44,54,61|66|0|0|0
Jeff Reine-Adélaïde|1998-01-17|28|FRA|AM|309|500|2026|right|183|||71,65,68,69,36,44,49,59|66|0|0|0
Maurice Wrusch|2005-07-22|21|GER|CM|309|1600|2026|left|175|||52,49,73,66,54,45,57,62|77|1|0|0
Timo Jansink|2003-03-16|23|NED|GK|309|400|2026|right|203|||55,63,68,67,69,63,59,45|68|1|0|0
Rhys Bozinovski|2004-03-07|22|AUS|DM|309|1200|2026|right|173|||55,48,62,62,69,59,63,61|69|1|0|0
Yvandro Borges Sanches|2004-05-24|22|LUX|LW|309|400|2027|right|175|||61,48,61,60,26,35,42,51|67|0|0|0
Mike te Wierik|1992-06-08|34|NED|CB|309|200|2026|right|191|||50,33,62,64,72,67,72,52|68|0|0|0
Manny Rodríguez|1998-05-23|28|DOM|CB|309|400|2026|right|181|||58,34,58,48,74,56,64,57|65|1|0|0
Daniël van Kaam|2000-06-23|26|NED|DM|309|450|2026|left|175|||53,45,64,60,69,59,68,68|65|0|0|0
Jean-Paul N'Djoli|2000-10-09|26|FRA|RW|309|150|2027|left|190|||65,53,65,64,34,48,56,65|62|1|0|0
Sem Scheperman|2002-06-24|24|NED|DM|309|600|2028|left|188|||48,46,63,64,65,64,67,69|72|0|0|0
Leco Zeevalkink|2005-09-14|21|NED|GK|309|400|2026|left|192|||61,54,71,53,60,54,57,43|76|1|0|0
Stijn Bultman|2005-01-29|21|NED|CB|309|350|2028|right|187|||40,23,47,37,62,58,54,54|72|0|0|0
Fodé Fofana|2002-10-26|24|NED|ST|309|600|2026|right|187|||66,64,51,62,21,58,62,52|65|1|0|0
Michael Verrips|1996-12-03|30|NED|GK|310|450|2028|right|196|||74,70,63,66,68,68,60,43|69|0|0|0
Boyd Lucassen|1998-07-01|28|NED|RB|310|350|2026|right|173|||67,45,68,65,66,53,56,61|64|0|0|0
Leo Greiml|2001-07-03|25|AUT|CB|310|900|2026|right|187|||55,37,65,58,68,72,70,59|67|0|0|0
Jayden Candelaria|2004-03-02|22|CUW|LB|310|150|2027|left|184|||57,34,51,56,55,43,48,55|66|0|0|0
Max Balard|2000-11-20|26|AUS|DM|310|900|2026|right|178|||51,54,68,63,69,59,69,67|66|0|0|0
Fredrik Oldrup Jensen|1993-05-18|33|NOR|DM|310|250|2026|right|185|||56,51,65,64,73,51,67,69|67|0|0|0
Moussa Soumano|2005-07-09|21|FRA|ST|310|750|2028|right|185|||57,59,50,53,16,58,57,51|75|0|0|0
Mohamed Nassoh|2003-01-26|23|MAR|AM|310|700|2028|right|188|||68,63,63,62,30,54,51,57|68|0|0|0
Gabriel Misehouy|2005-07-18|21|NED|AM|310|900|2027|right|172|52||58,48,60,60,27,33,49,62|69|0|0|0
Jan Van den Bergh|1994-10-02|32|BEL|CB|310|450|2026|left|190|||55,40,59,56,72,76,78,65|70|0|0|0
Kamal Sowah|2000-01-09|26|GHA|CM|310|750|2026|left|179|||62,49,70,65,62,57,59,77|65|0|0|0
Paul Gladon|1992-03-18|34|NED|ST|310|150|2027|right|188|||65,67,66,61,17,78,76,53|67|0|0|0
Mats Seuntjens|1992-04-17|34|NED|AM|310|275|2029|right|187|||60,63,76,72,43,53,54,56|68|0|0|0
Rio Hillen|2003-03-05|23|NED|CB|310|600|2028|left|187|||52,30,45,52,68,61,63,57|67|0|0|0
Roy Kortsmit|1992-08-26|34|NED|GK|310|125|2026|right|190|||68,65,72,71,54,59,63,46|66|0|0|0
Pepijn Reulen|2008-06-01|18|NED|ST|310|300|2027|right|186|||59,51,47,49,15,59,48,51|72|0|0|0
Charles-Andreas Brym|1998-08-08|28|CAN|ST|310|350|2027|left|185|||65,65,58,59,28,72,64,63|64|0|0|0
Kostas Lamprou|1991-09-18|35|GRE|GK|310|150|2026|right|178|||72,70,67,60,62,72,71,46|68|0|0|0
Rayan van Aarst|2007-04-10|19|MAR|LB|310|75|2029|left|0|||54,30,45,45,42,43,36,57|68|1|0|0
Imran Nazih|2006-01-25|20|MAR|CM|310|75|2027|left|178|||49,40,51,51,45,27,32,51|62|1|0|0
Brahim Ghalidi|2005-01-31|21|MAR|LW|310|175|2027|right|174|||63,50,51,55,19,34,35,49|63|0|0|0
Jannes Van Hecke|2002-01-15|24|BEL|CM|310|75|2026|right|175|||51,41,58,59,45,39,39,49|54|1|0|0
Hidde Jurjus|1994-02-09|32|NED|GK|311|250|2026|right|187|||71,68,66,68,74,75,65,52|70|0|0|0
Precious Ugwu|2006-02-08|20|NED|RB|311|500|2027|right|192|||57,36,53,57,56,49,55,56|74|0|0|0
Mawouna Amevor|1991-12-16|35|TOG|CB|311|200|2026|right|191|||50,39,63,53,68,73,72,53|67|0|0|0
Erik Schouten|1991-08-16|35|NED|CB|311|300|2028|right|182|||51,52,68,64,72,69,67,49|68|0|0|0
Daan Bisschops|2005-03-30|21|NED|LB|311|1600|2027|left|178|||63,43,66,60,64,53,58,58|73|1|0|0
Alex Plat|1998-02-04|28|NED|DM|311|300|2026|right|178|||57,56,67,60,66,55,61,72|65|0|0|0
Nick Doodeman|1996-10-22|30|NED|RW|311|400|2028|right|173|||80,59,53,69,35,51,44,71|66|0|0|0
Daan Huisman|2002-07-26|24|NED|AM|311|800|2027|right|189|||60,63,69,66,31,59,57,61|70|1|0|0
Henk Veerman|1991-02-26|35|NED|ST|311|250|2026|right|201|||63,68,66,68,27,71,76,61|68|0|0|0
Reuven Niemeijer|1995-03-27|31|NED|AM|311|400|2027|right|178|||70,65,69,72,37,45,52,64|68|0|0|0
Kayden Wolff|2001-12-25|25|NED|LW|311|250|2028|right|184|||64,53,61,70,29,39,56,64|63|1|0|0
Déron Payne|2002-09-25|24|TRI|RB|311|350|2027|right|182|||60,45,66,60,61,56,60,66|69|0|0|0
Serigne Deme|1997-12-09|29|ITA|RW|311|400|2026|right|176|||71,62,67,68,33,39,42,61|66|1|0|0
Mike Kleijn|2005-02-09|21|NED|LB|311|300|2027|left|175|305||54,30,48,49,59,43,47,64|68|0|0|0
Roy Steur|2005-02-01|21|NED|GK|311|200|2027|right|192|||56,51,57,47,50,53,51,38|64|0|0|0
Nordin Bukala|2005-09-18|21|NED|CM|311|600|2027|right|184|||50,57,64,49,53,58,56,63|69|0|0|0
Younes Jaber el Meftahi|2007-10-11|19|NED|AM|311|950|2029|right|180|305||56,57,52,67,29,47,48,53|76|1|0|0
Dion Vlak|2001-06-28|25|NED|GK|311|25|2027|right|188|||57,60,64,50,55,54,55,33|59|0|0|0
Jahmani Gambier|2001-04-18|25|NED|LW|311|325|2029|right|181|||75,54,55,61,27,45,52,62|62|1|0|0
Mohammed Belfqih|2001-01-20|25|MAR|CM|311|325|2029|right|0|||58,56,64,62,55,54,62,71|62|1|0|0
Jaïr Haakmat|2001-02-07|25|NED|CB|311|325|2028|right|190|||44,30,60,53,62,66,70,57|62|1|0|0
Frederik Ihler|2003-06-25|23|DEN|ST|311|1400|2029|right|178|||69,61,62,72,28,66,65,59|70|0|0|0
Álvaro Cortés|2005-03-17|21|ESP|CB|312|50|2027|left|190|||41,19,45,37,54,50,54,45|61|1|0|0
Yuto Tsunashima|2000-08-15|26|JPN|CB|312|1500|2027|right|188|||60,37,60,51,72,71,73,62|69|0|0|0
Daam Foulon|1999-03-23|27|BEL|LB|312|2000|2027|left|180|||74,48,67,67,73,57,66,75|70|0|0|0
Bahmed Deuff|2006-03-10|20|MTN|DM|312|1200|2028|right|194|146||45,49,61,55,57,59,70,60|74|0|0|0
Ibrahim Salah|2001-08-30|25|MAR|LW|312|1800|2028|right|185|170||77,69,66,68,36,52,54,67|69|0|0|0
Mauricio Benítez|2004-02-03|22|ARG|DM|312|2500|2028|right|185|||52,54,68,58,65,63,69,72|73|0|0|0
Michael Frey|1994-07-19|32|SUI|ST|312|400|2027|right|188|||68,70,65,70,32,67,58,63|68|0|0|0
Christopher Scott|2002-06-07|24|GER|LW|312|2200|2027|right|178|||72,63,63,75,33,40,58,68|74|0|0|0
Youssef Hamdaoui|2008-03-20|18|MAR|CM|312|1500|2026|right|184|||52,48,55,61,52,48,63,55|74|0|0|0
Xander Dierckx|2009-02-27|17|BEL|CM|312|3000|2026|left|0|||60,55,65,62,54,53,48,62|84|0|0|0
Yannick Thoelen|1990-07-18|36|BEL|GK|312|200|2026|right|188|||68,69,69,67,75,73,69,53|70|0|0|0
Louie Van Gelder|2009-01-30|17|BEL|CM|312|75|2028|right|180|||47,41,47,47,42,38,41,53|65|1|0|0
Semm Renders|2007-12-17|19|BEL|RB|312|1200|2026|right|179|||59,36,50,51,64,58,48,53|76|0|0|0
Mukhammadali Urinboev|2005-04-24|21|UZB|RW|312|400|2028|left|170|||67,52,54,51,15,18,23,52|66|0|0|0
Rein Van Helden|2002-07-24|24|BEL|CB|312|3000|2029|right|187|||67,31,66,51,73,66,71,63|73|0|0|0
Farouck Adekami|2006-08-07|20|CIV|AM|312|1800|2026|right|180|||56,60,55,64,31,44,51,58|73|0|0|0
Koki Ando|2007-09-22|19|JPN|CM|312|300|2028|right|170|||58,43,55,60,45,34,43,58|71|0|0|0
Thibo Somers|1999-03-16|27|BEL|RW|312|3000|2027|right|183|||73,68,72,76,42,55,58,65|72|0|0|0
Eran Tuypens|2005-12-07|21|BEL|LB|312|300|2028|left|183|||60,39,50,56,51,51,53,64|65|0|0|0
Jeff Godelaine|2007-04-26|19|BEL|ST|312|75|2028|left|185|||52,53,36,44,14,46,44,41|66|1|0|0
Snayder Porozo|2005-10-28|21|ECU|ST|312|75|2027|right|185|||54,51,38,42,15,50,41,48|62|1|0|0
Taishi Nozawa|2002-12-25|24|JPN|GK|312|3500|2028|right|193|||65,73,75,68,80,67,66,46|72|0|0|0
Maxime Busi|1999-10-14|27|BEL|RB|312|800|2027|right|182|||74,51,60,68,63,62,69,72|67|0|0|0
Arthur Vermeeren|2005-02-07|21|BEL|DM|312|20000|2028|right|180|106||58,63,76,67,74,67,72,79|81|0|0|0
Niels Devalckeneer|2004-05-17|22|BEL|GK|312|150|2027|right|192|||52,58,55,55,55,53,47,27|65|0|0|0
Oleksandr Zinchenko|1996-12-15|30|UKR|LB|312|8000|2029|left|175|||81,56,76,81,77,66,67,82|78|0|0|0
Johannes Schenk|2003-01-13|23|GER|GK|313|1050|2026|right|191|273||71,62,67,55,71,68,64,45|72|1|0|0
Dominic Thompson|2000-07-26|26|ENG|LB|313|400|2026|left|183|||64,40,64,60,67,60,65,68|64|0|0|0
Viktor Boone|1998-01-25|28|BEL|CB|313|475|2027|right|191|||53,30,57,56,69,68,68,64|66|1|0|0
Christophe Janssens|1998-03-09|28|BEL|LB|313|475|2027|left|181|||70,43,56,70,64,69,65,73|66|1|0|0
Chris Lokesa|2004-11-07|22|BEL|LW|313|375|2027|right|175|||65,54,58,56,31,34,46,55|69|0|0|0
Ilyes Najim|2002-09-10|24|FRA|RW|313|1200|2027|right|173|||78,57,66,68,31,39,50,68|69|1|0|0
Ferre Slegers|2004-12-01|22|BEL|AM|313|2000|2026|left|182|||65,64,64,66,36,50,59,70|71|1|0|0
Elohim Kaboré|2006-12-20|20|BFA|ST|313|700|2029|right|180|||64,53,48,62,18,49,51,52|71|0|0|0
Guillaume De Schryver|1996-11-04|30|BEL|CM|313|275|2028|right|182|||54,49,70,61,57,54,68,74|64|1|0|0
Junior Diouf|2003-03-11|23|SEN|ST|313|3200|2027|right|185|||73,69,70,66,28,61,75,66|72|1|0|0
Léandre Kuavita|2004-05-31|22|BEL|CM|313|700|2026|left|180|||49,53,69,54,59,55,62,60|72|0|0|0
Maxim Deman|2004-01-04|22|BEL|GK|313|800|2027|right|191|||63,66,67,58,63,64,68,37|71|1|0|0
Jearl Margaritha|2000-04-10|26|CUW|LW|313|725|2027|right|181|||72,65,63,69,36,47,58,60|67|1|0|0
Sieben Dewaele|1999-02-02|27|BEL|DM|313|325|2029|right|188|||50,46,67,59,67,67,67,63|64|1|0|0
Laurent Jans|1992-08-05|34|LUX|RB|313|250|2026|right|178|||68,47,68,74,68,70,62,63|68|0|0|0
Christian Brüls|1988-09-30|38|BEL|AM|313|150|2026|right|179|||64,67,68,66,40,49,58,69|66|1|0|0
Arno Verschueren|1997-04-08|29|BEL|AM|313|700|2027|right|186|||56,72,71,63,30,59,65,66|67|0|0|0
Cheick Oumar Konaté|2004-04-02|22|MLI|RB|313|1200|2026|right|173|||65,45,63,70,61,41,49,64|74|0|0|0
Noah Mawete|2005-10-17|21|COD|CB|313|4800|2027|right|174|||56,36,54,62,75,62,63,62|76|1|0|0
Bruno Godeau|1992-05-10|34|BEL|CB|313|350|2027|left|190|||55,34,67,54,71,68,69,63|68|0|0|0
Victor Olatunji|1999-09-05|27|NGA|ST|313|2000|2027|right|191|||67,67,66,71,30,77,73,79|69|0|0|0
Kurt Abrahams|1996-12-30|29|RSA|RW|313|400|2026|right|165|||72,62,63,70,33,37,38,60|66|1|0|0
Cheick Condé|2000-07-26|26|GUI|DM|313|700|2026|right|185|||62,59,64,69,68,68,66,75|67|0|0|0
Stephane Keller|2001-08-20|25|CMR|CB|313|400|2028|right|190|166||51,40,61,51,66,66,68,60|64|0|0|0
Josua Lusamba|2001-03-27|25|COD|GK|313|250|2026|right|193|||70,63,62,60,66,69,64,42|65|1|0|0
Lennart Mertens|1992-08-14|34|BEL|ST|313|150|2027|right|188|||64,65,50,66,21,66,66,61|64|1|0|0
Gaëtan Coucke|1998-11-03|28|BEL|GK|314|2500|2026|right|187|||72,78,75,64,69,77,67,59|73|0|0|0
Ibrahim Diakité|2003-10-31|23|GUI|RB|314|1000|2027|right|178|||67,44,65,61,67,59,54,65|74|0|0|0
Yago Lincoln|2001-05-05|25|BRA|CB|314|325|2027|right|0|||61,30,59,49,66,67,65,69|64|1|0|0
Emmanuel Kakou|2005-06-30|21|CIV|CB|314|2000|2026|right|179|||62,28,47,49,73,52,60,55|75|0|0|0
Abdoul Kader Ouattara|2005-05-26|21|BFA|ST|314|400|2027|right|171|||63,57,43,55,17,58,53,49|68|0|0|0
Erick Nunes|2004-02-29|22|BRA|RW|314|600|2028|right|180|||59,60,59,58,28,42,40,55|66|0|0|0
Steve Ngoura|2005-02-22|21|FRA|ST|314|5000|2027|right|185|||69,71,54,61,25,61,69,60|76|0|0|0
Lazare Amani|1998-03-07|28|CIV|CM|314|1000|2027|right|172|||71,58,67,63,68,50,61,73|66|0|0|0
Charles Herrmann|2006-01-21|20|GER|RW|314|800|2028|left|180|||61,48,55,61,32,32,48,61|74|0|0|0
Valy Konaté|2006-11-14|20|CIV|LB|314|1300|2026|left|182|138||57,44,50,55,60,52,63,60|72|0|0|0
Dante Vanzeir|1998-04-16|28|BEL|ST|314|1800|2026|right|175|317||75,72,63,75,28,56,63,60|70|0|0|0
Gary Magnée|1999-10-12|27|BEL|RB|314|2200|2027|right|173|||71,53,65,74,72,56,60,72|70|0|0|0
Joel Ndala|2006-05-31|20|ENG|LW|314|2400|2027|right|178|||70,52,56,68,33,37,47,61|76|1|0|0
Luke Le Roux|2000-03-10|26|RSA|CM|314|800|2027|right|184|||61,59,73,67,63,63,70,75|68|0|0|0
Abdoulie Manneh|2004-09-29|22|GAM|LW|314|2500|2027|right|179|||72,55,63,70,22,42,61,66|76|0|0|0
Yann Lienard|2003-03-16|23|FRA|GK|314|100|2026|right|194|138||54,61,56,56,56,51,52,40|63|0|0|0
Lucas Michal|2005-06-22|21|FRA|LW|314|3500|2028|right|172|138||68,59,61,70,33,29,39,65|74|0|0|0
Geoffrey Kondo|2002-05-02|24|FRA|CB|314|3000|2028|left|180|||66,41,66,61,71,67,69,71|74|0|0|0
Hannes Van der Bruggen|1993-04-01|33|BEL|DM|314|400|2026|right|180|||62,51,72,73,70,62,74,67|69|0|0|0
Tunde Akinsola|2003-03-10|23|NGA|LW|314|800|2026|right|175|||69,56,57,67,31,36,43,59|66|0|0|0
Royer Caicedo|2006-05-05|20|COL|CB|314|1500|2028|left|195|||46,26,54,40,63,59,62,49|74|0|0|0
Lukas Mondele|2004-03-29|22|BEL|DM|314|3200|2028|left|175|||54,53,64,63,72,60,70,69|74|1|0|0
Tayo Adaramola|2003-11-14|23|IRL|LB|314|950|2029|left|177|||67,43,63,65,63,60,59,65|73|1|0|0
Viggo Martens|2006-10-21|20|BEL|AM|314|2000|2029|right|180|||62,62,63,63,29,46,45,47|78|1|0|0
Sebbe Gheerardyns|2005-01-11|21|BEL|CB|314|2000|2026|left|188|||53,33,57,53,63,64,73,55|72|1|0|0
Tiemen De Bel|2001-05-26|25|BEL|GK|314|250|2027|right|0|||62,71,66,66,58,66,59,47|65|1|0|0
Martin Delavallée|2004-03-18|22|BEL|GK|315|1500|2026|right|185|||67,68,71,53,60,61,66,41|78|0|0|0
Triston Rowe|2006-10-02|20|ENG|RB|315|500|2029|right|183|1||60,38,54,55,57,53,50,58|71|0|0|0
Kevin Van Den Kerkhof|1996-03-14|30|ALG|RB|315|1800|2027|right|190|||70,52,70,75,75,69,76,79|73|0|0|0
Aiham Ousou|2000-01-09|26|SYR|CB|315|3000|2027|right|186|||64,38,65,59,75,70,74,64|71|0|0|0
Amine Boukamir|2006-10-23|20|MAR|DM|315|500|2026|right|172|||46,41,57,58,55,49,55,59|72|0|0|0
Jakob Romsaas|2004-05-16|22|NOR|AM|315|1200|2026|right|187|||58,52,64,65,33,46,51,63|69|0|0|0
Adama Bojang|2004-05-28|22|GAM|ST|315|800|2027|right|183|||67,59,56,53,17,57,69,61|71|0|0|0
Gaku Nawata|2006-07-29|20|JPN|ST|315|150|2029|right|171|||58,55,48,50,14,50,45,52|67|0|0|0
Patrick Pflücke|1996-11-30|30|GER|RW|315|1800|2026|left|170|||80,64,71,77,39,41,64,71|73|0|0|0
Arthur Cremer|2001-03-03|25|BEL|GK|315|200|2027|right|190|||65,67,58,60,60,57,60,48|63|1|0|0
Antoine Bernier|1997-09-10|29|BEL|RW|315|1500|2027|right|171|||81,73,63,64,33,39,59,72|69|0|0|0
Yassine Khalifi|2005-08-09|21|MAR|CM|315|1300|2026|right|175|||56,52,60,65,53,45,56,70|72|0|0|0
Isaac Cissé|2003-02-07|23|CIV|CM|315|650|2027|right|0|||60,59,66,65,54,47,61,61|71|1|0|0
Freddy Mbemba|2002-12-20|24|COD|LW|315|475|2029|right|175|||73,48,59,63,27,42,47,53|65|1|0|0
Aurélien Scheidler|1998-06-04|28|FRA|ST|315|2000|2027|right|192|||72,73,58,63,36,77,73,66|71|0|0|0
Boubakar Dembaga|2007-08-28|19|FRA|AM|315|1600|2026|right|175|||63,56,51,67,34,33,44,62|79|1|0|0
Mardochee Nzita|2000-02-24|26|BEL|LB|315|1500|2027|left|178|||74,57,71,65,70,59,65,74|70|0|0|0
Antoine Colassin|2001-02-26|25|BEL|ST|315|600|2027|right|188|||70,65,58,65,28,69,67,65|66|0|0|0
Mohamed Koné|2002-03-07|24|CIV|GK|315|2000|2026|right|190|||70,68,72,62,68,68,62,49|72|0|0|0
Noah Solheid|2001-07-22|25|BEL|LB|315|325|2026|left|169|||72,43,60,63,66,46,56,61|64|1|0|0
Massamba Sow|2004-06-13|22|FRA|CB|315|400|2026|right|180|||47,30,53,43,61,57,55,49|67|0|0|0
Mory Kera|2008-06-26|18|BEL|DM|315|150|2026|left|190|||40,38,50,51,53,61,54,51|69|0|0|0
Naël Piron|2007-10-26|19|BEL|CB|315|1600|2026|left|0|||50,21,50,54,62,61,57,53|79|1|0|0
Rafaël Teugels|2001-12-24|25|BEL|CB|315|450|2028|left|0|||51,31,55,52,64,66,60,59|61|1|0|0
Cheick Keita|2003-04-02|23|MLI|CB|315|3500|2026|right|185|||66,33,60,53,70,72,71,64|70|0|0|0
Tobe Leysen|2002-03-09|24|BEL|GK|316|5000|2026|left|189|||69,78,77,63,66,74,75,47|74|0|0|0
Benjamin Tahirović|2003-03-03|23|BIH|CM|316|4500|2027|right|190|||56,68,75,75,61,61,68,69|77|0|0|0
Christiaan Ravych|2002-07-30|24|BEL|CB|316|2500|2026|right|187|||57,40,55,55,75,63,75,66|71|0|0|0
Matte Smets|2004-01-04|22|BEL|CB|316|10000|2029|right|184|||59,33,61,60,77,73,73,66|81|0|0|0
Bryan Heynen|1997-02-06|29|BEL|CM|316|8000|2028|right|183|||70,67,80,75,68,68,78,86|76|0|0|0
Junya Itō|1993-03-09|33|JPN|RW|316|3000|2027|right|176|||82,71,76,80,41,51,58,79|77|0|0|0
Jeppe Erenbjerg|2000-04-29|26|DEN|AM|316|4000|2028|left|184|||66,72,75,73,33,60,61,70|72|0|0|0
Rafiu Durosinmi|2003-01-01|23|NGA|ST|316|7000|2029|right|192|||67,68,65,74,29,82,74,63|74|0|0|0
Joris Kayembe|1994-08-08|32|COD|LB|316|2000|2026|left|180|||71,62,79,80,72,70,78,80|75|0|0|0
Yaimar Medina|2004-11-05|22|ECU|LB|316|4000|2028|left|177|||70,50,68,70,68,60,64,71|78|0|0|0
Kevin Amaro|2004-03-03|22|URU|RB|316|2500|2028|right|177|||68,47,59,70,68,52,58,65|73|0|0|0
Ibrahima Sory Bangoura|2004-01-05|22|GUI|DM|316|6000|2027|right|190|||55,57,67,63,71,80,80,72|81|0|0|0
Aaron Bibout|2004-09-03|22|CMR|RW|316|75|2028|left|194|||47,46,47,55,21,29,41,47|59|1|0|0
Nikolas Sattlberger|2004-01-18|22|AUT|DM|316|2200|2028|right|189|||52,53,60,67,66,69,69,73|70|0|0|0
Milan Roganović|2005-10-28|21|MNE|RB|316|4000|2029|right|182|||64,54,61,63,70,54,61,66|76|0|0|0
Tobias Lawal|2000-06-07|26|AUT|GK|316|2000|2028|right|195|||73,76,72,70,75,67,60,47|73|0|0|0
Ken Nkuba|2002-01-21|24|BEL|RB|316|1500|2027|right|180|||70,52,61,67,65,58,64,75|66|0|0|0
Lucca Brughmans|2008-06-27|18|BEL|GK|316|4000|2027|right|197|||72,61,62,63,65,62,63,37|79|0|0|0
Ayumu Yokoyama|2003-03-04|23|JPN|LW|316|1500|2028|right|170|||73,66,57,67,35,41,47,58|73|0|0|0
Noah Adedeji-Sternberg|2005-06-19|21|BEL|LW|316|4000|2027|right|182|||72,64,65,63,27,48,53,73|75|0|0|0
Jerry Afriyie|2006-12-10|20|GHA|ST|316|1200|2027|right|180|||59,61,49,50,17,59,54,63|72|0|0|0
Adrián Palacios|2004-06-07|22|VEN|CB|316|800|2027|left|187|||52,37,50,49,65,60,64,59|76|0|0|0
Daan Heymans|1999-06-15|27|BEL|AM|316|6000|2028|right|186|||72,74,82,71,45,54,61,72|74|0|0|0
Josue Kongolo|2006-04-13|20|BEL|CB|316|3500|2027|right|184|||56,28,53,60,69,59,55,53|78|0|0|0
August De Wannemacker|2008-12-25|18|BEL|CM|316|2000|2027|right|181|||51,51,62,60,50,49,46,61|77|0|0|0
Christian Akpan|2005-01-29|21|NGA|LB|316|350|2029|right|176|||60,33,55,54,53,49,48,50|66|0|0|0
Maksim Paskotši|2003-01-19|23|EST|CB|317|3500|2028|right|188|||59,37,60,59,71,75,78,71|75|0|0|0
El Bachir Ngom|2000-05-12|26|SEN|CB|317|800|2028|right|183|||60,30,50,55,73,68,66,62|67|0|0|0
Michel-Ange Balikwisha|2001-05-10|25|COD|LW|317|3000|2029|right|178|177||76,65,74,71,29,45,60,71|71|0|0|0
László Bénes|1997-09-09|29|SVK|CM|317|2500|2029|left|181|||77,65,75,77,62,61,75,77|73|0|0|0
Aimé Omgba|2002-10-22|24|NED|AM|317|1000|2028|right|190|||65,64,73,65,33,46,52,66|69|0|0|0
Momodou Sonko|2005-01-31|21|SWE|LW|317|1700|2027|right|173|||65,60,57,59,31,35,42,65|75|0|0|0
Kyrell Wilson|2004-12-01|22|ENG|RW|317|250|2027|right|180|||63,51,51,56,19,33,45,58|66|0|0|0
Christian Burgess|1991-10-07|35|ENG|CB|317|1800|2027|right|196|||44,48,71,64,77,80,80,58|74|0|0|0
Mathias Delorge|2004-07-31|22|BEL|CM|317|7000|2027|left|189|||64,65,75,76,60,66,72,70|77|0|0|0
Matisse Samoise|2001-11-21|25|BEL|RW|317|2500|2027|right|180|||76,66,72,71,38,62,62,70|71|0|0|0
Tiago Araújo|2001-03-27|25|POR|LB|317|2500|2027|left|183|||76,45,62,76,72,61,73,75|71|0|0|0
Max Dean|2004-02-21|22|ENG|ST|317|2500|2027|right|178|||68,66,58,68,19,56,69,51|80|0|0|0
Leonardo Lopes|1998-11-30|28|POR|CM|317|2500|2027|right|176|||70,56,76,71,60,54,68,76|70|0|0|0
Tom Vandenberghe|1992-08-17|34|BEL|GK|317|250|2026|right|190|||68,66,73,71,72,68,66,50|70|0|0|0
Tibe De Vlieger|2005-11-05|21|BEL|CM|317|3000|2029|right|182|||61,60,67,64,62,52,63,67|74|0|0|0
Mohammed El Âdfaoui|2008-02-28|18|BEL|DM|317|2000|2027|left|182|||42,44,54,55,65,55,64,56|80|0|0|0
Kjell Peersman|2004-05-21|22|BEL|GK|317|400|2027|right|194|||55,59,60,50,63,60,50,34|64|0|0|0
Davy Roef|1994-02-06|32|BEL|GK|317|2500|2028|right|187|||76,82,75,76,70,75,70,55|76|0|0|0
Gilles De Meyer|2006-09-17|20|BEL|RB|317|500|2027|right|179|||55,43,52,52,59,41,47,58|73|0|0|0
Abdelkahar Kadri|2000-06-24|26|ALG|AM|317|2500|2028|right|178|||67,69,76,71,41,52,57,66|71|0|0|0
Abdoul Ayinde|2005-07-17|21|BFA|LB|317|600|2026|left|183|||49,38,50,52,61,54,60,62|66|0|0|0
Siebe Van der Heyden|1998-05-30|28|BEL|CB|317|3000|2027|left|185|||61,39,66,58,77,70,73,70|72|0|0|0
Hyllarion Goore|2005-08-24|21|CIV|ST|317|4000|2028|right|183|||62,68,55,60,29,57,69,59|76|0|0|0
Josué Vergara|2007-07-25|19|PAN|ST|317|75|2026|left|196|||56,48,42,49,14,44,39,42|68|1|0|0
Matties Volckaert|2002-10-12|24|BEL|CB|317|2000|2028|right|186|||61,36,64,59,69,67,71,64|70|0|0|0
Ibrahima Cissé|2007-09-24|19|SEN|ST|317|900|2027|right|197|||53,55,44,52,15,66,68,48|73|0|0|0
Patrik Gunnarsson|2000-11-15|26|ISL|GK|318|1000|2027|right|190|||71,69,74,58,67,70,57,49|70|0|0|0
Matthew Anderson|2007-06-11|19|SCO|LB|318|950|2027|left|182|||59,37,58,50,57,45,46,63|75|1|0|0
Harrison Murray-Campbell|2006-08-04|20|ENG|CB|318|500|2026|right|189|5||42,26,39,41,60,54,57,56|70|0|0|0
James Ndjeungoue|2003-04-04|23|CMR|CB|318|700|2027|left|186|||53,31,47,48,66,64,65,58|65|0|0|0
Liam De Smet|2004-04-12|22|BEL|CM|318|1200|2026|right|175|||63,49,68,68,59,48,53,62|74|1|0|0
Suf Podgoreanu|2005-11-16|21|ISR|RW|318|2400|2026|left|193|||64,68,58,67,32,52,54,64|76|1|0|0
Nayel Mehssatou|2002-08-08|24|CHI|RB|318|475|2029|right|172|||72,47,57,66,58,43,53,61|61|1|0|0
Goduine Koyalipou|2000-02-15|26|CAF|ST|318|2500|2027|right|184|||74,71,63,67,22,65,69,64|69|0|0|0
Shandre Campbell|2005-07-15|21|RSA|LW|318|1000|2026|left|178|||64,58,58,58,18,35,45,61|75|0|0|0
Ebbe De Vlaeminck|2004-08-06|22|BEL|GK|318|400|2027|left|0|||65,57,62,56,63,59,54,41|73|1|0|0
Lenn De Smet|2004-04-12|22|BEL|RW|318|1600|2027|right|174|||69,61,65,66,21,36,41,63|74|1|0|0
Mohamed Fofana|2007-05-11|19|CIV|LB|318|950|2029|left|175|||63,36,45,56,59,43,41,62|73|1|0|0
Rok Štorman|2004-09-04|22|SVN|AM|318|1000|2027|right|185|||68,59,59,67,34,49,56,63|72|0|0|0
Jellert Van Landschoot|1997-08-27|29|BEL|LW|318|275|2028|right|176|||71,58,62,67,30,40,45,63|64|1|0|0
Brecht Dejaegere|1991-05-29|35|BEL|CM|318|1200|2026|right|173|||57,64,83,74,63,58,67,77|73|0|0|0
Gilles Dewaele|1996-02-13|30|BEL|RB|318|250|2026|right|182|||59,53,69,60,68,53,63,70|65|0|0|0
Axel Drouhin|2003-09-17|23|FRA|CB|318|650|2028|right|191|||54,32,49,51,65,69,64,60|67|1|0|0
Gilles Ruyssen|1994-06-18|32|BEL|CB|318|600|2026|right|186|||59,34,61,54,70,72,74,70|68|0|0|0
Jamie Roche|2001-04-05|25|SWE|DM|318|3500|2026|left|191|||63,59,77,66,68,76,86,78|73|0|0|0
Basile Vroninks|2006-11-20|20|BEL|RB|318|1600|2026|right|187|||59,50,57,57,60,67,60,65|75|1|0|0
Marko Ilić|1998-02-03|28|SRB|GK|318|1200|2028|right|191|||72,71,73,67,71,71,63,50|71|0|0|0
Boris Lambert|2000-04-10|26|BEL|DM|318|700|2028|right|187|||50,56,68,65,66,69,74,68|66|0|0|0
Rudy Kohon|2001-02-20|25|FRA|CB|318|450|2028|right|0|||56,37,59,54,60,66,65,52|61|1|0|0
Thierry Ambrose|1997-03-28|29|GLP|ST|318|1000|2026|right|178|||74,71,62,72,23,60,56,67|69|0|0|0
Anthony Philips|2001-05-23|25|BEL|ST|318|450|2028|right|185|||60,65,52,59,14,60,60,58|61|1|0|0
Sixtus Ogbuehi|2003-03-15|23|NGA|ST|318|200|2027|right|192|||62,56,50,51,18,63,65,56|64|0|0|0
Nolan Gillot|2002-10-31|24|FRA|LB|319|500|2027|left|183|||68,40,61,59,59,62,63,63|65|0|0|0
Wagane Faye|1993-11-20|33|SEN|CB|319|400|2026|right|180|||64,39,65,61,74,58,69,67|68|0|0|0
Thierry Lutonda|2000-10-27|26|BEL|LB|319|600|2026|left|167|||76,54,63,57,68,54,57,61|65|0|0|0
Mátyás Kovács|2004-10-17|22|HUN|DM|319|2000|2026|left|190|||52,59,65,60,64,75,75,66|80|1|0|0
Elias Filet|2002-03-06|24|FRA|ST|319|950|2026|left|186|||72,66,52,68,25,63,65,56|71|1|0|0
Mame Wade|2001-05-03|25|SEN|CM|319|475|2028|right|186|||65,63,68,63,64,61,67,72|66|1|0|0
Mustapha Isah|2004-07-23|22|NGA|ST|319|700|2028|right|175|||63,61,62,60,21,59,62,58|71|0|0|0
Mouhamed Belkheir|1999-01-02|27|ALG|ST|319|500|2027|left|185|||66,66,59,67,28,67,67,60|66|0|0|0
Tiago Pereira Cardoso|2006-04-07|20|LUX|GK|319|1500|2026|right|190|109||65,60,63,46,63,56,61,43|70|0|0|0
Shaquil Delos|1999-06-16|27|FRA|RB|319|1200|2027|right|179|||74,51,70,69,68,57,62,73|69|1|0|0
Timéo Kerckhofs|2005-10-12|21|BEL|CM|319|4000|2028|right|177|||63,61,73,64,60,48,60,72|81|1|0|0
Noah Makembo-Ntemo|2007-03-14|19|BEL|AM|319|100|2026|right|178|||51,53,49,55,21,26,42,50|70|0|0|0
Marcos Peano|1998-10-15|28|ARG|GK|319|2000|2027|right|185|||70,70,79,64,67,68,70,53|71|0|0|0
Siad Gourville|2007-06-06|19|FRA|RB|319|3200|2026|right|182|||69,40,56,63,62,61,61,59|81|1|0|0
Joël Ito|1998-03-27|28|BEL|AM|319|900|2027|right|166|||64,67,71,72,34,43,51,67|68|0|0|0
Djibril Lamego|2003-08-03|23|FRA|CB|319|2400|2027|right|183|||59,41,60,53,76,58,69,65|76|1|0|0
Bryan Soumaré|1999-02-11|27|FRA|AM|319|200|2026|left|180|||62,63,60,69,31,44,55,59|63|0|0|0
Marius Courcoul|2007-01-01|19|FRA|DM|319|2500|2026|right|182|128||49,49,60,54,66,63,57,61|74|0|0|0
Zsombor Gruber|2004-09-07|22|HUN|ST|319|1500|2027|left|180|||59,73,54,57,24,52,57,63|67|0|0|0
Patrick Nkoa|2001-09-20|25|GER|CB|319|475|2026|right|0|||66,38,51,54,68,66,73,60|66|1|0|0
Mehdi Boukamir|2004-01-26|22|MAR|CB|319|500|2026|right|188|315||50,25,55,51,59,63,61,57|65|0|0|0
Ismaila Coulibaly|2000-12-25|26|MLI|CM|319|700|2027|right|183|||64,57,74,65,61,48,57,74|67|0|0|0
Lucas Monteiro|2005-08-04|21|POR|GK|319|100|2026|right|193|||56,54,57,54,53,61,49,35|70|0|0|0
Anas Tajaouart|2005-09-07|21|MAR|CM|319|400|2028|right|166|169||55,46,62,53,44,28,42,63|67|0|0|0
Léandro Rousseau|2001-11-06|25|BEL|LW|319|400|2027|right|176|||72,64,56,67,35,47,49,66|65|1|0|0
Yllan Okou|2002-12-23|24|FRA|CB|319|2000|2027|left|189|||55,37,53,52,72,71,68,70|72|0|0|0
Nikola Ivezić|2007-03-27|19|MNE|GK|320|475|2027|right|194|||57,58,66,57,61,58,54,42|76|1|0|0
Jason van Duiven|2005-02-24|21|NED|ST|320|4000|2028|right|175|||71,65,63,66,23,64,62,57|79|1|0|0
Timothy Eyoma|2000-01-29|26|ENG|RB|320|550|2029|right|183|||65,42,69,67,66,68,66,70|66|1|0|0
Shawn Adewoye|2000-06-29|26|BEL|CB|320|900|2026|right|181|||60,33,59,51,72,62,67,60|66|0|0|0
Dries Wouters|1997-01-28|29|BEL|DM|320|650|2026|left|191|||51,52,65,57,68,76,81,76|68|1|0|0
Joey Pelupessy|1993-05-15|33|IDN|DM|320|250|2027|right|180|||56,58,69,73,68,63,71,72|68|0|0|0
Juho Talvitie|2005-03-25|21|FIN|RW|320|700|2027|left|186|||63,53,57,57,26,32,44,53|71|0|0|0
Nicolas Rommens|1994-12-17|32|BEL|CM|320|275|2029|right|183|||61,57,70,76,57,54,62,68|66|1|0|0
Don-Angelo Konadu|2006-05-03|20|NED|ST|320|800|2027|right|173|162||65,57,47,56,16,52,56,56|72|0|0|0
Tom Reyners|2000-04-20|26|BEL|RW|320|900|2027|right|170|||75,64,63,68,35,52,52,68|67|0|0|0
Stredair Appuah|2004-06-27|22|FRA|LW|320|3200|2028|left|185|87||75,66,65,65,30,48,56,72|77|1|0|0
Elijah Odede|2007-01-12|19|NGA|LW|320|4000|2027|left|175|145||74,56,61,67,30,35,47,67|79|1|0|0
Jhon Banguera|2004-04-03|22|COL|CB|320|4800|2028|right|192|||61,38,61,57,71,74,73,68|79|1|0|0
Jesper Tolinsson|2003-02-28|23|SWE|CB|320|2000|2029|right|190|||57,33,55,53,72,65,70,71|73|1|0|0
Lucas Schoofs|1997-01-03|29|BEL|CM|320|400|2029|right|186|||62,57,69,67,62,63,73,70|66|1|0|0
Emile Vandecraen|2001-04-20|25|BEL|LB|320|650|2028|left|168|||76,46,66,75,62,48,45,71|67|1|0|0
Đorđe Gordić|2004-11-05|22|SRB|CM|320|2000|2029|right|188|||63,59,69,67,58,59,62,65|74|1|0|0
Matthias Pieklak|2001-07-04|25|BEL|GK|320|250|2026|right|198|||64,66,66,56,72,67,56,47|65|1|0|0
Josias Lama|2001-06-23|25|BEL|CB|320|650|2029|right|187|||57,26,53,49,73,69,66,57|67|1|0|0
Ralf Seuntjens|1989-04-17|37|NED|ST|320|200|2028|right|194|||65,65,71,60,27,80,72,66|67|1|0|0
Rik Vercauteren|2001-02-09|25|BEL|GK|320|250|2028|right|193|||65,62,70,51,68,59,58,37|65|1|0|0
Niek Corthouts|2007-09-20|19|BEL|ST|320|3200|2026|right|196|||57,63,50,62,33,70,65,60|80|1|0|0
Tristan Gooijer|2004-09-02|22|NED|RB|320|1500|2028|right|185|||61,48,66,57,65,60,65,64|70|0|0|0
Lars Beirinckx|2001-08-02|25|BEL|RW|320|325|2026|right|171|||75,56,59,66,29,42,44,63|64|1|0|0
Alexander Reumers|2001-11-22|25|BEL|LW|320|400|2026|left|173|||72,61,69,64,34,43,45,57|65|1|0|0
Sam de Grand|2004-10-05|22|NED|LB|320|4800|2029|left|178|||68,47,66,71,69,66,71,77|78|1|0|0
Ortwin De Wolf|1997-04-23|29|BEL|GK|321|500|2026|left|190|||71,61,70,70,62,71,65,51|68|0|0|0
Luc Marijnissen|2003-01-09|23|NED|CB|321|1500|2027|right|190|||57,39,64,44,64,70,75,58|73|0|0|0
José Marsà|2002-03-04|24|ESP|CB|321|3500|2026|left|183|||60,39,69,54,73,70,77,66|77|0|0|0
Gora Diouf|2003-09-20|23|SEN|CB|321|1500|2027|left|185|||59,41,55,54,71,60,68,62|72|0|0|0
Leo Hjelde|2003-08-26|23|NOR|CB|321|1500|2027|left|188|||52,33,58,49,67,70,70,59|72|0|0|0
Fredrik Hammar|2001-02-26|25|SWE|DM|321|3000|2027|right|178|||64,55,66,71,69,69,85,79|71|0|0|0
Thérence Koudou|2004-12-13|22|FRA|RB|321|4000|2028|right|178|||63,53,66,65,69,56,60,78|79|0|0|0
Dikeni Salifou|2003-06-08|23|GER|CM|321|1000|2027|right|191|||51,56,62,63,64,47,57,73|66|0|0|0
Myron van Brederode|2003-07-06|23|NED|LW|321|4500|2028|right|174|||75,69,64,69,36,50,58,72|75|0|0|0
Maksim Kireev|2004-07-09|22|BLR|AM|321|700|2028|right|182|||65,54,60,67,22,47,51,60|75|0|0|0
Bilal Bafdili|2004-08-03|22|BEL|AM|321|1000|2026|right|180|||63,60,62,66,31,36,48,52|71|0|0|0
Nacho Miras|1997-07-19|29|ESP|GK|321|3500|2028|right|187|||78,79,70,69,69,73,70,46|74|0|0|0
Benito Raman|1994-11-07|32|BEL|ST|321|800|2026|right|172|||71,72,60,74,26,66,63,56|70|0|0|0
Tijn Van Ingelgom|2007-03-05|19|BEL|GK|321|100|2026|right|194|||55,54,50,43,55,46,46,37|66|0|0|0
Ian Struyf|2007-08-22|19|BEL|CB|321|400|2027|left|191|||53,29,43,38,57,57,49,52|70|0|0|0
Kobe Corbanie|2005-05-10|21|BEL|RB|321|700|2028|right|179|||67,37,51,59,61,47,47,57|68|0|0|0
Halil Özdemir|2005-08-18|21|TUR|ST|321|400|2026|right|177|||67,59,49,56,14,38,47,56|64|0|0|0
Simion Michez|2002-02-09|24|CMR|RW|321|600|2027|right|178|||67,58,59,67,27,42,51,62|66|0|0|0
Dennis Praet|1994-05-14|32|BEL|CM|321|1500|2027|right|181|||70,65,76,74,72,62,65,80|73|0|0|0
Keano Vanrafelghem|2003-08-02|23|BEL|ST|321|1500|2028|right|170|||68,68,59,62,21,61,60,59|76|0|0|0
Bouke Boersma|2005-06-23|21|NED|ST|321|2500|2028|right|180|||67,60,70,64,21,71,62,66|77|0|0|0
Bill Antonio|2002-09-03|24|ZIM|RW|321|1200|2026|right|177|||74,59,62,67,33,51,57,63|73|0|0|0
Tommy St. Jago|2000-01-03|26|CUW|CB|321|2000|2027|right|189|||62,37,63,58,74,70,73,64|70|0|0|0
Massimo Decoene|2004-02-11|22|BEL|DM|321|400|2026|right|184|||47,45,53,57,64,45,58,57|68|0|0|0
Ryan Teague|2002-01-24|24|AUS|DM|321|600|2027|left|182|||50,50,69,56,60,62,70,70|68|0|0|0
Mike Eerdhuijzen|2000-07-13|26|NED|CB|321|1300|2028|left|194|||59,30,56,55,71,78,73,69|69|0|0|0
Dani van den Heuvel|2003-05-28|23|NED|GK|322|800|2028|right|189|||63,64,64,58,64,65,58,40|69|0|0|0
Noë Dussenne|1992-04-07|34|BEL|CB|322|300|2027|right|191|||61,32,68,53,70,66,77,65|69|0|0|0
Birger Verstraete|1994-04-16|32|BEL|DM|322|900|2026|right|174|||59,61,72,66,71,64,80,78|71|0|0|0
Jamie Lawrence|2002-11-10|24|GER|CB|322|700|2028|right|201|||47,35,60,47,64,73,68,62|68|0|0|0
Wouter George|2002-03-03|24|BEL|CM|322|700|2027|right|173|||62,52,70,68,64,43,56,59|65|0|0|0
Siebe Schrijvers|1996-07-18|30|BEL|CM|322|1500|2026|right|181|||77,65,71,74,68,55,73,77|71|0|0|0
Abdoul Karim Traoré|2007-01-12|19|GUI|ST|322|1000|2027|right|178|||63,55,51,57,17,49,53,53|78|0|0|0
Thibaud Verlinden|1999-07-09|27|BEL|LW|322|1200|2027|right|173|||66,68,63,77,40,34,44,72|69|0|0|0
Henok Teklab|1998-11-16|28|GER|LW|322|800|2026|right|174|||76,66,67,65,30,44,56,64|68|0|0|0
Kiany Vroman|2004-01-21|22|BEL|GK|322|75|2026|right|189|||55,51,49,52,58,53,50,31|61|1|0|0
Viktor Damjanić|2005-11-03|21|CRO|CB|322|300|2027|left|195|||46,24,53,32,54,55,69,47|71|0|0|0
Kyan Vaesen|2001-04-13|25|BEL|ST|322|700|2028|right|190|||67,66,57,62,27,76,73,70|67|0|0|0
Robin Mirisola|2006-12-08|20|BEL|ST|322|4000|2029|right|184|316||66,62,60,63,24,62,67,61|75|0|0|0
Shin Yamada|2000-05-30|26|JPN|ST|322|800|2028|right|175|177||61,73,57,64,25,59,69,59|66|0|0|0
William Balikwisha|1999-05-12|27|COD|AM|322|300|2027|right|174|||62,61,64,70,27,44,62,55|64|0|0|0
Łukasz Łakomy|2001-01-18|25|POL|DM|322|2000|2028|left|181|||61,63,71,67,71,60,77,74|70|0|0|0
Takuya Ogiwara|1999-11-23|27|JPN|LB|322|600|2027|left|175|||70,50,63,67,61,57,64,79|66|0|0|0
Óscar Gil|1998-04-26|28|ESP|RB|322|800|2027|right|175|||71,56,69,63,66,60,59,73|67|0|0|0
Ewoud Pletinckx|2000-10-10|26|BEL|CB|322|1800|2028|right|190|||63,41,66,56,69,73,74,62|69|0|0|0
Alessandro Fontanarosa|2003-02-07|23|ITA|CB|322|1200|2027|left|189|91||54,28,51,40,70,62,65,56|65|0|0|0
Roggerio Nyakossi|2004-01-13|22|SUI|CB|322|5000|2026|right|194|||59,36,59,52,72,69,74,65|79|0|0|0
Bryang Kayo|2002-07-27|24|USA|CM|322|300|2027|right|185|||58,54,64,65,49,55,59,68|62|0|0|0
Owen Jochmans|2003-01-28|23|BEL|GK|322|150|2026|right|185|||55,55,64,51,65,61,49,42|65|0|0|0
Christ Souanga|2006-10-23|20|BEL|CB|322|300|2026|right|185|||46,15,43,40,56,59,58,47|70|0|0|0
Thibault Vlietinck|1997-08-19|29|BEL|RB|322|450|2027|right|178|||63,47,67,68,67,63,61,69|66|0|0|0
Davis Opoku|2007-10-29|19|BEL|RB|322|800|2027|right|180|||65,34,57,50,52,43,49,59|72|0|0|0
Taiga Hata|2002-01-20|24|JPN|LB|323|2500|2027|right|175|||74,48,65,68,71,64,59,72|75|0|0|0
Shōgo Taniguchi|1991-07-15|35|JPN|CB|323|750|2029|right|183|||50,37,71,64,75,75,80,56|72|0|0|0
Arbnor Muja|1998-11-29|28|ALB|RW|323|2500|2026|right|179|||80,63,63,72,39,52,59,76|70|0|0|0
Abdoulaye Sissako|1998-05-26|28|UGA|DM|323|2000|2027|right|181|||59,59,68,69,69,67,74,77|69|0|0|0
Samed Baždar|2004-01-31|22|BIH|ST|323|1500|2028|right|186|||63,68,50,59,14,66,60,62|78|0|0|0
Ilias Sebaoui|2001-10-04|25|MAR|LW|323|3500|2027|right|180|||75,69,67,79,32,45,60,69|73|0|0|0
Nathanaël Mbuku|2002-03-16|24|COD|LW|323|2000|2027|left|170|96||69,61,63,77,28,42,55,58|73|0|0|0
Ryan Merlen|2002-05-11|24|FRA|CM|323|1000|2028|right|188|||62,65,70,60,67,59,64,67|67|0|0|0
Leo Kokubo|2001-01-23|25|JPN|GK|323|5000|2026|right|193|||75,72,80,76,73,70,78,57|75|0|0|0
Nelson Ishiwatari|2005-05-10|21|JPN|CM|323|750|2026|right|185|||50,51,64,64,51,58,52,64|74|0|0|0
Frédéric Soèllé Soèllé|2007-01-28|19|BEL|RW|323|75|2026|right|178|||54,41,39,50,16,18,21,51|64|1|0|0
Matt Lendfers|2006-03-10|20|BEL|GK|323|200|2026|right|190|||58,51,53,48,50,52,53,40|66|0|0|0
Wolke Janssens|1995-01-11|31|BEL|CB|323|300|2027|right|185|||60,39,60,62,73,65,68,59|68|0|0|0
Joedrick Pupe|1997-06-04|29|BEL|CB|323|1300|2028|left|190|||58,38,71,59,70,72,75,62|70|0|0|0
Ahmad Abu Rasen|2003-11-02|23|KSA|GK|323|25|2027|right|190|||59,57,58,46,43,49,51,31|60|0|0|0
Visar Musliu|1994-11-13|32|MKD|CB|323|1000|2026|left|187|||52,43,69,59,73,78,81,61|72|0|0|0
Jeremy Mbambi|2008-05-04|18|BEL|CB|323|75|2027|left|192|85||45,18,47,25,47,49,45,49|65|1|0|0
Illyès Benachour|2007-01-09|19|MAR|AM|323|100|2028|left|175|||57,52,46,60,23,25,32,50|73|0|0|0
Alouis Diriken|2004-04-01|22|BEL|DM|323|300|2028|right|186|||43,38,53,59,58,58,63,61|66|0|0|0
Kaito Matsuzawa|2001-02-05|25|JPN|LW|323|800|2026|left|176|||71,59,64,71,33,41,51,66|66|0|0|0
Rune Verheyden|2001-02-02|25|BEL|RB|323|75|2028|right|189|||53,37,48,40,50,49,48,50|51|1|0|0
Robert-Jan Vanwesemael|2002-05-11|24|BEL|RB|323|75|2027|right|176|||51,31,51,51,45,40,40,63|55|1|0|0
Ryōtarō Araki|2002-01-29|24|JPN|AM|323|850|2028|right|170|||68,65,67,68,40,43,45,63|68|0|0|0
Oumar Diouf|2003-03-15|23|SEN|ST|323|50|2028|right|180|||66,45,49,55,18,53,43,45|59|1|0|0
Shion Shinkawa|2007-08-06|19|JPN|ST|323|800|2028|right|171|||63,58,46,59,14,43,42,48|72|0|0|0
Matthieu Epolo|2005-01-15|21|COD|GK|324|8000|2028|right|183|||71,72,70,68,70,76,67,55|80|0|0|0
Gustav Mortensen|2004-03-19|22|DEN|LB|324|3000|2029|left|175|||67,43,67,70,67,53,54,69|76|0|0|0
Dimitri Lavalée|1997-01-13|29|BEL|CB|324|1500|2027|left|187|||69,38,59,59,75,67,71,70|70|0|0|0
Tobias Mohr|1995-08-24|31|GER|LW|324|800|2027|left|182|||77,62,63,74,40,45,57,73|70|0|0|0
Andi Zeqiri|1999-06-22|27|SUI|ST|324|2000|2028|left|185|||65,71,63,65,17,73,72,59|69|0|0|0
Dennis Eckert|1997-01-09|29|IRN|ST|324|2000|2027|right|182|||77,74,58,72,28,66,68,62|71|0|0|0
Adnane Abid|2003-08-23|23|BEL|RW|324|2500|2028|right|167|||72,65,60,67,35,42,59,69|71|0|0|0
Marlon Fossey|1998-09-09|28|USA|RB|324|3500|2026|right|179|||75,57,71,80,67,57,74,75|72|0|0|0
Salieu Drammeh|2003-03-28|23|GAM|LW|324|1000|2027|right|175|||68,59,55,69,32,30,49,62|65|0|0|0
Bernard Nguene|2006-08-04|20|CMR|ST|324|1000|2027|right|178|||55,60,46,54,17,55,49,48|73|0|0|0
Henry Lawrence|2001-09-21|25|ENG|RB|324|4000|2028|right|171|||71,52,74,77,73,65,69,81|73|0|0|0
Sylvester Jasper|2001-09-13|25|BUL|LW|324|1800|2026|right|180|||70,68,59,78,40,43,56,66|69|0|0|0
Ibrahim Karamoko|2001-07-23|25|FRA|CB|324|3000|2029|right|187|||64,43,68,69,72,70,75,73|71|0|0|0
Lucas Pirard|1995-03-10|31|BEL|GK|324|350|2027|right|191|||69,67,71,72,69,67,67,46|69|0|0|0
Alexis Trouillet|2000-12-23|26|FRA|CM|324|50|2026|right|175|||41,41,55,50,35,38,36,52|47|1|0|0
Marco Ilaimaharitra|1995-07-26|31|MAD|DM|324|800|2026|right|177|||57,60,74,65,72,63,69,67|69|0|0|0
Josué Homawoo|1997-11-12|29|TOG|CB|324|2000|2026|left|191|||61,42,64,52,76,70,79,64|72|0|0|0
Ibe Hautekiet|2002-04-13|24|BEL|CB|324|4000|2028|right|187|||65,35,60,55,75,72,80,73|78|0|0|0
Mohamed El Hankouri|1997-07-01|29|MAR|AM|324|1200|2026|right|176|||79,69,68,73,41,53,57,67|70|0|0|0
Daan Dierckx|2003-02-24|23|BEL|CB|324|1500|2027|right|192|||62,28,56,60,63,69,77,65|72|0|0|0
Noah Sy|2007-03-25|19|BEL|CB|324|75|2026|right|0|||41,15,25,33,54,49,39,35|60|1|0|0
Belmin Dizdarević|2001-08-09|25|BIH|GK|324|100|2026|right|189|||62,58,60,55,56,67,66,40|61|0|0|0
Bruny Nsimba|2000-04-05|26|BEL|ST|324|2500|2028|right|181|||80,72,65,65,33,67,69,69|71|0|0|0
Ryan Fosso|2002-06-17|24|CMR|DM|324|2000|2026|right|182|||53,54,74,66,72,64,66,75|74|0|0|0
Rayan Touzghar|2003-10-27|23|MAR|CM|324|75|2028|right|182|||47,48,50,58,47,39,47,62|57|1|0|0
Casper Nielsen|1994-04-29|32|DEN|CM|324|1500|2027|right|182|||59,68,80,73,61,67,72,71|72|0|0|0
Bill Lathouwers|1999-09-18|27|BEL|GK|325|125|2026|left|192|||61,60,63,62,74,60,57,46|63|1|0|0
Lasse Flø|2005-10-15|21|DEN|RB|325|750|2028|right|187|||62,37,59,61,55,54,59,57|74|0|0|0
Amando Lapage|2004-11-08|22|BEL|CB|325|800|2028|right|187|||49,24,58,49,67,52,60,53|75|0|0|0
Seiji Kimura|2001-08-24|25|JPN|CB|325|1500|2028|right|186|||62,36,67,65,70,71,76,59|70|0|0|0
Reno Münz|2005-10-02|21|GER|CB|325|1600|2029|left|188|||51,27,43,50,67,69,63,57|74|1|0|0
Shunsuke Saito|2005-04-26|21|JPN|RW|325|1300|2028|right|174|||67,54,56,65,31,44,43,57|72|0|0|0
Serhiy Sydorchuk|1991-05-02|35|UKR|DM|325|250|2026|right|189|||53,54,70,64,68,74,72,69|68|0|0|0
Norman Bassette|2004-11-09|22|BEL|ST|325|800|2027|left|186|6||67,58,57,64,25,57,67,62|68|1|0|0
Nikola Storm|1994-09-30|32|BEL|LW|325|1200|2026|right|178|||80,66,63,78,41,41,53,68|72|0|0|0
Reda Laalaoui|2005-05-11|21|MAR|CM|325|500|2028|right|190|||51,53,52,63,55,50,53,60|68|0|0|0
Isa Sakamoto|2003-08-26|23|JPN|AM|325|4000|2027|right|174|||78,61,72,71,40,44,60,66|79|0|0|0
Cisse Sandra|2003-12-16|23|BEL|AM|325|2000|2026|left|184|||67,65,66,67,31,49,54,68|75|0|0|0
David Amegnaglo|2005-01-28|21|FRA|LW|325|2400|2027|right|186|||68,55,67,66,29,48,58,65|75|1|0|0
Cameron Congreve|2004-01-24|22|WAL|RW|325|450|2027|right|180|||60,60,52,60,27,36,49,60|69|0|0|0
Jahnilo Wiegel-Triebel|2006-09-23|20|SUR|GK|325|400|2027|right|189|||52,54,62,54,60,60,49,42|72|1|0|0
Emmanuel Tsimba|2006-06-22|20|SUI|ST|325|600|2028|right|188|||61,54,49,57,14,54,56,46|75|0|0|0
Lucas Mbamba|2006-08-12|20|BEL|RB|325|1000|2028|right|180|||61,44,56,52,54,49,57,69|72|0|0|0
Abdoulaye Koné|2006-02-01|20|CIV|ST|325|1200|2028|right|194|||67,60,52,47,22,54,58,60|71|1|0|0
Pape Diong|2006-06-15|20|SEN|DM|325|1000|2029|right|190|||49,49,58,45,54,56,59,65|70|0|0|0
Dylan Ourega|2004-10-06|22|FRA|LB|325|1000|2029|left|183|||63,47,63,55,60,59,59,58|70|0|0|0
Doğucan Haspolat|2000-02-11|26|TUR|DM|325|5000|2026|right|177|||62,57,73,65,77,67,71,82|73|0|0|0
Thomas Van den Keybus|2001-04-25|25|BEL|CM|325|700|2026|right|181|||65,56,68,66,63,55,61,75|66|0|0|0
Botond Balogh|2002-06-06|24|HUN|CB|325|2500|2026|right|189|||58,34,64,53,69,75,72,61|69|0|0|0
Ibrahim Fofana|2003-10-02|23|CIV|CM|325|950|2027|left|187|||55,59,70,62,63,58,66,65|71|1|0|0
Fabio Ferraro|2002-09-03|24|BEL|LB|325|1200|2026|left|180|||75,53,65,66,63,55,61,63|74|0|0|0
Andreas Jungdal|2002-02-22|24|DEN|GK|325|3500|2027|right|195|||68,74,78,64,71,70,73,54|73|0|0|0
Louis Bostyn|1993-10-04|33|BEL|GK|326|150|2026|right|195|||68,68,68,62,68,67,61,45|67|0|0|0
Laurent Lemoine|1998-04-24|28|BEL|CB|326|800|2026|right|186|||50,40,60,60,71,68,67,60|66|0|0|0
Jakob Kiilerich|2000-05-10|26|DEN|CB|326|1000|2026|left|190|||60,40,51,52,71,71,68,64|67|0|0|0
Enrique Lofolomo|2000-04-14|26|GER|DM|326|1000|2026|right|185|||59,54,72,65,69,65,74,67|69|0|0|0
Nikola Mituljikić|2003-01-20|23|SRB|AM|326|950|2026|left|180|||61,63,64,68,31,44,57,66|72|1|0|0
Thomas Claes|2004-03-26|22|BEL|CM|326|1500|2027|right|181|||61,53,63,73,60,59,64,65|75|0|0|0
Malick Mbaye|2004-04-06|22|SEN|RW|326|400|2028|right|173|||60,55,60,56,19,31,38,58|69|0|0|0
Marley Aké|2001-01-05|25|FRA|LW|326|2500|2027|right|177|||74,67,74,75,40,57,53,64|72|0|0|0
Wilguens Paugain|2001-08-24|25|HAI|RB|326|800|2027|right|180|||68,47,61,65,71,59,62,69|67|0|0|0
Brent Gabriël|1999-01-27|27|BEL|GK|326|1000|2027|right|188|||77,63,77,63,58,71,63,50|70|0|0|0
Youssoupha Mbodji|2004-01-09|22|SEN|LB|326|1200|2029|left|190|216||67,45,60,60,60,58,56,65|71|0|0|0
Anosike Ementa|2002-05-03|24|DEN|ST|326|2500|2027|right|202|||67,70,61,63,25,73,74,67|74|0|0|0
Niko Horvat|2003-08-04|23|CRO|DM|326|1200|2028|right|175|109||54,54,67,58,70,53,63,65|70|1|0|0
Tobias Hedl|2003-01-15|23|AUT|ST|326|400|2026|right|185|||58,60,50,60,22,61,59,60|65|0|0|0
Zalán Átrok|2005-12-06|21|HUN|CM|326|2400|2027|right|184|||62,57,70,60,58,57,65,68|72|1|0|0
Ousseynou Niang|2001-10-12|25|SEN|LW|326|6000|2027|right|168|||73,72,71,77,40,49,51,62|72|0|0|0
Salim Diakité|2000-06-03|26|MLI|CB|326|325|2028|right|187|87||60,30,60,53,65,65,66,61|64|1|0|0
Tristan Panduro|2008-01-10|18|DEN|CM|326|100|2027|right|172|||55,37,53,55,47,45,47,57|74|0|0|0
Serxho Ujka|1998-08-27|28|ALB|AM|326|400|2026|right|190|||60,62,67,67,38,59,62,64|65|0|0|0
Dirk Asare|2004-07-04|22|BEL|CM|326|1000|2028|right|173|||60,56,66,70,52,44,50,58|73|0|0|0
Florian Van Bever|2005-03-11|21|BEL|GK|326|950|2029|left|198|||63,59,66,61,68,67,52,43|74|1|0|0
Benoit De Jaegere|2004-04-12|22|BEL|CB|326|500|2028|right|189|||45,27,45,48,61,60,61,60|65|0|0|0
Franz Tangala|2005-04-15|21|BEL|RB|326|1200|2027|right|182|||62,40,59,57,63,56,60,62|74|1|0|0
Kewan Vemba|2005-07-23|21|NED|LW|326|1200|2026|left|188|||69,61,55,59,31,38,50,64|74|1|0|0
Yannick Cappelle|2003-07-07|23|BEL|LB|326|650|2027|left|180|||65,45,59,67,59,61,57,61|68|0|0|0
Hemsley Akpa-Chukwu|2006-12-15|20|BEL|RW|326|1600|2028|right|185|||69,56,55,62,31,43,45,53|77|1|0|0
Christopher Jullien|1993-03-22|33|GLP|CB|327|2500|2028|right|196|||53,33,71,62,80,75,86,61|76|0|0|0
Bo De Kerf|2003-11-21|23|BEL|CB|327|600|2028|right|191|||58,27,52,43,66,61,60,53|72|0|0|0
Emmanuel Mballa Amougou|2001-11-05|25|CMR|RW|327|450|2027|right|183|||65,56,58,63,28,46,54,64|61|1|0|0
Oskar Szulc|2001-03-22|25|POL|CM|327|325|2028|right|0|||50,55,63,61,53,50,54,66|59|1|0|0
David Toshevski|2001-07-16|25|MKD|ST|327|600|2026|right|187|||64,66,63,65,26,64,67,61|65|0|0|0
Kembo Diliwidi|2006-02-03|20|FRA|LW|327|300|2027|right|180|||60,47,51,58,25,41,45,54|70|0|0|0
Pedro Gomes|2003-06-04|23|POR|CB|327|350|2028|right|185|||54,25,51,48,66,47,59,46|65|0|0|0
Mattéo Nkurunziza|2004-06-02|22|BDI|GK|327|325|2029|right|195|||64,62,62,56,64,56,52,42|69|1|0|0
Gerard Vandeplas|2006-02-25|20|BEL|ST|327|1000|2027|right|184|312||54,58,52,50,17,60,52,51|66|0|0|0
Krzysztof Koton|2003-05-17|23|POL|DM|327|250|2027|right|172|||57,46,62,57,56,60,54,61|67|0|0|0
Julien Devriendt|2001-01-02|25|BEL|GK|327|200|2029|right|190|||66,55,63,55,60,55,55,43|62|1|0|0
Pjotr Kestens|2001-10-26|25|BEL|LW|327|250|2027|right|172|||71,56,62,65,29,35,46,57|63|1|0|0
Nathan Rodes|1997-12-11|29|BEL|DM|327|600|2026|right|191|||49,51,71,63,67,68,70,68|67|0|0|0
David Hrnčár|1997-12-10|29|SVK|RW|327|500|2026|right|186|||73,62,62,66,32,35,55,71|66|0|0|0
Kobe Cools|1997-07-25|29|BEL|CB|327|600|2026|right|192|||57,29,58,50,66,79,75,67|67|0|0|0
Ilias Breugelmans|2007-08-24|19|BEL|RB|327|950|2027|right|186|||58,36,52,57,59,63,55,60|73|1|0|0
Martin Expérience|1999-03-09|27|HAI|LB|327|325|2027|left|178|||63,54,62,58,67,58,56,71|64|1|0|0
Malcolm Viltard|2002-10-24|24|FRA|DM|327|1500|2026|right|175|||55,52,69,61,70,53,63,64|67|0|0|0
Yannick Conde|2001-01-05|25|BEL|GK|327|150|2028|right|189|||65,61,61,56,56,52,54,47|61|1|0|0
Adam Nhaili|2005-08-09|21|BEL|AM|327|150|2027|right|174|323||60,53,54,58,23,25,36,51|67|0|0|0
Oumar Balde|2006-08-08|20|BEL|AM|327|800|2028|right|177|||58,50,60,60,24,35,39,54|69|1|0|0
Marsoni Sambu|1996-06-03|30|ANG|RB|327|700|2026|right|181|||68,48,65,74,69,54,66,75|69|0|0|0
Xavier Gies|2004-12-17|22|BEL|GK|328|325|2026|right|188|||63,63,59,59,53,56,59,40|69|1|0|0
Milan Govaers|2006-03-11|20|BEL|LB|328|950|2026|left|178|||61,44,60,56,62,45,49,60|71|1|0|0
Brian Plat|2000-04-05|26|NED|CB|328|500|2026|right|191|||51,36,51,46,67,70,67,69|64|0|0|0
Toshio Lake|2001-03-26|25|NED|ST|328|200|2029|right|175|||71,61,54,66,26,48,55,64|61|0|0|0
Lukas Van Eenoo|1991-02-06|35|BEL|CM|328|150|2028|left|175|||49,59,75,60,55,46,63,59|63|1|0|0
Jelle Vossen|1989-03-22|37|BEL|ST|328|100|2026|right|180|||59,72,63,66,20,65,69,59|67|0|0|0
Glenn Claes|1994-03-08|32|BEL|AM|328|275|2029|left|179|||63,57,69,72,30,42,55,67|66|1|0|0
Emre Uzun|2005-06-20|21|TUR|AM|328|400|2026|left|179|||47,48,66,59,29,48,46,51|72|0|0|0
William Popp|1994-10-21|32|JPN|GK|328|75|2026|right|191|||64,55,62,60,62,67,69,46|61|1|0|0
Arnold Vula|2001-06-04|25|UGA|LW|328|400|2027|right|183|||69,58,63,70,27,41,50,59|65|1|0|0
Axl Van Himbeeck|2001-08-24|25|BEL|CM|328|250|2028|right|0|||53,51,66,67,60,49,62,69|63|1|0|0
Jordan Bustin|2001-07-12|25|BEL|LB|328|325|2027|left|180|||64,50,60,66,60,55,62,66|62|1|0|0
Mats Rits|1993-07-18|33|BEL|DM|328|500|2027|right|178|||65,55,64,73,74,70,70,74|70|0|0|0
Anas Haj Mohamed|2005-03-26|21|TUN|RW|328|800|2027|right|175|||65,53,50,62,26,25,48,52|76|0|0|0
Edisson Jordanov|1993-06-08|33|BUL|RB|328|250|2028|right|172|||60,53,72,72,70,53,70,65|67|0|0|0
Siviwe Magidigidi|2005-07-01|21|RSA|LW|328|1600|2026|left|182|||65,56,58,67,27,45,52,61|73|1|0|0
Brent Stevens|2003-08-11|23|BEL|GK|328|100|2028|right|186|||58,57,54,44,58,56,49,43|62|0|0|0
D'Margio Wright-Phillips|2001-09-24|25|GRN|RW|328|475|2027|right|170|||70,65,60,70,34,41,43,59|66|1|0|0
Takatora Einaga|2001-07-02|25|JPN|DM|328|250|2027|right|174|||53,46,68,62,66,48,62,62|63|1|0|0
Ensar Brahić|2004-04-09|22|SRB|ST|328|1600|2029|right|0|||71,63,51,61,25,65,68,58|73|1|0|0
Dennis Gyamfi|2001-12-30|24|NED|RB|328|475|2029|right|173|||68,41,62,63,65,49,53,64|69|1|0|0
Genki Haraguchi|1991-05-09|35|JPN|AM|328|150|2028|right|178|||62,62,59,68,29,45,54,54|62|1|0|0
Mahmut Can Kara|2006-01-01|20|TUR|GK|329|150|2027|right|190|||56,60,51,51,56,49,47,41|72|1|0|0
Nuno Lima|2001-03-16|25|POR|CB|329|2000|2028|right|185|||63,40,62,61,73,71,77,70|71|0|0|0
Fidan Aliti|1993-10-03|33|KOS|CB|329|900|2027|left|181|||53,45,69,67,78,71,77,59|73|0|0|0
İbrahim Kaya|2001-03-09|25|TUR|AM|329|1500|2028|right|184|||70,63,69,73,41,55,63,68|68|0|0|0
Enes Keskin|2001-06-04|25|TUR|RW|329|350|2028|right|185|||70,67,66,61,20,49,59,59|65|0|0|0
Omar Ben Ali|2005-12-21|21|TUN|ST|329|1200|2026|right|0|||65,60,49,60,19,61,55,53|73|1|0|0
Ianis Hagi|1998-10-22|28|ROU|AM|329|1800|2026|right|182|||66,67,76,74,41,57,58,68|71|0|0|0
Ruan|2005-05-03|21|BRA|LW|329|3000|2029|right|172|||72,65,57,64,24,35,53,65|76|0|0|0
Meschak Elia|1997-08-06|29|COD|ST|329|1500|2027|right|173|||73,74,53,74,31,58,63,61|69|0|0|0
Emre Demir|2004-01-15|22|TUR|AM|329|525|2026|left|175|||58,55,60,62,30,49,51,57|72|1|0|0
Hwang Ui-jo|1992-08-28|34|KOR|AM|329|500|2026|right|185|||67,63,75,72,36,54,63,72|70|0|0|0
Arda Usluoğlu|2006-10-12|20|TUR|ST|329|400|2026|right|189|||63,55,46,49,16,61,56,50|71|1|0|0
Iván Cédric|2001-12-22|25|CMR|ST|329|325|2026|right|185|||64,61,53,61,23,64,74,58|62|1|0|0
Fatih Aksoy|1997-11-06|29|TUR|CB|329|1000|2026|right|189|||55,34,62,61,71,69,71,63|68|0|0|0
Paolo Fernandes|1998-08-19|28|ESP|LW|329|150|2028|left|167|160||74,49,57,64,24,30,37,61|61|1|0|0
Mert Bayram|2001-04-18|25|TUR|GK|329|125|2027|right|189|||62,56,60,53,57,50,54,28|59|1|0|0
İzzet Çelik|2004-06-20|22|TUR|CM|329|250|2028|right|166|||48,53,61,58,47,33,51,63|67|0|0|0
Şahin Dik|2001-06-27|25|TUR|RW|329|250|2027|right|174|||63,55,54,61,26,40,46,60|59|1|0|0
Arouna Soro|2001-03-13|25|CIV|CM|329|350|2028|right|187|||48,55,69,59,51,46,65,61|60|1|0|0
Gaius Makouta|1997-07-25|29|CGO|DM|329|2000|2026|right|180|||64,53,66,64,79,74,74,68|71|0|0|0
Bilal Demirağ|2001-01-04|25|TUR|RB|329|325|2027|right|171|||75,40,56,61,50,46,48,66|59|1|0|0
Paulo Victor|1987-01-12|39|BRA|GK|329|50|2026|left|187|||70,74,61,62,60,63,64,51|66|0|0|0
Baran Ali Gezek|2005-08-26|21|TUR|DM|329|1500|2027|right|182|||47,41,60,58,67,65,70,59|73|0|0|0
Maestro|2003-08-04|23|ANG|DM|329|7000|2028|right|173|||66,63,73,67,75,56,66,75|77|0|0|0
Yusuf Özdemir|2001-01-10|25|TUR|LW|329|2800|2027|left|177|||79,61,72,77,39,52,67,75|73|0|0|0
Florent Hadergjonaj|1994-07-31|32|KOS|RW|329|1800|2026|right|182|||78,64,76,79,40,56,63,70|74|0|0|0
Miraç Acer|2005-09-11|21|TUR|RB|330|2400|2026|left|180|||62,41,65,63,69,53,55,66|75|1|0|0
David Bates|1996-10-05|30|SCO|CB|330|1800|2027|right|193|||53,39,63,56,73,84,79,72|72|0|0|0
Lumbardh Dellova|1999-01-01|27|KOS|CB|330|1500|2026|right|187|||57,40,57,62,70,72,80,67|69|0|0|0
Cem Üstündağ|2001-01-20|25|AUT|CM|330|650|2027|right|183|||65,61,72,66,60,59,61,72|67|1|0|0
Ermal Krasniqi|1998-09-07|28|KOS|LW|330|1000|2027|right|188|||73,60,64,71,37,53,58,61|67|0|0|0
Furkan Soyalp|1995-06-12|31|TUR|CM|330|400|2026|right|184|||59,53,76,73,63,63,67,68|68|0|0|0
Samuel Ballet|2001-03-12|25|SUI|RW|330|2000|2026|right|180|||72,67,71,69,39,52,63,70|69|0|0|0
Yira Sor|2000-07-24|26|NGA|LW|330|2500|2026|right|174|||69,69,66,79,34,45,56,59|71|0|0|0
Umut Meraş|1995-12-20|31|TUR|LB|330|400|2028|left|178|||67,52,70,73,62,63,68,71|67|0|0|0
Gökhan Gül|1998-07-17|28|GER|DM|330|1300|2026|right|180|||55,59,68,66,69,67,73,74|68|0|0|0
Mehmet Yeşil|1998-05-31|28|TUR|CB|330|475|2027|right|188|||52,34,56,58,74,62,62,59|66|1|0|0
Rayan Raveloson|1997-01-16|29|MAD|DM|330|1000|2027|right|182|||60,53,72,64,70,64,68,71|69|0|0|0
Burak Bozan|2000-08-23|26|TUR|GK|330|600|2028|right|190|||69,68,64,62,73,65,64,45|67|0|0|0
Amadou Cissé|2006-02-27|20|GUI|CB|330|2400|2028|right|183|||63,30,57,54,63,67,61,50|75|1|0|0
Alban Lafont|1999-01-23|27|CIV|GK|330|3000|2026|right|196|||66,78,72,70,82,74,65,50|73|0|0|0
Mbaye Diagne|1991-10-28|35|SEN|ST|330|150|2026|right|191|||73,63,55,65,21,70,61,61|65|1|0|0
Kahraman Demirtaş|1994-05-01|32|TUR|CB|330|225|2027|left|184|||53,36,54,51,67,61,70,61|63|1|0|0
Mohamed Khalil|2001-08-23|25|SYR|ST|330|325|2029|right|0|||66,64,51,67,25,64,64,63|64|1|0|0
Dilhan Demir|2003-06-28|23|TUR|RW|330|1200|2027|left|183|||67,65,61,67,33,49,57,65|74|1|0|0
Ali Turap Bülbül|2005-01-25|21|TUR|RB|330|250|2026|right|179|||61,37,53,56,55,48,52,56|67|0|0|0
Dia Saba|1992-11-18|34|ISR|AM|330|225|2028|left|168|||62,65,64,76,33,44,47,65|67|1|0|0
Rayan Lutin|2003-01-16|23|COM|AM|330|800|2026|left|170|||66,62,59,68,32,39,45,60|71|0|0|0
Berk Kızıldemir|2001-04-28|25|TUR|CM|330|325|2026|right|0|||55,51,70,60,55,51,54,68|62|1|0|0
Gift Orban|2002-07-17|24|NGA|ST|330|7000|2028|right|178|104||74,77,63,73,38,70,64,71|77|0|0|0
Veysel Sapan|2001-05-16|25|TUR|GK|330|200|2029|right|190|||65,67,62,47,55,56,58,43|62|1|0|0
Berat Perçin|2001-01-09|25|TUR|LB|330|325|2026|left|180|||62,43,60,73,57,54,64,69|62|1|0|0
Volkan Babacan|1988-08-11|38|TUR|GK|331|50|2026|right|192|||63,71,72,71,61,63,61,56|67|0|0|0
Jerome Opoku|1998-10-14|28|GHA|CB|331|5000|2026|left|197|||66,39,58,55,75,77,86,76|74|0|0|0
Onur Ergün|1992-11-15|34|TUR|DM|331|150|2026|right|185|||48,51,67,55,68,67,75,70|66|0|0|0
Onur Bulut|1994-04-16|32|TUR|RB|331|600|2026|right|181|||60,52,67,70,75,55,59,74|68|0|0|0
Yusuf Sarı|1998-11-20|28|TUR|RW|331|4000|2027|left|170|||75,65,72,81,38,51,60,80|74|0|0|0
Olivier Kemen|1996-07-20|30|CMR|CM|331|2500|2026|right|177|||65,62,80,75,65,57,67,81|73|0|0|0
Davie Selke|1995-01-20|31|GER|ST|331|2800|2026|right|195|||80,75,73,65,32,73,78,76|74|0|0|0
Edin Višća|1990-02-17|36|BIH|RW|331|100|2026|right|172|||67,62,63,74,32,40,58,63|67|0|0|0
Abbosbek Fayzullaev|2003-10-03|23|UZB|RW|331|7000|2029|right|167|||81,69,61,75,30,38,45,68|80|0|0|0
Eldor Shomurodov|1995-06-29|31|UZB|ST|331|7000|2027|right|190|||70,89,68,71,40,77,82,69|79|0|0|0
Hamza Güreler|2006-04-10|20|TUR|CB|331|1800|2027|right|192|||51,23,58,45,61,61,67,48|70|0|0|0
Muhammed Şengezer|1997-01-05|29|TUR|GK|331|3500|2027|right|192|||73,75,75,72,78,69,72,57|74|0|0|0
Umut Bozok|1996-09-19|30|TUR|ST|331|1500|2028|right|178|||69,78,66,64,18,62,67,67|71|0|0|0
Jakub Kałuziński|2002-10-31|24|POL|DM|331|2500|2028|left|184|||64,58,67,70,73,67,73,66|70|0|0|0
Berkay Özcan|1998-02-15|28|TUR|CM|331|1200|2026|right|178|||58,55,72,70,66,67,66,72|68|0|0|0
Umut Güneş|2000-03-16|26|GER|CM|331|3000|2027|left|177|||69,65,75,75,68,53,63,74|71|0|0|0
Christopher Opéri|1997-04-29|29|CIV|LB|331|4000|2026|left|182|||77,61,74,77,70,59,69,78|73|0|0|0
Emin Bayram|2003-04-02|23|TUR|CB|331|4000|2029|right|192|||53,33,63,55,71,71,75,67|80|0|0|0
Ousseynou Ba|1995-11-11|31|SEN|CB|331|1200|2026|right|192|||51,39,66,52,75,76,77,63|71|0|0|0
Saba Kharebashvili|2008-09-03|18|GEO|LB|331|2500|2028|left|184|||63,43,55,63,62,51,51,56|79|0|0|0
Ömer Ali Şahiner|1992-01-02|34|TUR|RB|331|200|2027|right|175|||65,54,75,68,68,59,69,66|68|0|0|0
Andreas Skov Olsen|1999-12-29|26|DEN|RW|331|6000|2028|left|187|114||78,71,73,74,37,58,67,73|74|0|0|0
Ivan Brnić|2001-08-23|25|CRO|LW|331|2000|2027|right|175|||72,70,66,76,35,38,53,70|71|0|0|0
Bertuğ Yıldırım|2002-07-12|24|TUR|ST|331|7000|2028|right|193|||69,74,60,75,36,75,80,67|77|0|0|0
Deniz Dilmen|2005-06-05|21|TUR|GK|331|300|2026|left|200|||53,62,55,54,54,59,42,37|67|0|0|0
Efe Arda Koyuncu|2005-07-08|21|TUR|CB|331|50|2027|right|182|||49,18,48,45,56,42,49,52|61|1|0|0
Marcos Felipe|1996-04-13|30|BRA|GK|332|1500|2027|right|188|||72,75,75,61,76,70,67,57|73|0|0|0
Çağlar Söyüncü|1996-05-23|30|TUR|CB|332|3500|2026|right|185|||63,46,68,63,78,78,72,70|74|0|0|0
Berat Özdemir|1998-05-23|28|TUR|DM|332|2500|2026|right|187|||59,58,76,64,68,68,74,78|71|0|0|0
Serdar Saatçı|2003-02-14|23|TUR|CB|332|5000|2028|right|190|||56,35,59,53,72,74,76,69|75|0|0|0
Alexandre Penetra|2001-09-09|25|POR|CB|332|10000|2027|right|184|||72,37,70,59,81,70,75,67|75|0|0|0
Cengiz Ünder|1997-07-14|29|TUR|RW|332|4000|2026|left|173|||80,74,66,78,39,48,57,72|74|0|0|0
Markus Karlsbakk|2000-05-07|26|NOR|CM|332|1500|2028|right|180|||59,61,73,75,61,58,65,75|69|0|0|0
Mame Thiam|1992-10-09|34|SEN|ST|332|1200|2026|right|187|||70,74,65,77,37,73,77,65|73|0|0|0
Mohamed Diomande|2001-10-30|25|CIV|CM|332|7000|2027|left|183|||74,71,70,71,69,72,87,85|73|0|0|0
Gökhan Sazdağı|1994-09-20|32|TUR|RB|332|1200|2027|right|179|||60,46,71,77,80,71,79,70|72|0|0|0
Youssoufa Moukoko|2004-11-20|22|GER|ST|332|5000|2029|left|179|181||75,69,56,61,24,66,65,62|76|0|0|0
Fredy|1990-03-27|36|ANG|CM|332|225|2026|right|170|||55,57,76,71,66,48,62,65|68|0|0|0
Emircan Gürlük|2003-10-15|23|TUR|LW|332|1200|2027|right|180|||65,57,55,69,30,51,50,59|67|0|0|0
Erhan Erentürk|1995-05-30|31|TUR|GK|332|200|2027|right|190|||68,67,66,62,76,67,61,44|68|0|0|0
Jesús Ramírez|1998-05-04|28|VEN|ST|332|5000|2026|left|184|||76,80,64,64,37,68,66,67|73|0|0|0
Ylber Ramadani|1996-04-12|30|ALB|DM|332|1800|2027|right|185|||55,52,73,64,70,69,85,74|71|0|0|0
Göktan Gürpüz|2003-01-22|23|TUR|AM|332|2000|2027|right|175|222||75,60,71,65,36,48,51,60|72|0|0|0
Hüseyin Bulut|2003-10-21|23|TUR|CB|332|50|2026|left|188|||38,18,45,33,49,51,51,36|56|1|0|0
Andrei Borza|2005-11-12|21|ROU|LB|332|2500|2027|left|180|||71,42,61,64,60,53,59,68|77|0|0|0
Ermin Mahmić|2005-03-14|21|BIH|AM|332|5000|2028|right|182|||70,60,74,62,40,46,49,64|76|0|0|0
Ahmed Ildız|1996-11-28|30|TUR|CM|332|300|2026|right|181|||56,59,72,66,60,64,68,65|66|0|0|0
Furkan Çetinkaya|2005-06-01|21|TUR|ST|332|75|2027|right|185|||57,53,40,45,16,47,43,43|64|1|0|0
Arif Şimşir|2001-10-11|25|TUR|GK|332|75|2026|left|195|||41,55,52,40,49,46,46,19|51|1|0|0
Cemali Sertel|2000-01-06|26|TUR|LB|332|600|2027|left|186|||64,44,66,67,67,60,64,65|65|0|0|0
Alexandros Kyziridis|2000-09-16|26|GRE|LW|332|3500|2027|right|179|||79,62,64,81,39,45,50,70|72|0|0|0
Atakan Akkaynak|1999-01-05|27|GER|CM|332|50|2028|right|180|||48,41,54,54,46,51,46,58|51|1|0|0
Ertuğrul Taşkıran|1989-11-05|37|TUR|GK|333|100|2029|right|191|||68,60,74,62,66,63,62,44|67|0|0|0
Festy Ebosele|2002-08-02|24|IRL|RB|333|2500|2027|right|180|331||73,53,59,66,69,60,63,78|71|0|0|0
Yakup Kırtay|2003-07-16|23|TUR|CB|333|4000|2029|right|187|||63,33,59,60,74,69,72,68|76|1|0|0
Amar Gërxhaliu|2002-04-26|24|KOS|CB|333|275|2029|right|193|||58,40,54,51,63,59,64,55|62|0|0|0
Brandon Baiye|2000-12-27|25|BEL|DM|333|950|2026|right|177|||64,52,70,71,71,60,67,62|68|1|0|0
Sefa Akgün|2000-06-30|26|TUR|CM|333|800|2027|left|174|||70,57,71,74,60,52,63,71|68|1|0|0
Gyrano Kerk|1995-12-02|31|SUR|RW|333|3000|2028|right|184|||75,70,79,81,43,53,56,73|76|0|0|0
Eren Tozlu|1990-12-27|35|TUR|ST|333|200|2027|right|175|||65,71,62,63,21,60,69,58|67|1|0|0
Guram Giorbelidze|1996-02-25|30|GEO|LB|333|350|2026|left|175|||73,51,55,60,67,60,59,74|65|0|0|0
Nihad Mujakić|1998-04-15|28|BIH|CB|333|1200|2026|left|189|||57,33,53,46,76,74,70,59|69|0|0|0
Ibrahim Diabate|1999-11-17|27|CIV|ST|333|1500|2028|right|185|||77,70,64,63,17,68,66,63|69|0|0|0
Miguel Cardoso|1994-06-19|32|POR|LW|333|1500|2026|right|176|||81,68,72,72,39,49,62,74|73|0|0|0
Emirhan Acar|2002-12-19|24|TUR|AM|333|950|2026|left|182|||65,58,73,67,32,54,54,59|67|1|0|0
Mustafa Yumlu|1987-09-25|39|TUR|CB|333|325|2027|right|191|||54,30,64,55,73,76,70,48|69|1|0|0
Cengizhan Bayrak|2001-07-11|25|TUR|LB|333|325|2027|left|183|||66,41,58,68,64,68,64,68|64|1|0|0
Ömer Arda Kara|2001-09-11|25|TUR|CB|333|475|2029|right|0|||58,36,60,61,69,65,67,57|66|1|0|0
Matija Orbanić|2001-05-11|25|CRO|GK|333|250|2026|right|0|||65,69,65,61,62,64,56,42|65|1|0|0
Elisha Owusu|1997-11-07|29|GHA|DM|333|4000|2026|right|182|||58,62,73,66,77,78,77,76|74|0|0|0
Orhan Ovacıklı|1988-11-23|38|TUR|RB|333|200|2026|right|179|||65,49,63,65,69,60,69,73|67|1|0|0
Martín Rodríguez|1994-08-05|32|CHI|LW|333|275|2028|right|171|||66,62,64,71,33,40,50,65|66|1|0|0
Lawrence Agyekum|2003-11-23|23|GHA|CM|333|1500|2028|right|174|314||62,56,73,68,60,46,53,66|75|0|0|0
Nariman Akhundzade|2004-04-23|22|AZE|RW|333|2400|2027|right|185|||78,62,58,65,24,44,57,65|76|1|0|0
Mustafa Fettahoğlu|2001-01-02|25|TUR|ST|333|475|2029|right|179|||68,67,57,72,23,59,63,64|66|1|0|0
Şerefhan Sağlık|2001-07-16|25|TUR|GK|333|250|2027|left|0|||68,65,65,58,62,66,62,43|65|1|0|0
Emre Erdem|2001-09-02|25|TUR|CB|333|400|2028|right|0|||60,34,55,48,67,66,73,59|65|1|0|0
Taha Rençber|2001-07-15|25|TUR|RB|333|475|2026|right|190|||67,49,63,68,69,63,69,64|66|1|0|0
Emre Bilgin|2004-02-26|22|TUR|GK|334|400|2026|left|188|||59,62,60,56,55,53,56,43|68|0|0|0
Anıl Yaşar|2002-07-01|24|TUR|CB|334|300|2026|left|192|341||52,27,48,45,64,64,66,60|64|0|0|0
Jawad El Yamiq|1992-02-29|34|MAR|CB|334|600|2026|right|193|||52,46,67,53,70,83,76,59|70|0|0|0
Talha Ülvan|2001-04-20|25|TUR|RB|334|400|2027|right|181|||70,49,55,67,61,63,64,74|64|0|0|0
David Costa|2004-01-12|22|CPV|AM|334|9600|2026|right|170|||78,68,72,78,38,44,48,72|78|1|0|0
Yusuf Barası|2003-03-31|23|TUR|ST|334|800|2027|right|182|338||66,66,57,60,18,60,53,63|69|0|0|0
Abdelhamid Sabiri|1996-11-28|30|MAR|AM|334|850|2029|right|183|||63,68,75,67,38,52,58,65|68|0|0|0
Lenny Pintor|2000-08-05|26|FRA|LW|334|200|2026|right|179|||67,56,59,66,31,46,45,64|62|0|0|0
Charles-André Raux-Yao|2001-11-15|25|FRA|CM|334|700|2027|right|179|||63,57,73,66,54,50,64,79|67|0|0|0
Hamza Akman|2004-09-27|22|TUR|CM|334|400|2027|right|170|||62,51,56,64,54,37,39,59|68|0|0|0
Simone Giordano|2001-12-21|25|ITA|LB|334|1200|2028|left|184|||75,52,63,66,69,66,69,77|69|1|0|0
Abdou Khadre Sy|2007-12-15|19|SEN|ST|334|100|2027|right|0|||55,51,42,47,15,52,54,50|70|0|0|0
Taşkın İlter|1994-07-05|32|TUR|DM|334|150|2026|right|185|||54,50,70,68,64,70,74,70|67|0|0|0
Ahmed Abdullahi|2004-06-19|22|NGA|ST|334|800|2027|right|180|||75,59,54,62,23,49,51,57|74|0|0|0
Horațiu Moldovan|1998-01-20|28|ROU|GK|334|1800|2026|right|189|34||71,71,72,73,70,72,62,49|71|0|0|0
Zak Jules|1997-02-07|29|SCO|CB|334|800|2027|left|190|||64,41,59,61,74,68,69,63|69|1|0|0
Berhan Şatlı|2007-01-15|19|TUR|RB|334|8000|2029|right|177|||71,46,63,72,71,57,62,70|84|1|0|0
Ömer Ceyhan|2001-07-25|25|TUR|CB|334|1600|2027|right|184|||63,42,64,61,74,70,66,64|70|1|0|0
Musa Eren Karakaş|2001-01-16|25|TUR|ST|334|2000|2028|right|189|||62,79,55,66,30,75,65,65|71|1|0|0
Mete Demir|1998-05-13|28|TUR|RW|334|450|2029|left|170|||74,58,65,68,34,42,47,69|66|0|0|0
Konrad Michalak|1997-09-19|29|POL|LW|334|500|2026|right|174|||68,67,66,67,27,47,50,59|66|0|0|0
Christ Sadia|2007-04-11|19|CIV|RW|334|100|2027|left|185|||58,47,53,51,20,32,42,54|67|0|0|0
Chandrel Massanga|1999-08-17|27|CGO|DM|334|800|2026|right|172|||66,48,70,72,67,56,60,77|67|0|0|0
Bilal Boutobba|1998-08-29|28|FRA|RW|334|1200|2026|left|173|||67,63,66,78,38,33,55,68|69|0|0|0
Umut Keseci|2004-02-05|22|TUR|GK|334|50|2028|right|189|||55,54,51,47,59,51,49,34|59|0|0|0
Diabel Ndoye|2007-08-27|19|SEN|CB|334|6400|2027|right|192|||55,35,61,49,65,69,75,57|81|1|0|0
Luis Pérez|1995-02-04|31|ESP|RB|335|800|2026|right|174|||74,44,68,62,76,53,57,78|71|0|0|0
Drissa Camara|2002-02-18|24|CIV|CM|335|3500|2027|right|179|||73,67,73,75,65,59,67,73|72|0|0|0
Arda Kızıldağ|1998-10-15|28|TUR|CB|335|800|2026|right|187|||61,33,55,63,73,69,61,61|67|0|0|0
Efe Sarıkaya|2005-11-30|21|TUR|CB|335|5600|2026|left|185|||56,33,62,50,74,68,68,63|75|1|0|0
Ulrich Meleke|1999-05-24|27|CIV|CB|335|800|2029|right|179|||66,30,59,56,71,68,67,66|68|1|0|0
Juninho Bacuna|1997-08-07|29|CUW|CM|335|1700|2026|right|178|||59,65,74,76,64,62,68,74|70|0|0|0
Victor Gidado|2004-04-14|22|NGA|AM|335|4800|2028|right|178|||74,59,73,75,37,46,53,59|78|1|0|0
Trivante Stewart|2000-03-22|26|JAM|ST|335|150|2027|right|191|||55,68,54,58,19,57,60,54|61|0|0|0
Kacper Kozłowski|2003-10-16|23|POL|AM|335|6000|2026|right|182|||75,70,71,67,34,54,74,80|74|0|0|0
Mirza Cihan|2000-10-26|26|TUR|LW|335|200|2026|right|175|||68,56,61,62,34,40,49,65|62|0|0|0
Myenty Abena|1994-12-12|32|SUR|CB|335|600|2026|right|191|||58,33,66,53,70,70,75,62|68|0|0|0
Deian Sorescu|1997-08-29|29|ROU|RB|335|1500|2026|right|175|||76,53,70,62,75,62,66,71|71|0|0|0
Serdar Dursun|1991-10-19|35|TUR|ST|335|250|2027|right|190|||71,70,56,69,26,67,63,67|68|0|0|0
Abakar Sylla|2002-12-25|24|CIV|CB|335|2500|2027|left|188|||61,34,59,51,74,68,72,60|72|0|0|0
Sontje Hansen|2002-05-18|24|CUW|RW|335|3000|2028|right|173|24||70,73,60,72,36,49,53,72|69|0|0|0
Kerim Çalhanoğlu|2002-08-26|24|GER|LB|335|300|2027|left|183|||58,43,56,59,69,53,61,60|61|0|0|0
Kacper Tobiasz|2002-11-04|24|POL|GK|335|700|2026|left|191|||71,70,63,54,58,60,54,41|70|0|0|0
Enver Kulašin|2003-09-11|23|BIH|RW|335|700|2027|right|168|||67,61,66,58,29,32,49,67|68|0|0|0
Halil Dervişoğlu|1999-12-08|27|TUR|ST|335|700|2026|right|183|190||60,75,59,70,22,59,63,64|68|0|0|0
Nazım Sangaré|1994-05-30|32|TUR|RB|335|200|2027|right|185|||70,47,67,70,65,63,65,72|67|0|0|0
Alexandru Maxim|1990-07-08|36|ROU|AM|335|300|2026|right|179|||69,68,68,72,37,45,57,70|69|0|0|0
Ogün Özçiçek|1999-01-24|27|TUR|DM|335|500|2026|right|172|||61,47,68,62,68,57,63,71|66|0|0|0
Sabahattin Destici|2005-11-17|21|TUR|LB|335|4800|2029|left|175|||73,45,62,74,64,51,61,73|75|1|0|0
Cemilhan Aslan|2008-05-07|18|TUR|GK|335|475|2026|right|191|||64,54,66,50,62,56,57,44|80|1|0|0
İbrahim Kağan Alkış|2006-01-01|20|TUR|GK|335|400|2026|right|190|||62,67,56,58,69,66,55,47|78|1|0|0
Fuat Bavuk|2001-05-18|25|TUR|ST|335|950|2028|right|189|||66,71,55,68,25,71,70,68|68|1|0|0
Thalisson|1998-05-07|28|BRA|CB|336|700|2026|right|184|||51,34,61,54,72,64,68,60|66|0|0|0
Hamza Aydar|2008-09-20|18|TUR|LB|336|75|2027|left|170|||50,23,43,49,45,29,34,54|67|1|0|0
Peter Etebo|1995-11-09|31|NGA|DM|336|200|2026|right|176|||56,48,58,64,73,57,67,73|66|0|0|0
Dimitrios Goutas|1994-04-04|32|GRE|CB|336|800|2026|right|193|||49,44,67,46,74,77,77,57|71|0|0|0
Tiago Gouveia|2001-06-18|25|POR|RW|336|3500|2027|right|176|171||76,65,68,81,36,54,57,71|73|0|0|0
Pedro Mendes|1999-08-01|27|POR|ST|336|75|2026|right|187|||54,52,49,51,15,50,54,40|52|1|0|0
Franco Tongya|2002-03-13|24|ITA|CM|336|2000|2026|right|178|||60,57,71,67,58,52,66,78|73|0|0|0
Kévin Rodrigues|1994-03-05|32|POR|LB|336|800|2026|left|169|||71,47,77,73,67,61,60,75|70|0|0|0
Victor Orakpo|2006-01-14|20|NGA|ST|336|75|2027|right|195|||47,44,42,46,14,49,51,46|59|1|0|0
Pedro Pereira|1998-01-22|28|POR|RB|336|1200|2026|right|182|||73,50,62,70,67,59,61,73|68|0|0|0
Adama Traoré|1995-06-05|31|MLI|RW|336|1500|2026|left|177|||77,70,76,71,29,51,57,72|72|0|0|0
Erk Aslan|2008-11-07|18|TUR|LW|336|75|2029|right|175|||55,35,32,56,14,21,19,48|64|1|0|0
Cheikh Niasse|2000-01-19|26|SEN|DM|336|2000|2028|right|188|86||61,55,74,68,68,70,78,75|71|0|0|0
Sékou Koïta|1999-11-28|27|MLI|ST|336|2500|2026|left|173|||78,71,59,70,23,65,64,74|70|0|0|0
Gökhan Akkan|1995-01-01|31|TUR|GK|336|400|2027|right|188|||68,71,72,68,64,63,57,55|69|0|0|0
Oğulcan Ülgün|1998-05-11|28|TUR|CM|336|1200|2026|right|178|||71,68,66,75,62,51,57,78|68|0|0|0
Ousmane Diabaté|2007-09-24|19|GUI|DM|336|1000|2028|right|186|16||56,41,53,46,55,66,62,63|77|0|0|0
Prince Martor Jr.|2007-07-09|19|LBR|LW|336|75|2027|right|175|||48,43,53,44,14,22,22,56|64|1|0|0
Salih Uçan|1994-01-06|32|TUR|CM|336|800|2027|right|182|||63,67,75,66,59,63,74,84|70|0|0|0
Berk Deniz Çukurcu|2008-01-02|18|TUR|GK|336|125|2026|right|189|||52,49,42,37,44,43,42,18|67|1|0|0
İrfan Can Eğribayat|1998-06-30|28|TUR|GK|336|1200|2026|right|193|||77,72,67,65,77,63,63,51|72|0|0|0
Abdurrahim Dursun|1998-12-01|28|TUR|LB|336|250|2026|left|176|||72,42,67,70,57,57,61,68|64|0|0|0
Rafael Luís|2005-02-18|21|POR|DM|336|5000|2027|left|188|||60,63,64,67,67,73,73,68|76|0|0|0
Fıratcan Üzüm|1999-06-04|27|TUR|RB|336|200|2026|right|178|||69,45,62,71,60,45,60,58|63|0|0|0
Metehan Baltacı|2002-11-03|24|TUR|CB|336|2200|2027|right|189|190||57,38,59,53,72,67,77,59|71|0|0|0
Ayaz Özcan|2009-10-01|17|TUR|ST|336|50|2027|right|0|||55,48,49,55,21,46,49,53|73|0|0|0
Arda Özçimen|2002-01-08|24|TUR|GK|337|400|2029|left|202|||64,61,63,56,67,60,53,38|68|0|0|0
Arda Okan Kurtulan|2002-11-19|24|ALB|RW|337|7000|2028|right|183|||73,75,71,77,43,52,71,76|77|0|0|0
Allan Godói|1993-04-04|33|BRA|CB|337|100|2026|right|187|||53,35,68,56,68,73,64,57|66|0|0|0
Taha Altıkardeş|2003-08-22|23|TUR|CB|337|4000|2027|right|190|||54,36,65,56,69,76,71,62|69|0|0|0
Rhaldney|1998-11-20|28|BRA|CM|337|1000|2027|right|184|||53,61,75,73,59,55,67,69|68|0|0|0
Alex Matos|2004-10-03|22|ENG|CM|337|75|2026|right|175|238||48,40,55,57,44,30,39,48|63|1|0|0
André Henrique|2001-12-17|25|BRA|ST|337|3000|2028|right|189|||69,75,63,65,31,73,83,72|72|0|0|0
Alexis Antunes|2000-07-31|26|SUI|AM|337|1500|2028|right|181|||73,70,68,72,42,51,63,71|70|0|0|0
Juan|2002-03-07|24|BRA|ST|337|12000|2028|right|177|||79,76,64,75,34,69,74,66|74|0|0|0
Efkan Bekiroğlu|1995-09-14|31|TUR|AM|337|1000|2026|right|185|||61,69,69,79,44,64,66,68|71|0|0|0
Richard Akonnor|2004-02-06|22|UAE|LB|337|800|2028|left|185|||62,47,56,51,63,61,62,66|70|0|0|0
Ege Yıldırım|2007-04-18|19|TUR|CB|337|50|2028|left|0|||47,17,42,43,54,53,52,48|68|0|0|0
Bekir Turaç Böke|2003-11-24|23|TUR|LW|337|75|2027|right|170|||51,52,43,54,14,15,28,45|60|1|0|0
Ogün Bayrak|1998-10-10|28|TUR|RW|337|700|2027|right|178|||73,62,66,64,37,49,55,69|66|0|0|0
Gökdeniz Bayrakdar|2001-11-23|25|TUR|RW|337|1200|2026|left|181|||70,63,69,69,37,44,54,70|67|0|0|0
Tino Anjorin|2001-11-23|25|ENG|CM|337|4000|2027|right|186|81||58,68,78,73,72,67,74,69|72|0|0|0
Noah Sonko Sundberg|1996-06-06|30|GAM|CB|337|900|2028|right|187|||54,34,64,59,75,67,64,64|68|0|0|0
Novatus Miroshi|2002-09-02|24|TAN|DM|337|5000|2027|left|185|||62,53,76,72,69,68,74,70|71|0|0|0
Nevzat Üzel|2007-03-07|19|TUR|GK|337|75|2026|right|192|||46,45,52,37,39,53,44,29|63|1|0|0
Sinclair Armstrong|2003-06-22|23|IRL|ST|337|2500|2027|right|182|||72,69,61,68,23,55,64,62|77|0|0|0
Furkan Bayır|2000-02-09|26|TUR|CB|337|1000|2027|right|187|||62,36,67,56,66,73,73,61|67|0|0|0
Luka Gugeshashvili|1999-04-29|27|GEO|GK|337|700|2027|left|196|203||70,63,69,61,71,61,73,46|67|0|0|0
Malcom Bokele|2000-02-12|26|CMR|CB|337|5000|2026|right|193|||60,37,63,63,74,76,81,71|73|0|0|0
Ibrahim Sabra|2006-02-01|20|JOR|ST|337|500|2028|right|183|||50,59,49,49,17,53,53,45|67|0|0|0
Janderson|1999-05-06|27|BRA|ST|337|6000|2027|right|189|||75,79,64,65,39,68,72,67|73|0|0|0
Andreas Gianniotis|1992-12-18|34|GRE|GK|338|300|2026|right|190|||73,72,66,66,63,66,58,51|69|0|0|0
Cláudio Winck|1994-04-15|32|BRA|RB|338|800|2026|right|184|||63,48,84,69,72,70,62,66|70|0|0|0
Adem Arous|2004-07-17|22|TUN|CB|338|4000|2027|right|188|||61,28,57,57,70,65,68,65|75|0|0|0
Jakob Jessen|2004-03-05|22|DEN|LB|338|800|2026|left|184|||63,40,63,58,58,59,64,64|68|0|0|0
Ali Yavuz Kol|2001-01-29|25|TUR|LW|338|250|2026|right|175|||75,55,54,65,31,38,48,66|63|0|0|0
Atakan Müjde|2003-10-25|23|TUR|DM|338|50|2026|right|182|||44,46,47,51,54,59,63,63|60|0|0|0
Adrian Benedyczak|2000-11-24|26|POL|ST|338|5000|2027|right|190|||79,72,65,72,30,74,83,77|74|0|0|0
Haris Hajradinović|1994-02-18|32|BIH|AM|338|1200|2026|left|178|||67,72,79,74,50,48,58,63|73|0|0|0
Thiemoko Diarra|2003-04-19|23|MLI|LW|338|50|2026|right|176|||66,39,41,55,15,25,21,47|62|1|0|0
Mortadha Ben Ouanes|1994-07-02|32|TUN|LW|338|1500|2026|left|182|||74,66,74,77,37,48,52,71|72|0|0|0
Kévin Mouanga|2000-07-24|26|FRA|CB|338|1500|2026|right|191|||60,48,66,60,71,70,71,69|69|0|0|0
Andri Baldursson|2002-01-10|24|ISL|DM|338|2000|2027|right|187|||54,57,69,65,70,60,68,66|73|0|0|0
Jesurun Rak-Sakyi|2002-10-05|24|GHA|RW|338|6000|2026|left|178|7||78,68,69,78,36,50,58,66|80|0|0|0
Ömer Bayram|1991-07-27|35|TUR|LB|338|50|2026|left|173|||52,32,49,50,55,45,41,48|51|1|0|0
Marcus Rafferty|2004-10-01|22|SWE|LW|338|650|2027|right|180|||63,57,56,60,27,45,54,61|69|0|0|0
Kamil Çörekçi|1992-02-01|34|TUR|RB|338|100|2026|right|173|||65,45,69,72,73,44,61,63|67|0|0|0
Ali Emre Yanar|1998-05-15|28|TUR|GK|338|100|2026|right|190|||66,60,66,55,62,61,63,42|63|0|0|0
Kerem Demirbay|1993-07-03|33|GER|CM|338|1000|2028|left|183|||65,64,80,78,64,59,73,72|73|0|0|0
Matei Ilie|2002-12-11|24|ROU|CB|338|2500|2029|left|185|||57,33,58,52,75,63,74,59|70|0|0|0
Fousseni Diabaté|1995-10-18|31|MLI|RW|338|800|2026|left|175|||71,61,73,75,41,44,54,59|69|0|0|0
Ayberk Karapo|2004-07-21|22|TUR|RB|338|1300|2026|right|186|||68,50,57,67,57,55,47,66|73|0|0|0
Güven Yalçın|1999-01-18|27|TUR|ST|338|1000|2027|right|184|||66,70,64,67,21,68,72,66|68|0|0|0
Elson Mendes|2005-09-18|21|CPV|DM|338|50|2026|right|176|||36,37,52,53,57,40,41,54|64|1|0|0
Ege Albayrak|2007-08-20|19|TUR|GK|338|75|2027|right|193|||48,45,47,42,44,45,40,29|63|1|0|0
Godfried Frimpong|1999-04-21|27|NED|LB|338|2000|2026|left|180|||69,52,70,74,69,67,60,75|70|0|0|0
Emirhan Yiğit|2006-04-30|20|TUR|RW|338|100|2027|left|179|||56,48,50,56,16,34,38,52|66|0|0|0
Aleksandar Jovanović|1992-12-06|34|SRB|GK|339|500|2026|right|191|||74,75,70,69,80,64,68,53|73|0|0|0
Anfernee Dijksteel|1996-10-27|30|SUR|CB|339|1200|2026|right|183|||65,43,61,67,72,77,69,71|71|0|0|0
Muharrem Cinan|1998-05-13|28|TUR|LB|339|400|2026|left|179|||65,51,68,62,65,54,58,66|64|0|0|0
Tanguy Zoukrou|2003-05-07|23|FRA|CB|339|1200|2026|right|189|227||56,36,51,46,67,65,63,59|70|0|0|0
Emir Ortakaya|2004-06-22|22|TUR|CB|339|600|2027|left|185|||52,27,52,54,64,58,55,55|72|0|0|0
Matej Maglica|1998-09-25|28|CRO|CB|339|475|2026|left|198|||52,34,62,48,68,75,62,60|66|1|0|0
Dan Agyei|1997-06-01|29|GHA|RW|339|1200|2026|left|183|||72,66,69,67,35,60,63,66|68|0|0|0
Tobias Gulliksen|2003-07-09|23|NOR|AM|339|2200|2028|right|177|||60,68,64,75,36,42,49,59|72|0|0|0
Bruno Petković|1994-09-16|32|CRO|ST|339|1500|2026|right|193|||68,78,71,59,31,78,79,70|73|0|0|0
Berkan Kutlu|1998-01-25|28|TUR|CM|339|2500|2026|left|185|||63,67,76,74,59,62,77,81|72|0|0|0
Gonçalo Sousa|2006-06-30|20|POR|RW|339|1700|2026|right|186|||65,48,59,61,26,37,41,60|75|0|0|0
Show|1999-03-06|27|ANG|DM|339|1500|2026|right|180|||56,55,67,64,72,66,74,70|69|0|0|0
Hulusi Destici|2008-08-06|18|TUR|DM|339|2400|2027|right|182|||40,47,63,54,59,66,61,66|76|1|0|0
Haydar Karataş|2007-03-13|19|TUR|LW|339|3200|2029|right|174|||67,56,52,69,29,32,39,56|79|1|0|0
Mahamadou Susoho|2005-01-20|21|ESP|DM|339|1000|2027|right|175|||55,50,60,60,60,48,61,64|74|0|0|0
Massadio Haïdara|1992-12-02|34|MLI|LB|339|600|2026|left|179|||68,50,69,75,75,64,65,62|70|0|0|0
Uğur Kaan Yıldız|2002-08-06|24|TUR|RB|339|600|2027|right|181|||62,41,60,53,68,62,68,66|71|0|0|0
Onurcan Piri|1994-09-28|32|TUR|GK|339|200|2026|right|190|||65,67,69,68,77,69,62,48|68|0|0|0
Metehan Altunbaş|2003-01-07|23|TUR|ST|339|2000|2027|right|186|||64,67,53,66,23,71,67,64|73|0|0|0
Ege Bilim|2006-04-14|20|TUR|CM|339|2400|2029|left|184|||56,59,61,63,59,49,62,72|75|1|0|0
Onur Öztonga|2000-01-06|26|TUR|CB|339|150|2026|right|181|||53,39,64,52,64,66,61,61|62|1|0|0
Tayfur Bingöl|1993-01-11|33|TUR|CM|339|400|2026|right|184|||55,57,77,73,63,64,71,68|69|0|0|0
Serhat Öztaşdelen|2004-12-09|22|TUR|GK|339|600|2026|right|188|||62,58,64,58,62,58,54,32|71|0|0|0
Bedirhan Yıldız|2001-12-03|25|TUR|AM|339|400|2029|right|167|||72,63,66,69,31,44,45,62|65|1|0|0
Florian Ayé|1997-01-19|29|FRA|ST|339|2000|2027|right|184|||73,74,64,70,37,70,67,68|71|0|0|0
Rigoberto Rivas|1998-07-31|28|HON|LW|339|1200|2026|right|178|||69,63,59,77,36,40,55,72|68|0|0|0
Deniz Ertaş|2005-03-20|21|TUR|GK|340|3500|2026|right|193|||68,69,67,58,69,61,63,43|76|0|0|0
Ahmet Oğuz|1993-01-16|33|TUR|RB|340|400|2026|right|176|||68,49,65,72,72,54,65,77|69|0|0|0
Arif Boşluk|2003-06-06|23|TUR|LB|340|800|2026|left|183|||64,46,57,66,61,58,57,68|75|0|0|0
Adil Demirbağ|1997-12-10|29|TUR|CB|340|3000|2026|right|182|||64,44,58,53,77,75,80,68|73|0|0|0
Uğurcan Yazğılı|1999-04-09|27|TUR|CB|340|2000|2026|right|184|||61,40,62,55,76,71,62,63|69|0|0|0
Diogo Gonçalves|1997-02-06|29|POR|LW|340|2500|2027|right|178|||75,71,64,75,37,48,59,68|71|0|0|0
Marko Jevtović|1993-07-24|33|SRB|DM|340|400|2028|right|194|||51,57,64,62,73,87,80,73|70|0|0|0
Deniz Türüç|1993-01-29|33|TUR|RW|340|500|2027|left|177|||74,67,66,75,38,47,48,62|70|0|0|0
Enis Bardhi|1995-07-02|31|MKD|AM|340|2500|2026|right|172|||73,70,76,76,48,53,59,75|73|0|0|0
Jackson Muleka|1999-10-04|27|COD|ST|340|2800|2026|right|180|||77,75,66,62,29,68,70,69|71|0|0|0
Bahadır Han Güngördü|1996-01-16|30|TUR|GK|340|700|2026|right|190|||66,73,71,66,77,73,74,50|70|0|0|0
Chidozie Awaziem|1997-01-01|29|NGA|CB|340|2500|2027|right|192|||53,42,62,62,74,80,74,70|72|0|0|0
Ata Yanık|2009-05-15|17|TUR|CB|340|75|2026|left|182|||40,17,45,37,50,45,41,40|63|1|0|0
Yhoan Andzouana|1996-12-13|30|CGO|RB|340|800|2027|right|177|||66,50,66,69,71,55,64,73|68|0|0|0
Ebrima Colley|2000-02-01|26|GAM|LW|340|800|2027|right|179|227||72,63,69,66,39,50,59,65|67|0|0|0
Rayyan Baniya|1999-02-18|27|TUR|CB|340|1000|2029|right|194|||54,36,54,57,73,70,72,57|68|0|0|0
Mücahit İbrahimoğlu|2005-03-09|21|AUT|DM|340|50|2026|right|172|||38,33,51,45,48,45,42,44|60|1|0|0
Ömer Çobanoğlu|2007-07-04|19|TUR|DM|340|75|2029|right|0|||37,36,46,43,52,40,35,50|63|1|0|0
Arthur Masuaku|1993-11-07|33|COD|LB|340|2000|2026|left|179|||73,63,74,84,72,66,76,84|75|0|0|0
Egemen Aydın|2007-05-12|19|TUR|GK|340|50|2026|right|193|||55,57,50,47,55,55,44,34|68|0|0|0
Mostafa Mohamed|1997-11-28|29|EGY|ST|340|3500|2026|right|185|||75,73,67,75,36,71,73,75|73|0|0|0
Emir Bars|2005-04-11|21|TUR|CM|340|50|2027|right|180|||53,43,54,52,43,47,44,62|65|1|0|0
Rajmund Tóth|2004-04-09|22|HUN|AM|340|50|2028|right|182|||43,47,54,56,23,41,42,51|63|1|0|0
Melih İbrahimoğlu|2000-07-17|26|TUR|CM|340|2500|2026|left|175|||72,65,74,67,65,60,77,73|70|0|0|0
Jean-Luc Dompé|1995-08-12|31|FRA|LW|340|2500|2026|right|170|||76,70,74,80,42,36,54,65|74|0|0|0
Enis Destan|2002-06-15|24|TUR|ST|340|2000|2027|right|186|||63,75,54,65,20,64,68,67|70|0|0|0
Husniddin Aliqulov|1999-04-04|27|UZB|CB|341|75|2027|right|186|||44,32,39,50,48,55,50,53|48|1|0|0
Attila Mocsi|2000-05-29|26|HUN|CB|341|2000|2026|right|183|||66,45,66,57,76,71,69,62|71|0|0|0
Tayyip Talha Sanuç|1999-12-17|27|TUR|CB|341|1500|2026|right|188|||58,36,57,58,78,61,72,58|69|0|0|0
Moussa Diakité|2003-11-04|23|MLI|CM|341|50|2028|left|189|63||44,46,59,44,51,52,55,50|60|1|0|0
Valentin Mihăilă|2000-02-02|26|ROU|LW|341|3500|2028|right|178|||80,70,71,70,32,43,61,72|72|0|0|0
Dal Varešanović|2001-05-23|25|BIH|AM|341|1200|2026|right|177|||68,68,68,73,31,55,61,64|69|0|0|0
Ali Sowe|1994-06-14|32|GAM|ST|341|1500|2027|right|191|||66,76,68,65,31,83,79,68|73|0|0|0
Ibrahim Olawoyin|1997-12-01|29|NGA|CM|341|2200|2026|right|178|||63,71,76,69,65,56,68,73|71|0|0|0
Adedire Mebude|2004-05-28|22|SCO|RW|341|1500|2029|right|189|||65,58,66,65,34,49,50,62|73|0|0|0
Taylan Antalyalı|1995-01-08|31|TUR|DM|341|700|2026|right|180|||56,64,69,75,73,67,75,71|71|0|0|0
Zakaria Ariss|2004-02-28|22|MAR|LB|341|75|2027|left|170|||56,32,48,54,50,30,44,50|61|1|0|0
Qazim Laçi|1996-01-19|30|ALB|CM|341|2800|2027|right|175|||64,65,79,73,68,60,68,80|73|0|0|0
Siaka Bakayoko|2005-05-26|21|FRA|CB|341|75|2026|right|188|||40,14,42,36,54,45,50,38|63|1|0|0
Ahmed Kutucu|2000-03-01|26|TUR|LW|341|3000|2027|right|181|190||77,66,61,75,43,55,64,72|71|0|0|0
Gennaro Borrelli|2000-03-10|26|ITA|ST|341|3000|2028|right|194|66||76,71,54,71,34,86,75,73|73|0|0|0
Zafer Görgen|2000-06-21|26|TUR|GK|341|800|2026|right|188|||71,71,65,60,67,69,66,54|68|0|0|0
Taha Şahin|2000-10-22|26|TUR|RB|341|3000|2027|right|178|||78,60,67,71,67,69,71,78|71|0|0|0
Iustin Doicaru|2007-02-07|19|ROU|RW|341|100|2026|left|180|||56,47,48,56,15,28,40,49|71|0|0|0
Mithat Pala|2000-08-15|26|TUR|RB|341|3000|2026|right|172|||75,58,63,81,74,59,53,83|73|0|0|0
Can Bozdoğan|2001-04-05|25|GER|CM|341|2000|2028|left|172|||69,69,74,77,66,53,62,74|72|0|0|0
Yahia Fofana|2000-08-21|26|CIV|GK|341|5000|2027|right|194|||78,75,72,71,81,68,73,55|75|0|0|0
Mustafa Coşkun Tosun|2007-12-02|19|TUR|ST|341|75|2028|right|0|||48,51,37,40,16,44,40,42|64|1|0|0
Modibo Sagnan|1999-04-14|27|MLI|CB|341|2000|2027|left|187|||58,29,64,66,71,73,74,63|70|0|0|0
Yakup Ayan|2008-04-23|18|TUR|CB|341|75|2027|right|0|||43,20,37,36,49,47,46,43|62|1|0|0
Efe Doğan|2004-08-20|22|TUR|GK|341|150|2028|right|195|||54,54,57,49,51,54,50,40|66|0|0|0
Emrecan Bulut|2002-11-26|24|TUR|LW|341|600|2027|right|185|||69,57,56,64,19,39,47,61|68|0|0|0
Okan Kocuk|1995-07-27|31|TUR|GK|342|2000|2027|right|188|||79,74,76,73,76,74,76,60|76|0|0|0
Joe Mendes|2002-12-31|23|SWE|RB|342|2500|2029|right|177|||69,50,70,71,66,59,61,75|73|0|0|0
Igor Drapiński|2004-05-31|22|POL|CB|342|1500|2028|left|186|||57,27,54,48,69,62,63,56|69|0|0|0
Elliot Watt|2000-03-11|26|SCO|DM|342|2000|2026|right|175|||66,61,72,69,70,64,67,74|70|0|0|0
Celil Yüksel|1998-01-01|28|TUR|CM|342|800|2026|right|165|||65,60,72,73,60,46,57,70|67|0|0|0
Elayis Tavşan|2001-04-30|25|TUR|RW|342|1500|2029|left|183|||76,64,70,73,40,57,58,59|70|0|0|0
Samed Onur|2002-07-15|24|TUR|CM|342|700|2028|left|175|||62,68,64,67,60,49,51,63|65|0|0|0
Tanguy Coulibaly|2001-02-18|25|FRA|RW|342|1200|2027|left|178|||76,67,61,68,44,54,60,71|68|0|0|0
Emre Kılınç|1994-08-23|32|TUR|LW|342|1000|2027|left|174|||75,69,70,73,37,52,62,70|71|0|0|0
Efe Yiğit Üstün|2008-05-07|18|TUR|GK|342|125|2027|right|190|||49,48,45,39,44,45,44,28|64|1|0|0
Fatih Kaya|1999-11-13|27|TUR|ST|342|75|2026|right|183|||50,55,36,44,14,41,45,38|48|1|0|0
Jaurès Assoumou|2002-10-17|24|CIV|LW|342|2000|2029|right|182|||76,70,65,63,31,49,47,57|72|0|0|0
Strahinja Eraković|2001-01-22|25|SRB|CB|342|7000|2026|right|186|||57,35,72,55,78,71,85,68|74|0|0|0
Logi Tómasson|2000-09-13|26|ISL|LB|342|3000|2028|left|188|||73,50,71,68,69,70,69,80|71|0|0|0
Mohamed Bayo|1998-06-04|28|GUI|ST|342|4500|2026|right|188|||73,78,61,69,37,81,73,61|74|0|0|0
Oskar Øhlenschlæger|2004-04-19|22|DEN|RW|342|2300|2028|right|184|||68,60,60,68,30,46,52,64|75|0|0|0
Yalçın Kayan|1999-01-30|27|TUR|CM|342|1000|2027|left|180|||62,58,73,69,65,55,64,71|68|0|0|0
Yunus Emre Çift|2003-09-01|23|TUR|CB|342|600|2026|right|185|||50,33,54,52,68,67,57,55|69|0|0|0
Enes Albak|2005-05-16|21|TUR|LB|342|150|2026|left|175|||54,29,46,53,54,43,48,60|63|0|0|0
Bilal Bayazıt|1999-04-08|27|TUR|GK|342|1800|2029|right|185|||74,70,75,60,65,69,70,51|71|0|0|0
Mustafa Tan|2001-06-14|25|TUR|RB|342|50|2028|right|175|||58,30,45,45,47,40,37,46|49|1|0|0
Saikuba Jarju|2007-12-09|19|GAM|LW|342|75|2028|right|180|||49,45,47,45,16,26,33,51|64|1|0|0
Gabriele Guarino|1996-10-05|30|ITA|CB|342|75|2028|right|193|||47,24,40,34,55,56,53,50|52|1|0|0
Anto Sekongo|2004-06-13|22|MLI|AM|342|75|2028|right|178|||55,52,48,54,22,26,34,44|61|1|0|0
Afonso Sousa|2000-05-03|26|POR|AM|342|2500|2029|right|174|||77,73,70,71,53,49,53,78|71|0|0|0
Bedirhan Çetin|2006-06-29|20|TUR|CB|342|100|2029|right|182|||49,20,46,35,56,53,49,55|64|0|0|0
Julián Cuesta|1991-03-28|35|ESP|GK|343|200|2026|right|195|||71,69,63,60,77,72,63,46|69|0|0|0
Kenneth Paal|1997-06-24|29|SUR|LB|343|2000|2027|left|164|||76,49,72,73,68,54,60,75|70|0|0|0
Ömer Faruk Beyaz|2003-08-29|23|TUR|AM|343|400|2026|left|171|||67,57,59,62,35,41,45,56|66|0|0|0
Soner Dikmen|1993-09-01|33|TUR|CM|343|700|2027|right|179|||53,55,83,72,65,57,70,66|70|0|0|0
Bünyamin Balcı|2000-05-31|26|TUR|RB|343|2000|2026|right|180|||72,50,64,73,68,62,76,79|70|0|0|0
Nuno da Costa|1991-02-10|35|CPV|ST|343|400|2026|right|184|||67,71,62,69,22,77,68,65|70|0|0|0
Güray Vural|1988-06-11|38|TUR|LB|343|225|2028|left|177|||66,48,76,67,69,58,64,66|68|0|0|0
Ufuk Akyol|1997-08-27|29|TUR|DM|343|400|2027|right|180|||48,62,69,60,62,58,68,73|65|0|0|0
Erdoğan Yeşilyurt|1993-11-06|33|TUR|RB|343|300|2027|right|175|||63,47,70,67,71,52,58,72|67|0|0|0
Samet Yalçın|1994-03-03|32|TUR|CM|343|200|2026|right|180|||62,60,70,72,58,60,75,68|67|0|0|0
Samet Karakoç|2002-10-22|24|TUR|LB|343|500|2027|left|185|||65,45,66,62,61,64,70,66|66|0|0|0
Yakub İlçin|2009-03-24|17|TUR|CM|343|300|2026|right|0|||55,46,52,62,48,38,46,55|78|0|0|0
Abdullah Yiğiter|2000-02-20|26|TUR|GK|343|250|2026|right|189|||66,66,65,64,58,62,66,36|64|0|0|0
Sander van de Streek|1993-03-24|33|NED|AM|343|500|2026|right|180|||57,65,80,75,33,55,62,67|71|0|0|0
Ahmet Sağat|1996-05-27|30|TUR|ST|343|200|2028|right|187|||66,68,52,65,27,66,62,60|65|0|0|0
Mert Yılmaz|1999-03-08|27|TUR|RB|343|275|2026|right|174|||66,45,58,62,64,60,55,69|63|0|0|0
Jesper Ceesay|2001-10-20|25|GAM|DM|343|1500|2027|right|192|||62,58,70,59,70,70,68,77|69|0|0|0
Arif Kocaman|2003-09-14|23|TUR|CB|343|1800|2029|left|184|||53,30,58,56,70,62,75,67|68|0|0|0
Doğukan Sinik|1999-01-21|27|TUR|LW|343|1000|2026|right|180|||70,70,61,71,33,45,55,64|68|0|0|0
Dario Šarić|1997-05-30|29|BIH|CM|343|700|2026|right|180|||64,56,72,68,61,55,69,75|68|0|0|0
Veysel Sarı|1988-07-25|38|TUR|CB|343|100|2028|right|184|||39,38,62,44,73,67,70,54|66|0|0|0
Kağan Arıcan|2006-03-10|20|TUR|GK|343|100|2027|right|190|||52,59,55,43,46,52,49,29|66|0|0|0
Jemal Tabidze|1996-03-18|30|GEO|CB|344|1000|2026|left|187|||60,39,72,61,76,67,65,70|71|0|0|0
Semih Güler|1994-11-30|32|TUR|CB|344|800|2027|right|184|||56,41,69,61,74,74,69,66|71|0|0|0
Murat Akpınar|1999-01-24|27|TUR|CM|344|250|2027|right|170|||63,60,69,62,55,45,55,69|63|1|0|0
Sinan Kurt|1995-03-02|31|TUR|CM|344|275|2028|right|178|||64,59,69,70,54,50,61,66|65|1|0|0
Florent Hasani|1997-03-30|29|KOS|ST|344|275|2026|left|183|||66,67,58,67,24,57,58,62|64|1|0|0
Benhur Keser|1996-10-29|30|TUR|RW|344|700|2027|right|185|||74,65,69,68,39,58,62,64|69|0|0|0
Hasan Kaan Yalçı|2007-07-03|19|TUR|GK|344|475|2028|right|190|||65,51,61,49,61,61,55,37|76|1|0|0
Muhammed Eren Arıkan|2005-08-28|21|TUR|RB|344|2400|2028|right|188|||61,42,69,58,64,60,67,73|75|1|0|0
Deniz Dönmezer|2008-09-21|18|TUR|GK|344|1000|2027|right|190|||57,59,60,47,63,51,57,45|72|0|0|0
Mert Göçkan|2004-11-03|22|TUR|LB|344|2000|2026|left|177|||72,39,65,57,65,53,54,70|76|1|0|0
Joshua Brenet|1994-03-20|32|CUW|RB|344|1000|2026|right|181|||72,50,71,75,78,64,67,69|73|0|0|0
Denis Radu|2003-03-25|23|ROU|RW|344|800|2026|left|176|||70,60,62,62,30,39,47,57|69|0|0|0
Daniel Moreno|1995-01-17|31|COL|LW|344|275|2028|right|180|||67,58,63,71,37,51,66,67|66|1|0|0
Mamadi Camará|2003-12-31|22|GNB|AM|344|1200|2026|right|174|||62,60,64,62,25,38,41,70|71|1|0|0
Aras Çelik|2010-01-22|16|TUR|CB|344|1600|2028|right|0|||51,25,44,51,59,60,59,53|79|1|0|0
Gökhan Değirmenci|1989-03-21|37|TUR|GK|344|50|2027|right|185|||71,66,65,55,64,62,58,46|66|0|0|0
Görkem Sağlam|1998-04-11|28|TUR|CM|344|800|2026|right|178|||64,59,69,72,64,56,65,73|68|0|0|0
Oğulcan Çağlayan|1996-03-22|30|TUR|RW|344|500|2026|right|188|||78,61,60,64,31,55,51,70|66|0|0|0
Cenk Şen|2005-10-03|21|TUR|LB|344|2000|2026|left|183|||65,40,63,69,60,59,60,69|76|1|0|0
Marco Dulca|1999-05-11|27|ROU|DM|344|400|2026|right|184|||47,51,66,62,67,54,56,67|63|0|0|0
Taulant Seferi|1996-11-15|30|ALB|ST|344|2500|2026|right|177|||80,73,65,75,28,70,74,66|74|0|0|0
Talha Sarıarslan|2004-09-18|22|TUR|ST|344|1200|2026|right|183|||60,67,53,63,18,55,55,48|74|1|0|0
Marco Silvestri|1991-03-02|35|ITA|GK|345|500|2026|right|191|||72,76,67,63,75,75,73,60|71|0|0|0
Atınç Nukan|1993-07-20|33|TUR|CB|345|200|2028|left|196|||41,36,60,50,69,74,63,52|65|1|0|0
Davide Biraschi|1994-07-02|32|ITA|CB|345|400|2027|right|182|||53,38,67,60,71,73,69,62|69|0|0|0
Emre Akbaba|1992-10-04|34|TUR|AM|345|400|2028|left|180|||74,69,69,69,32,44,61,64|68|0|0|0
Robin Yalçın|1994-01-25|32|GER|CB|345|600|2026|right|185|||58,34,62,54,71,72,69,69|68|0|0|0
Barış Kalaycı|2005-08-30|21|TUR|LW|345|1800|2028|right|175|||68,55,56,64,27,42,45,58|75|0|0|0
Dorukhan Toköz|1996-05-21|30|TUR|DM|345|700|2026|right|180|||55,56,71,67,63,77,78,72|68|0|0|0
Cenk Tosun|1991-06-07|35|TUR|ST|345|300|2028|right|183|||65,73,57,66,23,66,61,61|68|0|0|0
Daniele Verde|1996-06-20|30|ITA|RW|345|700|2027|left|168|||77,64,68,64,33,40,48,67|67|0|0|0
Tiago Çukur|2002-11-30|24|TUR|ST|345|600|2027|right|196|||57,61,52,62,20,72,75,58|69|0|0|0
Marius Trésor Doh|2003-12-17|23|CIV|DM|345|800|2026|right|177|||55,49,69,60,62,65,67,56|70|1|0|0
Tarık Buğra Kalpaklı|2009-04-06|17|TUR|RW|345|400|2027|right|0|||56,45,58,57,15,31,33,54|76|0|0|0
Yaya Onogo|2007-12-19|19|CIV|DM|345|1600|2027|right|189|||45,34,62,59,57,61,64,61|79|1|0|0
Manolis Siopis|1994-05-14|32|GRE|DM|345|1200|2026|right|168|||60,61,69,68,82,61,71,64|72|0|0|0
Candan Başkale|2001-06-05|25|TUR|CM|345|350|2028|right|0|||58,53,63,62,54,42,56,66|60|1|0|0
Ramazan Civelek|1996-01-22|30|TUR|RB|345|700|2026|right|172|||76,46,69,73,66,61,61,70|69|0|0|0
Batuhan Şen|1999-02-03|27|TUR|GK|345|200|2028|right|194|||65,63,69,56,70,63,51,53|65|0|0|0
Muhammed Sarıkaya|2002-01-03|24|TUR|RB|345|475|2028|right|182|||66,43,60,69,66,43,55,62|63|1|0|0
Anıl Yiğit Çınar|2003-07-10|23|TUR|CB|345|500|2026|left|193|||51,36,47,52,62,69,66,60|74|0|0|0
Çağtay Kurukalıp|2002-02-24|24|TUR|LB|345|600|2026|left|172|||70,49,58,64,62,55,57,70|64|0|0|0
Aleksandar Pešić|1992-05-21|34|SRB|ST|345|150|2028|right|190|||60,62,59,59,17,67,69,62|62|1|0|0
Berke Can Evli|2009-05-29|17|TUR|GK|345|250|2026|right|190|||59,49,58,53,55,53,50,33|74|1|0|0
Quan Văn Chuẩn|2001-01-07|25|VIE|GK|346|100|2026|left|181|||66,71,63,64,61,59,63,43|71|1|0|0
Đỗ Duy Mạnh|1996-09-29|30|VIE|CB|346|175|2027|right|180|||48,40,60,64,72,65,70,62|67|1|0|0
Lê Văn Hà|2004-07-01|22|VIE|CB|346|525|2028|right|184|||46,29,54,53,69,60,65,55|72|1|0|0
Nguyễn Văn Hoàng|1995-02-17|31|VIE|GK|346|25|2029|right|187|||65,68,57,55,57,62,60,35|62|1|0|0
Kevin Felida|1999-11-11|27|CUW|DM|346|350|2026|right|174|||63,56,69,64,72,60,74,59|68|1|0|0
Phạm Xuân Mạnh|1996-02-09|30|VIE|RB|346|125|2026|right|175|||65,41,63,66,68,52,57,59|64|1|0|0
Nguyễn Văn Trường|2003-09-10|23|VIE|AM|346|275|2026|left|182|||63,62,65,62,31,43,51,55|69|1|0|0
Aymeric Faurand-Tournaire|2004-04-14|22|FRA|ST|346|1400|2027|right|181|||65,71,61,66,23,59,72,62|77|1|0|0
Nguyễn Văn Quyết|1991-07-01|35|VIE|LW|346|100|2026|left|172|||65,62,64,75,35,31,45,57|66|1|0|0
Đỗ Hoàng Hên|1994-05-16|32|VIE|AM|346|275|2028|left|181|||62,67,73,74,46,43,64,70|70|1|0|0
Nguyễn Hai Long|2000-08-27|26|VIE|RW|346|325|2028|right|168|||73,63,64,69,36,39,56,71|69|1|0|0
Phạm Đức Huy|1995-01-20|31|VIE|DM|346|75|2028|right|173|||61,55,63,66,61,56,64,66|62|1|0|0
Nguyễn Thành Chung|1997-09-08|29|VIE|CB|346|250|2029|right|181|||63,42,59,61,68,70,70,68|68|1|0|0
Hồ Thanh Minh|2000-02-07|26|VIE|RW|346|100|2026|right|173|||77,57,58,63,32,33,45,60|63|1|0|0
Bùi Ngọc Long|2001-10-06|25|VIE|LW|346|100|2027|left|163|||70,51,69,65,23,29,47,61|63|1|0|0
Nguyễn Công Nhật|1993-05-12|33|VIE|LB|346|75|2026|left|173|354||67,41,56,62,64,52,61,61|62|1|0|0
Nguyễn Văn Tùng|2001-06-02|25|VIE|ST|346|100|2026|right|180|||60,63,58,67,20,59,73,63|63|1|0|0
Chu Ngọc Nguyễn Lực|2009-07-28|17|VIE|AM|346|525|2027|right|174|||54,51,58,63,25,39,34,48|78|1|0|0
Nguyễn Đức Anh|2003-05-16|23|VIE|CB|346|275|2026|right|175|||56,29,58,52,68,57,57,63|68|1|0|0
Nguyễn Anh Tiệp|2006-02-02|20|VIE|CB|346|275|2026|right|183|||47,25,52,55,64,54,51,51|75|1|0|0
Adriel|1997-05-22|29|BRA|CB|346|175|2028|right|184|||68,41,57,51,73,60,62,64|66|1|0|0
Yuval Sade|2000-05-10|26|ISR|DM|346|175|2027|right|185|||53,57,65,61,69,59,65,68|65|1|0|0
Cyrus Christie|1992-09-30|34|IRL|RB|346|200|2026|right|188|||59,56,75,70,77,64,69,67|70|1|0|0
Phạm Đình Hải|2001-03-24|25|VIE|GK|346|75|2026|right|0|||66,55,59,47,61,63,58,40|61|1|0|0
Đỗ Hùng Dũng|1993-09-08|33|VIE|CM|346|100|2026|left|170|||58,61,68,67,60,39,54,74|65|1|0|0
Andrew Jung|1997-10-08|29|FRA|ST|346|250|2026|right|192|||68,68,67,65,27,60,72,69|67|1|0|0
Nguyễn Filip|1992-09-14|34|VIE|GK|347|100|2028|right|192|||70,72,70,66,64,65,65,51|69|1|0|0
Phan Ngọc Tín|2006-03-25|20|VIE|CB|347|525|2028|right|0|||49,26,52,52,63,52,58,54|78|1|0|0
Đoàn Văn Hậu|1999-04-19|27|VIE|LB|347|250|2026|left|185|||69,51,61,66,65,65,63,75|68|1|0|0
Stefan Mauk|1995-10-12|31|AUS|AM|347|125|2027|right|174|||69,61,68,72,36,39,46,58|66|1|0|0
Cao Pendant Quang Vinh|1997-02-09|29|VIE|LB|347|275|2027|left|177|||73,53,61,68,71,57,59,69|69|1|0|0
David Henen|1996-04-19|30|TGO|LW|347|250|2027|right|185|||73,67,63,69,34,53,60,62|68|1|0|0
Nguyễn Đình Bắc|2004-08-19|22|VIE|LW|347|1750|2026|right|179|||78,64,62,69,28,49,56,65|76|1|0|0
Léo Artur|1995-03-23|31|BRA|AM|347|275|2028|right|177|||72,63,76,72,37,46,61,69|70|1|0|0
Lê Phạm Thành Long|1996-06-05|30|VIE|DM|347|125|2028|right|165|||58,55,61,65,69,56,65,71|66|1|0|0
Hoàng Văn Toản|2001-04-01|25|VIE|DM|347|100|2028|right|175|||63,51,60,63,67,57,58,71|63|1|0|0
Damià Sabater|1996-02-03|30|ESP|CM|347|275|2026|right|177|||65,53,72,71,69,56,68,74|69|1|0|0
Bùi Xuân Thịnh|2001-04-05|25|VIE|CM|347|150|2027|right|187|||53,54,63,60,54,52,65,66|60|1|0|0
Vũ Văn Thanh|1996-04-14|30|VIE|RB|347|175|2027|right|173|||64,41,63,70,71,59,63,70|67|1|0|0
Đinh Thanh Bình|1998-03-19|28|VIE|ST|347|100|2026|right|177|||67,68,53,55,18,54,62,58|63|1|0|0
Nguyễn Quang Hải|1997-04-12|29|VIE|AM|347|350|2026|left|168|||68,64,75,71,37,45,57,63|70|1|0|0
Trần Đình Trọng|1997-04-25|29|VIE|CB|347|100|2028|right|175|||49,40,56,50,73,55,60,46|63|1|0|0
Vũ Thành Vinh|2005-03-10|21|VIE|GK|347|175|2029|left|180|||68,65,60,57,56,56,64,36|72|1|0|0
Hà Văn Phương|2001-01-07|25|VIE|RW|347|175|2026|right|170|||73,56,59,73,29,31,41,62|65|1|0|0
Y Êli Niê|2001-01-08|25|VIE|GK|347|100|2026|right|180|||69,56,64,54,61,55,63,47|63|1|0|0
Nguyễn Adou Leygley Minh|1997-09-09|29|VIE|CB|347|150|2026|right|178|||58,36,58,46,61,60,65,56|60|1|0|0
Frans Putros|1993-07-14|33|IRQ|CB|347|250|2028|right|181|||53,45,64,54,78,71,71,63|71|1|0|0
Bùi Hoàng Việt Anh|1999-01-01|27|VIE|CB|347|275|2027|right|184|||62,39,58,55,70,64,73,65|69|1|0|0
Alan Grafite|1998-02-08|28|BRA|ST|347|700|2027|right|189|||66,70,69,66,30,72,79,68|70|1|0|0
Lê Văn Đô|2001-08-07|25|VIE|RW|347|150|2027|right|173|||73,59,60,61,29,35,43,48|69|1|0|0
Brayan Perea|1993-02-25|33|COL|ST|347|150|2028|right|189|||66,77,55,65,25,57,64,59|68|1|0|0
Kevin Pham Ba|1994-02-03|32|FRA|RB|347|200|2027|right|181|||68,52,71,64,69,66,69,79|69|1|0|0
Lawrence Caruso|2004-09-15|22|AUS|GK|348|700|2027|left|184|||70,73,66,62,63,67,57,46|74|1|0|0
Nguyễn Thanh Bình|2000-11-02|26|VIE|CB|348|175|2026|right|183|||61,37,62,52,67,59,73,66|69|1|0|0
Bùi Tiến Dũng|1995-10-02|31|VIE|CB|348|125|2026|right|176|||66,34,56,57,73,57,65,67|66|1|0|0
André Luiz|2002-02-23|24|BRA|RW|348|525|2029|left|187|||76,64,57,69,30,50,56,58|73|1|0|0
Trần Danh Trung|2000-10-03|26|VIE|RW|348|75|2027|right|176|||70,56,49,69,26,32,43,61|62|1|0|0
Wesley Natã|1995-04-18|31|BRA|LW|348|125|2028|left|183|||72,62,63,67,38,50,60,62|66|1|0|0
Nguyễn Hữu Thắng|2000-05-19|26|VIE|AM|348|75|2027|right|168|||69,53,65,67,37,46,48,58|62|1|0|0
Ribamar|1997-05-21|29|BRA|ST|348|175|2027|right|184|||67,67,60,65,28,69,69,61|66|1|0|0
Hernandes Rodrigues|1999-09-02|27|BRA|LW|348|100|2026|right|183|||64,60,61,67,32,52,59,64|63|1|0|0
Khuất Văn Khang|2003-05-11|23|VIE|LW|348|525|2027|left|168|||74,59,60,68,25,32,49,62|73|1|0|0
Phan Tuấn Tài|2001-01-07|25|VIE|LB|348|200|2026|left|176|||71,41,60,71,67,52,55,70|70|1|0|0
Rimario Gordon|2001-12-17|25|JAM|ST|348|275|2027|right|180|||74,66,57,67,28,67,64,65|67|1|0|0
Paulinho Curuá|1997-05-11|29|BRA|DM|348|175|2029|right|185|||61,56,65,66,64,70,73,71|66|1|0|0
Lucas Alves|1992-07-22|34|BRA|CB|348|150|2026|right|193|||42,37,62,50,73,75,69,48|68|1|0|0
Phạm Trung Hiếu|1998-09-22|28|VIE|RB|348|75|2028|right|170|||71,43,52,68,62,48,50,64|62|1|0|0
Đinh Viết Tú|1992-08-16|34|VIE|RB|348|75|2027|right|180|||65,43,65,58,59,62,61,72|62|1|0|0
Đinh Xuân Tiến|2003-01-10|23|VIE|AM|348|200|2029|right|171|||65,60,63,63,33,32,47,62|74|1|0|0
Đào Văn Nam|1996-05-10|30|VIE|CB|348|150|2029|right|181|||52,34,48,47,68,57,58,57|60|1|0|0
Nhâm Mạnh Dũng|2000-04-12|26|VIE|ST|348|150|2027|right|178|||66,64,57,58,25,70,68,65|64|1|0|0
Nguyễn Văn Việt|2002-07-12|24|VIE|GK|348|100|2029|right|181|353||70,63,65,54,46,57,63,36|65|1|0|0
Phí Minh Long|1995-02-11|31|VIE|GK|348|25|2027|right|180|||64,59,66,54,50,52,60,35|60|1|0|0
Doãn Ngọc Tân|1994-08-15|32|VIE|DM|348|100|2029|right|169|||56,45,70,56,67,60,67,65|65|1|0|0
Damian Vu Thanh|2003-08-25|23|POL|CM|348|525|2027|right|183|||60,61,68,68,58,49,64,69|76|1|0|0
Lê Quốc Nhật Nam|2001-03-23|25|VIE|CM|348|150|2026|right|166|||55,58,67,68,53,39,50,64|62|1|0|0
Júnior Brandão|1995-01-07|31|BRA|ST|348|175|2026|right|187|||70,72,56,67,28,64,69,57|68|1|0|0
Triệu Việt Hưng|1997-01-19|29|VIE|LB|348|125|2028|left|171|||67,45,64,64,66,56,55,64|64|1|0|0
Lenn-Minh Tran|2007-03-13|19|BEL|RB|349|1400|2028|left|169|||64,41,51,65,61,54,64,64|78|1|0|0
Lê Khả Đức|2005-11-21|21|VIE|LB|349|275|2028|left|184|||60,42,62,57,52,58,59,62|67|1|0|0
Dirk Abels|1997-06-13|29|NED|CB|349|50|2027|right|186|||44,27,52,46,70,57,61,56|61|1|0|0
Đinh Quang Kiệt|2007-07-16|19|VIE|CB|349|425|2029|right|195|||35,26,43,43,60,62,63,53|76|1|0|0
Đặng Văn Trâm|1995-01-02|31|VIE|AM|349|150|2029|right|168|||58,60,63,60,30,34,41,55|59|1|0|0
Olaha Mạnh Đức|1997-07-04|29|VIE|RW|349|150|2028|left|186|||63,57,53,61,26,45,56,56|59|1|0|0
Juanjo Narváez|1995-02-12|31|COL|ST|349|100|2028|right|180|||59,64,51,66,30,66,69,60|63|1|0|0
Jason Cummings|1995-08-01|31|AUS|ST|349|125|2028|left|178|||66,67,60,58,20,68,64,58|65|1|0|0
Aldaír Ferreira|1998-03-26|28|ANG|DM|349|200|2029|left|175|||56,55,65,58,70,60,66,72|66|1|0|0
Nguyễn Phi Hoàng|2003-03-27|23|VIE|LW|349|275|2028|left|172|||68,51,59,67,25,41,44,67|72|1|0|0
Léo Gomes|1997-04-30|29|BRA|CM|349|175|2026|right|181|||64,56,69,72,61,52,57,70|66|1|0|0
Khổng Minh Gia Bảo|2000-07-26|26|VIE|CB|349|100|2026|right|175|||57,25,48,48,66,52,54,43|58|1|0|0
Võ Minh Trọng|2001-10-24|25|VIE|LB|349|200|2027|left|170|||67,47,63,56,62,54,54,59|61|1|0|0
Nguyễn Thái Quốc Cường|2004-03-06|22|VIE|CM|349|700|2028|right|173|||54,65,69,68,59,44,56,63|76|1|0|0
Phan Văn Đức|1996-04-11|30|VIE|RW|349|75|2028|right|173|||70,51,56,67,34,41,45,64|62|1|0|0
Nguyễn Tiến Linh|1997-10-20|29|VIE|ST|349|275|2028|right|181|||70,73,62,65,24,57,69,54|69|1|0|0
Ngô Đăng Khoa|2006-06-30|20|VIE|LW|349|875|2026|left|165|||65,55,59,66,28,39,34,55|78|1|0|0
Nguyễn Nhật Minh|2003-07-27|23|VIE|CB|349|200|2026|left|175|||47,33,55,48,63,62,68,55|65|1|0|0
Trần Hoàng Phúc|2001-04-28|25|VIE|CB|349|150|2026|right|181|||71,35,56,49,67,52,64,61|62|1|0|0
Phan Văn Biểu|2001-07-04|25|VIE|GK|349|50|2028|right|187|||63,59,56,53,52,54,57,42|59|1|0|0
Williams Minh Hoàng|2007-04-02|19|VIE|ST|349|425|2029|left|190|||60,58,47,53,16,59,65,58|77|1|0|0
Lê Quang Hùng|1992-04-07|34|VIE|RB|349|75|2027|left|165|||61,39,57,64,56,44,58,60|58|1|0|0
Nguyễn Đức Phú|2003-01-13|23|VIE|DM|349|525|2029|right|170|||55,53,66,62,66,59,66,75|75|1|0|0
Hoa Xuân Tín|2003-10-23|23|VIE|GK|349|100|2029|right|191|||58,53,63,49,63,57,49,42|64|1|0|0
Arthur Yamga|1996-09-07|30|FRA|RB|349|125|2027|right|187|||62,48,65,58,69,62,56,68|64|1|0|0
Lê Giang Patrik|1992-09-08|34|VIE|GK|349|25|2027|right|188|||61,56,62,59,60,56,56,34|60|1|0|0
Đàm Tiến Dũng|1996-01-10|30|VIE|LB|350|125|2026|left|174|||70,43,62,68,65,54,57,58|64|1|0|0
Đặng Văn Tới|1999-01-20|27|VIE|CB|350|75|2027|right|178|||52,34,58,49,69,57,55,56|61|1|0|0
A Mít|1997-07-27|29|VIE|LW|350|125|2028|left|167|||69,61,63,66,32,36,46,65|64|1|0|0
Nguyễn Phong Hồng Duy|1996-06-13|30|VIE|LB|350|125|2028|left|168|||67,53,58,62,66,53,65,67|64|1|0|0
Ezequiel|1998-03-09|28|BRA|ST|350|325|2027|right|167|||67,68,55,68,28,68,64,69|67|1|0|0
Nguyễn Văn Toàn|1996-04-12|30|VIE|ST|350|150|2026|left|171|||77,68,59,69,29,52,58,56|66|1|0|0
Caio César|1995-07-27|31|BRA|CM|350|125|2027|right|193|||55,54,74,60,58,59,67,71|65|1|0|0
Nguyễn Tuấn Anh|1995-05-16|31|VIE|DM|350|50|2027|right|175|||55,48,68,57,63,50,54,60|61|1|0|0
Trần Văn Kiên|1996-05-13|30|VIE|RB|350|50|2026|left|168|||67,49,56,63,60,51,53,66|61|1|0|0
Nguyễn Văn Vĩ|1998-02-12|28|VIE|LB|350|175|2028|left|170|||71,40,63,66,64,57,60,67|66|1|0|0
Trần Văn Đạt|2000-12-26|26|VIE|AM|350|150|2028|right|175|||67,57,66,71,30,41,49,58|64|1|0|0
Tyler Crawford|2004-03-09|22|CAN|LB|350|1050|2026|left|173|||69,41,66,61,72,50,61,64|72|1|0|0
Trần Mạnh Quỳnh|2001-01-18|25|VIE|RW|350|150|2027|left|170|||72,59,57,63,30,41,44,52|62|1|0|0
Trần Nguyên Mạnh|1991-12-20|35|VIE|GK|350|25|2027|right|178|||62,61,61,61,54,59,55,42|60|1|0|0
Trần Ngọc Sơn|2003-01-27|23|VIE|LW|350|425|2026|right|175|||71,60,65,61,30,46,52,68|70|1|0|0
Tô Văn Vũ|1993-10-20|33|VIE|RW|350|100|2027|right|171|||69,56,64,67,25,40,45,55|63|1|0|0
Nguyễn Công Sơn|2005-02-07|21|VIE|AM|350|425|2028|right|175|||66,57,56,63,32,38,49,59|72|1|0|0
Lâm Ti Phông|1996-02-01|30|VIE|RW|350|125|2028|right|170|||73,64,62,60,42,37,55,59|64|1|0|0
Trịnh Xuân Hoàng|2000-11-06|26|VIE|GK|350|50|2029|right|184|||66,67,61,51,61,60,52,37|63|1|0|0
Rômulo|1996-01-10|30|BRA|DM|350|275|2026|right|182|||50,57,74,59,68,71,73,76|69|1|0|0
Van-Alessandro Nguyen Skyriotis|2003-03-18|23|AUT|CM|350|875|2027|right|174|||74,62,68,71,59,50,62,72|74|1|0|0
Trần Liêm Điều|2001-02-19|25|VIE|GK|350|75|2026|right|185|||61,68,54,62,58,57,59,43|61|1|0|0
Lý Công Hoàng Anh|1999-09-01|27|VIE|CM|350|100|2026|right|168|||58,53,69,66,61,51,58,60|63|1|0|0
Phạm Tuấn Hải|1998-05-19|28|VIE|LW|350|325|2026|right|172|||73,62,60,72,23,35,48,68|68|1|0|0
Félix Eboa Eboa|1997-04-19|29|CMR|CB|350|150|2028|right|186|||62,35,56,53,71,57,69,62|65|1|0|0
Giáp Tuấn Dương|2002-09-07|24|VIE|CB|350|200|2027|right|176|||56,28,50,48,64,59,68,57|69|1|0|0
Đặng Văn Lâm|1993-08-13|33|VIE|GK|351|50|2027|left|188|||65,67,74,61,62,65,62,45|67|1|0|0
Hoàng Thái Bình|1998-01-22|28|VIE|LB|351|100|2026|left|173|||66,42,54,59,64,62,68,73|63|1|0|0
Hồ Tấn Tài|1997-11-06|29|VIE|RB|351|150|2026|right|180|||69,47,59,69,61,67,69,72|66|1|0|0
Fred Friday|1995-05-20|31|NGA|ST|351|125|2028|right|187|||71,68,63,61,22,61,66,68|66|1|0|0
Đỗ Thanh Thịnh|1998-08-18|28|VIE|LB|351|75|2028|left|170|||67,50,62,61,63,49,49,64|62|1|0|0
Nguyễn Đức Chiến|1998-08-24|28|VIE|DM|351|100|2027|right|180|||57,53,61,61,65,64,69,64|63|1|0|0
Trần Thành Trung|2005-05-23|21|VIE|CM|351|525|2028|right|175|||59,52,63,66,50,49,59,66|74|1|0|0
Lucão do Break|1991-09-14|35|BRA|ST|351|100|2028|right|184|||57,72,56,70,26,65,67,47|66|1|0|0
Lê Văn Thuận|2006-07-15|20|VIE|LW|351|700|2027|right|176|||65,59,58,61,25,37,45,58|75|1|0|0
Nguyễn Đức Việt|2004-01-01|22|VIE|AM|351|525|2028|right|174|||64,59,66,64,34,40,50,59|73|1|0|0
Trần Bảo Toàn|2000-07-14|26|VIE|LW|351|75|2027|left|169|||70,60,54,63,24,31,44,63|62|1|0|0
Nguyễn Lê Phát|2007-01-12|19|VIE|RW|351|525|2027|left|175|||73,48,57,58,23,35,37,59|75|1|0|0
Lê Ngọc Bảo|1998-03-27|28|VIE|CB|351|75|2026|left|178|||46,31,53,49,71,55,59,54|62|1|0|0
Phạm Gia Hưng|2000-04-26|26|VIE|ST|351|100|2029|right|181|||56,68,59,64,22,60,63,67|63|1|0|0
Nguyễn Thái Sơn|2003-07-13|23|VIE|DM|351|425|2026|left|171|||54,57,65,66,66,54,68,64|72|1|0|0
Marciel|1995-03-08|31|BRA|CM|351|150|2029|left|186|||54,63,74,64,63,55,70,69|67|1|0|0
Nguyễn Ngọc Mỹ|2004-02-20|22|VIE|LW|351|275|2028|right|177|||67,56,51,66,25,40,41,58|67|1|0|0
Quàng Thế Tài|2003-12-08|23|VIE|GK|351|100|2026|right|195|||61,58,56,54,65,59,55,33|67|1|0|0
La Nguyễn Bảo Trung|2004-10-12|22|VIE|CM|351|275|2029|right|178|||56,52,65,70,54,38,57,55|71|1|0|0
Nguyễn Hoàng Đức|1998-01-11|28|VIE|CM|351|700|2026|left|184|||65,61,77,68,63,65,71,74|72|1|0|0
Nguyễn Quốc Khánh|2007-05-15|19|VIE|CB|351|700|2026|right|180|||48,26,49,53,62,57,58,52|73|1|0|0
Trương Tiến Anh|1999-04-25|27|VIE|RW|351|175|2027|right|168|||77,56,65,65,30,35,40,65|67|1|0|0
Dụng Quang Nho|2000-01-01|26|VIE|RB|351|100|2029|right|171|||72,40,52,63,65,48,52,65|63|1|0|0
Nguyễn Minh Đức|2003-01-25|23|VIE|GK|351|100|2027|right|188|||58,56,64,53,60,55,56,39|63|1|0|0
Nguyễn Tài Lộc|1994-04-14|32|VIE|AM|351|50|2028|right|188|||56,64,65,62,24,37,58,52|61|1|0|0
Lucas Turci|1996-08-23|30|BRA|CB|351|175|2027|left|192|||52,43,59,61,69,70,72,59|67|1|0|0
Huỳnh Trần Bảo Duy|2003-09-16|23|VIE|GK|352|75|2027|right|197|||59,56,59,45,64,48,49,31|63|1|0|0
Hà Châu Phi|2003-01-27|23|VIE|RB|352|175|2027|right|175|351||62,37,60,62,62,41,55,60|67|1|0|0
Nguyễn Quốc Quang Huy|2005-11-08|21|VIE|RB|352|50|2027|right|175|||57,39,48,56,55,42,46,55|65|1|0|0
Júlio César|1996-12-06|30|BRA|CB|352|125|2027|left|192|||49,39,59,49,63,76,70,53|64|1|0|0
Trần Thanh Sơn|1997-12-30|28|VIE|CM|352|100|2028|right|174|||55,52,61,60,45,38,46,62|56|1|0|0
Nguyễn Thanh Nhân|2000-10-25|26|VIE|LB|352|100|2028|left|168|||69,34,52,60,57,43,46,60|58|1|0|0
Matheus Lucas|2007-07-16|19|BRA|RW|352|425|2028|right|184|||61,53,55,56,14,44,39,52|72|1|0|0
Luann Augusto|2001-04-18|25|BRA|AM|352|150|2026|right|174|||60,59,62,62,25,35,39,54|59|1|0|0
Nguyễn Minh Tâm|2005-11-20|21|VIE|ST|352|50|2029|right|180|||54,57,38,47,16,44,57,47|63|1|0|0
Nguyễn Văn Triệu|2003-01-17|23|VIE|CB|352|100|2027|right|190|||47,21,49,43,60,59,54,46|65|1|0|0
Trần Gia Bảo|2008-01-03|18|VIE|LW|352|125|2026|left|180|||58,50,48,56,14,33,33,55|74|1|0|0
Phan Trí Dũng|2002-09-21|24|VIE|CM|352|100|2028|right|190|||41,51,60,52,51,52,57,68|62|1|0|0
Nguyễn Duy Tâm|2003-09-09|23|VIE|CB|352|75|2026|right|0|||44,33,46,41,58,55,65,49|65|1|0|0
Cao Hoàng Minh|2001-01-27|25|VIE|DM|352|25|2026|right|180|||53,45,53,53,52,54,52,57|55|1|0|0
Nguyễn Chí Hướng|2007-09-26|19|VIE|AM|352|25|2028|right|170|||55,45,52,53,28,21,16,49|68|1|0|0
Nay Di Đan|2005-01-14|21|VIE|CM|352|25|2026|right|180|351||55,39,54,53,46,37,51,58|61|1|0|0
Hoàng Vĩnh Nguyên|2002-02-03|24|VIE|CM|352|100|2028|right|170|||57,47,58,62,49,39,47,62|60|1|0|0
Trần Trung Kiên|2003-02-09|23|VIE|GK|352|175|2029|right|191|||61,63,68,58,61,63,63,41|73|1|0|0
Môi Sê|2005-10-20|21|VIE|DM|352|100|2028|right|169|||39,43,46,51,61,50,62,57|67|1|0|0
Phan Nhật Thanh Long|2006-06-02|20|VIE|AM|352|100|2028|right|178|349||50,52,55,57,36,41,42,61|67|1|0|0
Nguyễn Hữu Anh Tài|1996-02-28|30|VIE|CB|352|75|2027|right|174|||50,28,51,49,62,56,58,51|58|1|0|0
Robson Reis|2000-05-21|26|BRA|CB|352|150|2028|right|195|||53,34,54,46,65,70,72,65|64|1|0|0
Võ Phước Bảo|2007-03-25|19|VIE|CM|352|25|2029|right|0|||49,42,55,49,39,40,41,53|66|1|0|0
Phan Du Học|2001-11-01|25|VIE|LB|352|100|2026|left|172|||67,35,57,61,50,48,42,58|58|1|0|0
Nguyễn Vũ Khang|2001-06-12|25|VIE|GK|352|50|2028|right|190|||59,59,52,43,59,56,51,38|58|1|0|0
Dụng Quang Vinh|2007-06-24|19|VIE|CB|352|25|2028|right|0|351||43,24,39,33,51,49,41,42|64|1|0|0
Cao Văn Bình|2005-01-08|21|VIE|GK|353|50|2027|right|183|||62,55,51,52,46,55,55,31|66|1|0|0
Roberto Cittadini|2003-03-06|23|ITA|LB|353|200|2026|left|178|||60,43,62,63,62,58,54,63|68|1|0|0
Joseph Onoja|1998-11-06|28|NGA|CM|353|75|2026|right|183|||52,58,64,66,61,56,55,67|62|1|0|0
Hồ Văn Cường|2003-01-15|23|VIE|RB|353|75|2027|right|167|||60,36,56,53,52,49,45,66|66|1|0|0
Nguyễn Xuân Bình|2005-01-02|21|VIE|DM|353|50|2028|right|190|||38,38,51,53,57,51,56,51|64|1|0|0
Phi-Long Tran|2004-03-26|22|FRA|LW|353|350|2028|right|178|||73,56,56,61,30,43,42,58|72|1|0|0
Lê Nguyên Hoàng|2005-02-14|21|VIE|CB|353|100|2027|right|178|||39,24,45,45,59,54,55,48|66|1|0|0
Nguyễn Quang Vinh|2005-01-27|21|VIE|AM|353|50|2028|right|174|||61,42,59,58,18,28,34,47|65|1|0|0
Trần Nam Hải|2004-02-05|22|VIE|CM|353|100|2026|right|183|||49,46,61,59,47,56,57,64|62|1|0|0
Lê Đình Long Vũ|2006-05-27|20|VIE|RW|353|75|2028|right|172|||59,55,52,51,20,33,38,53|68|1|0|0
Phan Bá Quyền|2002-02-17|24|VIE|DM|353|100|2027|right|175|||43,42,59,62,59,54,60,60|64|1|0|0
Lê Văn Quý|2004-12-05|22|VIE|CM|353|100|2026|left|0|||51,45,63,57,52,44,59,55|70|1|0|0
Phan Xuân Đại|2001-02-24|25|VIE|ST|353|50|2027|right|0|||60,57,43,46,14,57,61,49|57|1|0|0
Hoàng Minh Hợi|2007-12-27|18|VIE|CB|353|75|2029|right|0|||47,14,45,46,56,51,52,42|71|1|0|0
Trịnh Hoàng Cảnh|2004-11-05|22|VIE|CB|353|25|2027|right|187|||49,21,47,40,57,48,56,42|64|1|0|0
Nguyễn Bảo Ngọc|2005-07-26|21|VIE|GK|353|50|2027|right|192|||58,55,52,52,51,54,56,30|65|1|0|0
Đặng Văn Lắm|1999-12-06|27|VIE|AM|353|275|2027|right|170|||68,67,69,68,40,44,52,67|67|1|0|0
Trần Văn Đạt|2001-09-12|25|VIE|GK|353|50|2027|right|0|||61,46,58,47,59,60,49,33|58|1|0|0
Đặng Quang Tú|2006-11-11|20|VIE|CM|353|350|2026|left|175|||59,45,54,64,54,40,52,63|72|1|0|0
Nguyễn Văn Bách|2003-01-02|23|VIE|DM|353|100|2027|right|172|||47,41,57,60,61,49,59,59|67|1|0|0
Hồ Khắc Ngọc|1992-08-02|34|VIE|CM|353|50|2027|right|170|||53,51,54,56,54,37,50,66|55|1|0|0
Jairo Rodrigues|1992-12-31|33|BRA|CB|353|50|2028|left|190|||40,33,59,58,66,64,59,51|61|1|0|0
Hoàng Văn Khánh|1995-04-05|31|VIE|CB|353|75|2026|right|180|||58,22,56,45,61,50,62,50|58|1|0|0
Luizão|2003-02-19|23|BRA|CM|353|275|2026|right|184|||52,51,66,64,58,56,60,66|69|1|0|0
Bruno Paraíba|1994-07-20|32|BRA|ST|353|75|2027|right|189|||61,67,47,61,23,60,64,56|62|1|0|0
Abdel-Amine Tran|2005-11-21|21|FRA|AM|353|275|2028|right|174|||54,61,59,60,32,37,38,58|69|1|0|0
Trần Ngọc Hiệp|2002-02-18|24|VIE|RB|354|100|2028|right|180|||61,44,58,57,56,52,56,64|63|1|0|0
Matías Fracchia|1995-09-21|31|URU|CB|354|75|2026|right|188|||51,38,55,53,67,61,60,54|62|1|0|0
Yvo Calleros|1998-03-14|28|URU|DM|354|50|2027|right|181|||57,50,69,55,59,60,64,57|61|1|0|0
Quế Ngọc Hải|1993-05-15|33|VIE|CB|354|100|2026|right|180|||52,34,58,55,67,71,61,57|64|1|0|0
Ivan Šaponjić|1997-08-02|29|SRB|ST|354|150|2027|right|190|||66,67,57,60,32,69,65,61|65|1|0|0
Kalvin Luong|2001-07-16|25|FRA|CM|354|150|2029|right|0|350||54,56,63,58,55,44,56,63|59|1|0|0
Phan Văn Long|1996-06-01|30|VIE|RW|354|100|2029|right|178|||63,51,58,57,27,44,41,52|57|1|0|0
Trần Văn Hòa|2005-05-05|21|VIE|CM|354|25|2026|right|180|||49,40,56,56,42,41,52,54|63|1|0|0
Phạm Văn Hữu|2001-06-03|25|VIE|LW|354|100|2027|left|165|||60,54,54,59,19,37,43,54|58|1|0|0
Võ Hữu Việt Hoàng|2001-06-19|25|VIE|LB|354|100|2026|left|178|||57,34,53,52,59,50,48,64|58|1|0|0
Phạm Đình Duy|2002-04-02|24|VIE|RW|354|100|2027|right|174|||59,51,46,67,28,38,41,57|58|1|0|0
Joel López Pissano|1997-01-06|29|ARG|AM|354|100|2028|right|180|||60,63,64,66,41,47,53,57|63|1|0|0
Lương Duy Cương|2001-11-07|25|VIE|CB|354|100|2028|right|182|||53,25,50,45,65,45,56,51|59|1|0|0
Nguyễn Hồng Phúc|2003-05-31|23|VIE|CB|354|175|2026|right|178|||52,35,51,53,60,64,66,60|71|1|0|0
Trần Trương Gia Phúc|2001-08-26|25|VIE|ST|354|100|2026|right|0|||53,60,41,54,14,55,57,52|58|1|0|0
Võ Huy Toàn|1993-03-15|33|VIE|LW|354|50|2027|right|173|||61,49,49,57,29,41,45,58|55|1|0|0
Bryan Ly|2002-12-13|24|IRL|AM|354|100|2027|right|185|||60,55,58,63,32,44,56,52|58|1|0|0
Võ Nguyên Hoàng|2002-02-07|24|VIE|ST|354|50|2029|right|180|||59,58,45,48,26,60,53,48|60|1|0|0
Lê Văn Quang Duyệt|2001-12-26|25|VIE|CM|354|50|2028|right|176|||55,48,57,60,49,42,42,61|57|1|0|0
Đỗ Sỹ Huy|1998-04-16|28|VIE|GK|354|50|2026|right|181|||53,59,60,49,53,63,51,31|56|1|0|0
Nguyễn Tiến Mạnh|2003-01-18|23|VIE|GK|354|50|2029|right|192|||51,58,54,49,57,54,51,33|64|1|0|0
Nguyễn Minh Quang|2001-02-03|25|VIE|LW|354|100|2027|right|171|||63,58,54,56,27,32,42,53|59|1|0|0
Vũ Văn Sơn|2003-05-10|23|VIE|CB|354|100|2028|right|181|346||56,28,44,46,60,60,62,55|62|1|0|0
Võ Văn Toàn|2001-06-24|25|VIE|CM|354|75|2027|right|182|||50,49,60,52,51,44,55,55|56|1|0|0
Ngô Hồng Phước|1998-07-03|28|VIE|ST|354|100|2028|right|173|||63,54,49,62,18,55,56,48|57|1|0|0
Bùi Tiến Dũng|1997-02-28|29|VIE|GK|354|100|2026|right|181|||71,61,68,64,58,64,66,44|66|1|0|0
Hứa Quốc Thắng|2006-05-01|20|VIE|CB|355|350|2026|right|190|||54,24,43,43,60,56,60,43|70|1|0|0
Hoàng Trọng Duy Khang|2008-08-12|18|VIE|LW|355|75|2028|right|175|||55,49,51,55,14,34,43,51|74|1|0|0
Milan Makarić|1995-10-04|31|SRB|ST|355|50|2027|left|185|||61,67,47,57,17,56,58,58|61|1|0|0
Camilo Vasconcelos|2005-03-19|21|CAN|CM|355|525|2026|left|170|||67,58,61,65,56,47,40,63|74|1|0|0
Hồ Minh Dĩ|1998-02-17|28|VIE|RW|355|75|2028|left|160|||65,50,56,61,25,25,43,63|58|1|0|0
Nguyễn Anh Tuấn|2007-09-01|19|VIE|DM|355|75|2026|right|187|||46,41,53,48,53,53,54,54|69|1|0|0
Nguyễn Ngọc Tú|2004-11-06|22|VIE|AM|355|150|2028|right|177|348||56,55,58,66,28,33,36,45|66|1|0|0
Nguyễn Thái Học|2001-11-04|25|VIE|CM|355|100|2026|right|0|||58,55,58,64,51,40,54,59|59|1|0|0
Lê Mạnh Dũng|1994-02-10|32|VIE|DM|355|150|2026|right|172|||50,53,67,69,58,42,56,64|60|1|0|0
Trần Đình Minh Hoàng|2005-12-08|21|VIE|GK|355|25|2028|left|196|||56,50,50,52,54,50,50,31|63|1|0|0
Trần Gia Hưng|2001-11-10|25|VIE|AM|355|100|2028|left|172|||60,58,55,59,17,34,41,54|58|1|0|0
Huỳnh Tuấn Vũ|2001-09-24|25|VIE|CB|355|100|2026|right|0|352||43,25,49,47,57,62,63,49|58|1|0|0
Nguyễn Văn Toản|1999-11-26|27|VIE|GK|355|125|2029|left|186|||65,65,70,59,70,61,60,51|66|1|0|0
Nguyễn Hữu Thái Bảo|2002-01-08|24|VIE|CB|355|100|2028|right|193|348||48,21,48,45,60,54,59,45|62|1|0|0
Phạm Thành Long|2003-07-11|23|VIE|GK|355|50|2026|right|189|||47,58,54,57,63,61,50,38|61|1|0|0
Vũ Quốc Anh|2001-04-08|25|VIE|RB|355|100|2027|right|178|348||59,31,54,60,55,54,53,72|59|1|0|0
Nguyễn Công Phương|2006-06-03|20|VIE|CM|355|2100|2029|right|178|348||67,57,71,62,62,63,61,65|65|1|0|0
Nguyễn Vũ Tín|1998-01-01|28|VIE|LB|355|75|2026|left|172|||57,38,56,58,63,44,50,61|58|1|0|0
Nguyễn Thành Đồng|2001-10-22|25|VIE|DM|355|50|2026|right|175|||49,46,51,55,58,52,54,59|57|1|0|0
Nguyễn Văn Minh|1999-02-08|27|VIE|LB|355|150|2027|left|166|||70,42,48,66,57,43,43,63|59|1|0|0
Nguyễn Hữu Sơn|1996-09-27|30|VIE|LW|355|100|2027|left|172|||62,49,53,60,25,23,43,49|56|1|0|0
Nguyễn Văn Anh|2001-12-18|25|VIE|RW|355|50|2026|right|187|||56,51,56,58,24,37,50,57|57|1|0|0
Joel Tagueu|1993-12-06|33|CMR|ST|355|100|2026|left|178|||70,65,64,68,23,56,68,56|65|1|0|0
Esteban Obiang|1998-05-07|28|EQG|CB|355|75|2028|right|186|||54,25,61,57,62,64,64,56|62|1|0|0
Hoàng Thế Tài|2001-09-19|25|VIE|AM|355|100|2027|right|175|||61,56,58,59,20,37,43,51|59|1|0|0
Joseph Mpande|1994-03-12|32|UGA|CM|355|75|2029|right|183|||53,55,70,61,54,55,56,62|62|1|0|0
Nguyễn Hữu Dũng|1995-08-28|31|VIE|CM|356|100|2026|right|171|||48,42,61,68,51,38,48,61|57|1|0|0
Lục Xuân Hưng|1995-04-15|31|VIE|CB|356|100|2028|right|181|||58,31,42,42,62,55,60,55|57|1|0|0
Nguyễn Bá Tiến|2001-01-14|25|VIE|AM|356|50|2026|right|175|||55,47,58,58,26,34,39,61|57|1|0|0
Ngô Đức Hoàng|2002-09-16|24|VIE|DM|356|100|2026|right|177|||41,40,57,52,65,47,49,55|64|1|0|0
Saliou Guindo|1996-09-12|30|MLI|ST|356|100|2027|right|184|||63,66,50,64,20,57,65,56|63|1|0|0
Lê Văn Thắng|1990-02-08|36|VIE|RW|356|100|2026|right|176|||69,48,46,60,21,33,40,52|56|1|0|0
Trịnh Văn Lợi|1995-05-26|31|VIE|CB|356|75|2027|right|180|||55,37,55,50,60,55,64,58|58|1|0|0
Nguyễn Đình Huyên|2007-04-27|19|VIE|LB|356|25|2028|left|0|||60,28,48,43,46,44,36,58|65|1|0|0
Nguyễn Văn Tùng|2002-03-07|24|VIE|LW|356|100|2028|right|168|||68,60,56,53,28,40,47,56|65|1|0|0
Lê Bá Nam|2004-07-07|22|VIE|AM|356|25|2029|right|183|||51,50,52,55,27,47,38,49|64|1|0|0
Lại Văn Tú|2004-07-01|22|VIE|CB|356|25|2028|right|187|||45,22,44,43,55,56,59,46|64|1|0|0
Trần Ngọc Quý|2001-02-08|25|VIE|CM|356|75|2026|right|170|||59,45,54,57,57,37,49,58|56|1|0|0
Damoth Thongkhamsavath|2004-04-13|22|LAO|CM|356|275|2029|right|172|||62,48,66,62,54,46,58,60|70|1|0|0
Vũ Tuyên Quang|2001-10-06|25|VIE|GK|356|50|2028|right|188|||60,53,51,56,60,49,51,33|57|1|0|0
Nguyễn Thanh Diệp|1991-09-06|35|VIE|GK|356|50|2027|right|180|||55,55,56,42,55,56,48,33|54|1|0|0
Hà Minh Đức|2004-03-16|22|VIE|DM|356|100|2027|right|186|||43,42,53,52,59,57,59,60|64|1|0|0
Hà Văn Kiệt|2002-12-27|23|VIE|AM|356|100|2026|right|0|||62,51,60,55,27,34,41,61|64|1|0|0
Đoàn Ngọc Hà|2001-04-13|25|VIE|RB|356|100|2026|right|186|||52,42,54,52,59,56,54,62|58|1|0|0
Hồ Tùng Hân|2003-10-05|23|VIE|GK|356|100|2027|right|178|354||61,52,60,57,57,63,49,38|63|1|0|0
Nguyễn Trọng Đại Nghĩa|2002-05-28|24|VIE|LB|356|50|2028|left|183|||65,37,48,56,55,45,54,54|61|1|0|0
Di Mateo Lovrić|2005-08-07|21|CRO|CM|356|275|2027|right|175|||46,47,68,58,46,40,54,61|68|1|0|0
Đoàn Tuấn Cảnh|2001-02-05|25|VIE|DM|356|50|2028|right|0|||46,36,56,54,57,54,55,56|57|1|0|0
Trương Đức Mạnh|2004-05-08|22|VIE|CB|356|75|2027|right|187|||43,26,44,52,63,51,51,49|62|1|0|0
Lê Văn Hoàn|2001-08-10|25|VIE|ST|356|50|2028|right|0|||61,53,49,52,15,56,63,50|57|1|0|0
Odilzhon Abdurakhmanov|1996-03-18|30|KGZ|CM|356|75|2027|right|174|||60,50,67,66,57,43,51,67|62|1|0|0
Nguyễn Đức Tùng|2002-10-28|24|VIE|CB|356|50|2027|right|187|||52,32,48,48,57,56,56,58|61|1|0|0
Nguyễn Thanh Tùng|1998-06-23|28|VIE|GK|357|25|2026|right|184|||67,61,61,59,55,65,68,45|62|1|0|0
Nguyễn Văn Huy|2003-11-07|23|VIE|LB|357|100|2027|left|173|||61,41,47,54,62,48,45,61|68|1|0|0
Thái Bá Sang|2007-11-05|19|VIE|CB|357|75|2029|right|188|||38,26,43,38,58,51,50,47|67|1|0|0
Lê Quang Trường|2002-08-12|24|VIE|CB|357|50|2028|right|178|||48,26,47,51,62,50,52,48|61|1|0|0
Vũ Viết Triều|2003-08-14|23|VIE|RB|357|75|2026|right|0|||58,39,50,58,55,51,46,60|65|1|0|0
Bùi Duy Thường|1996-04-05|30|VIE|LB|357|150|2029|left|175|||58,37,55,59,65,45,57,59|59|1|0|0
Nguyễn Trọng Hoàng|1989-04-14|37|VIE|RW|357|100|2027|right|172|||70,50,52,57,19,31,33,51|57|1|0|0
Nguyễn Văn Hiệp|2003-12-01|23|VIE|CM|357|75|2027|right|182|||44,47,58,58,53,44,46,54|61|1|0|0
Helerson|1997-10-28|29|BRA|CB|357|100|2026|right|190|||56,29,61,58,67,60,61,59|63|1|0|0
Phạm Văn Long|2001-05-23|25|VIE|AM|357|100|2026|right|175|||64,58,57,56,27,33,49,51|58|1|0|0
Trần Văn Bửu|1998-07-17|28|VIE|CM|357|50|2027|right|168|||50,50,58,55,48,31,42,67|55|1|0|0
Vũ Quang Nam|1992-08-22|34|VIE|LW|357|100|2027|right|180|||60,53,57,60,28,34,49,52|57|1|0|0
Ngô Văn Lương|2006-04-22|20|VIE|ST|357|100|2026|right|0|||58,53,43,58,19,57,52,47|72|1|0|0
Huỳnh Tiến Đạt|2000-01-26|26|VIE|RW|357|50|2028|right|168|||58,53,50,61,18,21,31,54|55|1|0|0
Ian Mai|2004-11-09|22|USA|RB|357|350|2027|right|178|||62,36,59,61,62,56,64,63|74|1|0|0
Nguyễn Hoàng Trung Nguyên|2001-07-26|25|VIE|DM|357|100|2026|right|175|||48,57,56,56,57,53,55,61|58|1|0|0
Trần Văn Tiến|2004-09-07|22|VIE|GK|357|75|2027|right|188|||56,61,54,53,60,52,48,34|66|1|0|0
Bùi Văn Đức|1997-03-15|29|VIE|LW|357|100|2028|left|174|||63,50,51,60,24,33,42,49|56|1|0|0
Ranhi Moreau Nguyen|2005-02-05|21|FRA|AM|357|275|2028|right|173|||60,57,59,61,29,39,48,54|71|1|0|0
Võ Quốc Dân|2006-12-27|19|VIE|CB|357|25|2026|right|0|||39,19,42,35,53,50,40,45|65|1|0|0
Huỳnh Tấn Tài|1994-08-17|32|VIE|CM|357|75|2027|right|170|||51,54,62,60,52,50,56,58|58|1|0|0
Vương Văn Huy|2002-02-19|24|VIE|CB|357|100|2026|right|187|||48,34,47,54,63,52,61,56|59|1|0|0
Nguyễn Văn Khánh|2001-12-16|25|VIE|CM|357|50|2028|right|177|||55,49,61,50,54,33,44,57|57|1|0|0
Luiz Antônio|1991-03-11|35|BRA|DM|357|50|2027|right|181|||51,51,61,62,65,62,69,66|63|1|0|0
Charles Atshimene|2001-02-05|25|NGA|ST|357|150|2027|left|188|||59,67,47,64,20,70,62,66|64|1|0|0
Lê Trung Tuyến|2004-06-10|22|VIE|GK|357|50|2029|left|194|353||54,55,53,48,58,50,51,25|69|1|0|0
Bùi Tấn Trường|1986-02-19|40|VIE|GK|358|25|2027|right|188|||57,59,58,59,58,62,60,43|58|1|0|0
Dương Văn Khoa|1994-05-06|32|VIE|LB|358|100|2026|left|172|||60,44,58,58,56,49,51,62|57|1|0|0
Huỳnh Tấn Sinh|1998-04-06|28|VIE|CB|358|50|2028|right|185|||53,32,52,46,66,67,55,55|61|1|0|0
Lương Xuân Trường|1995-04-28|31|VIE|DM|358|50|2026|left|178|||55,54,59,63,63,50,67,65|61|1|0|0
Miloš Vulić|1996-08-19|30|SRB|CM|358|125|2027|right|183|||59,59,73,62,53,55,63,67|64|1|0|0
Andrei Ivan|1997-01-04|29|ROU|ST|358|150|2026|right|189|||58,66,48,57,22,54,62,56|60|1|0|0
Nguyễn Công Phượng|1995-01-21|31|VIE|ST|358|125|2026|right|169|||68,67,53,71,17,52,68,65|65|1|0|0
Andrija Majdevac|1997-08-07|29|SRB|ST|358|100|2027|right|186|||59,67,49,58,28,70,65,65|63|1|0|0
Nguyễn Thanh Thảo|1995-05-13|31|VIE|CB|358|50|2026|right|178|||44,21,51,42,57,63,54,49|55|1|0|0
Nguyễn Quốc Lộc|2001-11-24|25|VIE|CM|358|50|2026|right|182|||55,47,60,52,51,55,56,60|57|1|0|0
Nguyễn Hữu Tuấn|1992-05-06|34|VIE|CB|358|150|2026|right|178|||49,32,54,50,65,56,59,51|59|1|0|0
Lê Văn Sơn|1996-12-20|30|VIE|RB|358|100|2026|left|168|||60,38,62,65,50,49,49,61|57|1|0|0
Phạm Văn Phong|1993-06-03|33|VIE|GK|358|25|2026|right|180|||57,57,58,50,61,55,50,35|57|1|0|0
Nguyễn Văn Đức|1996-01-13|30|VIE|RB|358|50|2026|left|168|||64,37,55,62,61,56,58,67|61|1|0|0
Lương Thanh Ngọc Lâm|2001-02-12|25|VIE|DM|358|100|2028|right|0|||45,42,61,58,58,46,58,47|58|1|0|0
Lưu Tự Nhân|2001-12-18|25|VIE|AM|358|150|2027|right|180|||57,59,62,61,29,36,38,50|59|1|0|0
Chu Văn Kiên|2004-08-08|22|VIE|CM|358|175|2026|right|0|||55,48,66,60,47,36,51,62|67|1|0|0
Filip Jović|2000-02-27|26|SRB|CB|358|100|2027|left|182|||47,25,54,41,71,62,58,58|63|1|0|0
Phan Văn Hiếu|2000-08-23|26|VIE|CM|358|75|2026|right|176|||55,50,66,64,57,49,65,59|61|1|0|0
Phạm Hữu Nghĩa|2001-02-14|25|VIE|GK|358|50|2027|right|187|||51,58,60,51,52,54,55,36|57|1|0|0
Đoàn Hải Quân|2002-07-08|24|VIE|DM|358|100|2029|right|0|||55,46,64,57,55,51,60,48|60|1|0|0
Nguyễn Đức Cường|2001-02-24|25|VIE|AM|358|100|2029|left|175|||65,52,59,54,34,36,46,57|58|1|0|0
Hồ Tuấn Tài|1995-03-16|31|VIE|RW|358|150|2026|right|175|||67,52,58,61,19,26,37,61|59|1|0|0
Bùi Tiến Dụng|1998-11-23|28|VIE|CB|358|200|2028|right|180|||58,35,62,62,72,62,63,54|66|1|0|0
Sầm Ngọc Đức|1992-05-18|34|VIE|LB|358|75|2028|left|170|||66,44,58,54,58,42,47,63|58|1|0|0
Lê Thanh Bình|1995-08-08|31|VIE|LW|358|150|2027|right|176|||70,50,54,61,30,38,45,55|59|1|0|0
Nguyễn Văn Công|1992-08-01|34|VIE|GK|359|25|2026|left|182|||58,60,62,57,52,60,62,48|59|1|0|0
Vũ Hồng Quân|1999-10-03|27|VIE|CM|359|100|2026|left|171|||52,48,60,61,53,35,54,62|57|1|0|0
Vitão|1994-08-12|32|BRA|DM|359|125|2026|right|188|||54,54,62,59,72,55,72,70|66|1|0|0
Brenner Marlos|1994-03-01|32|BRA|ST|359|50|2026|left|182|||66,57,56,61,22,62,70,62|61|1|0|0
David Fisher|2001-12-09|25|ENG|LW|359|150|2028|right|178|||70,57,54,60,26,42,52,59|60|1|0|0
Lê Tiến Anh|1998-03-23|28|VIE|AM|359|150|2026|right|168|||64,52,62,65,28,46,54,60|60|1|0|0
Nguyễn Hải Huy|1991-06-18|35|VIE|CM|359|75|2026|right|172|||51,43,59,57,45,29,44,62|54|1|0|0
Nguyễn Văn Đạt|1998-05-20|28|VIE|CB|359|75|2028|right|180|||49,25,49,44,64,54,60,46|58|1|0|0
Mai Xuân Quyết|1999-04-01|27|VIE|LB|359|100|2027|left|171|||60,45,56,57,56,47,49,61|57|1|0|0
Reece Gaylor|2005-02-23|21|USA|DM|359|275|2028|right|191|350||50,41,58,54,55,67,74,63|72|1|0|0
Đoàn Huy Hoàng|2003-06-18|23|VIE|GK|359|50|2027|right|177|||54,63,57,53,54,54,51,42|61|1|0|0
Lê Thắng Long|2002-02-23|24|VIE|RB|359|100|2026|right|179|||59,39,61,52,53,53,51,61|62|1|0|0
Ngân Văn Đại|1992-02-09|34|VIE|LW|359|50|2028|left|173|||56,51,62,54,28,36,44,57|55|1|0|0
Lương Hoàng Nam|1997-03-02|29|VIE|RW|359|150|2026|right|160|||69,46,48,67,22,36,39,60|59|1|0|0
Nguyễn Minh Tùng|1992-08-09|34|VIE|CB|359|75|2028|right|182|||46,26,48,44,61,46,54,46|54|1|0|0
Nguyễn Trọng Kiệt|2002-09-20|24|VIE|CB|359|150|2026|right|181|||53,28,48,50,65,60,54,52|67|1|0|0
Lê Văn Xuân|1999-02-27|27|VIE|LB|359|100|2027|left|168|||66,30,54,57,55,41,46,55|56|1|0|0
Pierre Lamothe|1997-09-18|29|CAN|CM|359|100|2027|right|173|||57,58,67,63,56,60,60,70|63|1|0|0
Vũ Tiến Long|2002-04-04|24|VIE|CB|359|50|2029|right|175|346||47,32,45,39,61,51,55,44|60|1|0|0
Phạm Văn Thành|1994-03-16|32|VIE|LW|359|150|2028|right|174|||58,56,56,64,21,39,47,61|59|1|0|0
Rafael Santos|1998-02-02|28|BRA|CB|359|75|2027|left|190|||48,27,59,49,63,68,65,61|62|1|0|0
Nguyễn Văn Sơn|2001-07-13|25|VIE|CB|359|50|2027|right|0|||45,22,45,45,60,48,65,47|57|1|0|0
Lê Sỹ Minh|1993-03-23|33|VIE|CM|359|100|2029|right|170|||62,51,57,63,50,45,48,66|57|1|0|0
Nguyễn Tiến Anh|2001-07-18|25|VIE|DM|359|50|2026|right|182|||48,39,45,55,61,52,62,61|57|1|0|0
Nguyễn Duy Dương|2001-11-15|25|VIE|RB|359|50|2027|right|180|||66,37,50,51,53,48,50,63|57|1|0|0
Aaron Napierala|2003-07-01|23|CAN|GK|359|125|2028|left|188|||62,51,64,55,63,60,60,34|67|1|0|0
Ngô Tùng Quốc|1998-01-27|28|VIE|RB|360|150|2028|right|172|||66,40,60,62,57,44,46,64|59|1|0|0
Nguyễn Thanh Khôi|2001-11-18|25|VIE|AM|360|100|2027|right|165|||62,50,62,61,37,39,43,54|59|1|0|0
Nguyễn Trần Việt Cường|2000-12-27|25|VIE|LW|360|100|2026|right|180|||62,53,54,60,27,38,39,50|59|1|0|0
Phan Thanh Hậu|1997-01-12|29|VIE|CM|360|150|2029|right|170|||56,49,68,69,48,39,51,61|60|1|0|0
Hà Đức Chinh|1997-09-22|29|VIE|ST|360|100|2027|left|174|||68,58,49,58,20,47,46,47|57|1|0|0
Võ Hoàng Minh Khoa|2001-03-12|25|VIE|CM|360|100|2029|right|176|||52,49,59,61,51,38,54,60|58|1|0|0
Bùi Vĩ Hào|2003-02-24|23|VIE|LW|360|150|2029|right|175|||64,56,50,63,26,40,45,59|68|1|0|0
Bùi Văn Bình|2003-12-27|22|VIE|ST|360|75|2026|right|178|||60,55,42,50,15,53,50,52|62|1|0|0
Đặng Anh Tuấn|1994-08-01|32|VIE|CM|360|75|2028|right|175|||58,51,63,57,52,41,57,64|58|1|0|0
Adriano Schmidt|1994-05-09|32|VIE|CB|360|100|2028|left|185|||54,32,48,46,60,58,58,54|57|1|0|0
Trần Đình Khương|1996-01-10|30|VIE|DM|360|100|2029|right|180|||48,50,55,48,63,50,50,62|57|1|0|0
Cao Văn Triền|1993-06-18|33|VIE|DM|360|150|2027|right|168|||59,47,62,57,64,50,55,61|60|1|0|0
Trần Minh Toàn|1996-01-21|30|VIE|GK|360|50|2026|left|186|||55,57,58,54,47,58,64,42|55|1|0|0
Nguyễn Khắc Vũ|2001-08-03|25|VIE|AM|360|100|2029|left|180|||55,60,58,60,24,39,48,58|59|1|0|0
Nguyễn Hùng Thiện Đức|1999-12-08|27|VIE|LB|360|150|2027|left|169|||63,42,54,57,62,53,59,62|60|1|0|0
Trần Văn Công|1999-02-15|27|VIE|DM|360|100|2028|right|176|||51,47,55,54,59,49,52,65|56|1|0|0
Nguyễn Trọng Sơn|2005-02-09|21|VIE|RW|360|100|2028|left|188|||58,54,54,52,18,40,45,51|70|1|0|0
Samson Olaleye|1988-10-06|38|NGA|ST|360|75|2029|right|182|||56,60,51,58,19,62,64,53|59|1|0|0
Phan Minh Thành|2001-09-11|25|VIE|GK|360|50|2026|left|194|||56,56,52,46,58,48,59,30|57|1|0|0
Nguyễn Hữu Lợi|2001-06-28|25|VIE|GK|360|25|2028|right|189|||58,57,58,49,57,56,49,38|59|1|0|0
Châu Ngọc Quang|1996-02-01|30|VIE|RW|360|125|2026|right|170|||75,57,63,65,26,43,53,71|65|1|0|0
Daniel dos Anjos|1996-01-21|30|BRA|ST|360|75|2026|right|183|||61,68,56,55,19,58,64,54|62|1|0|0
Nguyễn Đình Triệu|1991-11-04|35|VIE|GK|361|25|2027|right|180|||68,68,68,60,58,66,56,43|66|1|0|0
Nguyễn Hiểu Minh|2004-08-05|22|VIE|CB|361|350|2026|right|184|||54,30,49,49,65,57,71,55|71|1|0|0
Đoàn Anh Việt|1999-08-15|27|VIE|CB|361|100|2028|right|186|||43,28,49,40,64,48,61,49|56|1|0|0
Trần Minh Vương|1995-03-28|31|VIE|AM|361|100|2029|right|166|||69,60,59,72,38,41,50,57|63|1|0|0
Nguyễn Thanh Nhàn|2003-07-28|23|VIE|RW|361|100|2026|right|173|||63,53,55,57,15,32,34,49|63|1|0|0
Nguyễn Bảo Long|2005-08-23|21|VIE|LB|361|50|2029|left|176|||54,35,50,55,55,44,46,56|67|1|0|0
Nguyễn Văn Sơn|2001-02-25|25|VIE|ST|361|100|2028|right|176|||56,61,46,52,17,56,57,48|59|1|0|0
Hồ Khắc Lương|2001-01-10|25|VIE|CB|361|50|2028|right|172|||48,22,48,43,62,52,50,57|57|1|0|0
Thái Bá Đạt|2005-03-23|21|VIE|CM|361|50|2028|left|172|||52,50,54,57,46,44,42,64|66|1|0|0
Võ Anh Quân|2004-05-07|22|VIE|RB|361|150|2027|right|173|||65,45,54,58,53,42,44,64|65|1|0|0
Phạm Minh Phúc|2004-02-07|22|VIE|RB|361|225|2026|right|172|347||67,40,58,60,55,45,49,65|71|1|0|0
Lê Viktor|2003-11-10|23|VIE|AM|361|100|2028|right|178|||56,61,51,62,37,42,58,59|64|1|0|0
Tống Đức An|2001-03-05|25|VIE|GK|361|25|2029|right|192|||50,51,50,41,54,53,50,38|53|1|0|0
Phạm Lý Đức|2003-02-14|23|VIE|CB|361|350|2027|right|182|347||59,28,43,54,71,59,62,57|71|1|0|0
Nguyễn Vadim|2005-02-22|21|VIE|LW|361|25|2028|right|175|||58,46,52,50,20,33,46,51|64|1|0|0
Gonzalo Fornari|1999-12-09|27|BRA|ST|361|75|2026|right|201|||57,61,51,63,19,72,70,59|62|1|0|0
Huỳnh Công Đến|2001-08-19|25|VIE|DM|361|100|2028|left|163|||56,47,59,56,58,45,43,63|58|1|0|0
Trương Thái Hiếu|2001-10-07|25|VIE|GK|361|25|2026|left|191|||52,53,58,46,49,48,46,41|56|1|0|0
Nguyễn Văn Dũng|1994-04-14|32|VIE|LB|361|100|2026|left|180|||63,38,53,56,58,44,46,51|56|1|0|0
Gustavo|1995-02-23|31|BRA|CB|361|150|2028|right|195|||43,35,49,55,62,62,73,56|60|1|0|0
Nguyễn Xuân Son|1997-03-30|29|VIE|ST|361|875|2030|right|185|350||75,70,65,78,39,73,70,69|72|1|0|0
Daniel Passira|1996-06-01|30|BRA|ST|361|150|2026|right|183|||59,63,57,61,23,57,49,50|60|1|0|0
`,
};
