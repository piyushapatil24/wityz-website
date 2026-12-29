// =====================================================
//  HAR COMMODITY KE PAGE KI JAANKARI (/products/crude-oil jaisa page)
//  Yeh aam market jaankari hai. Aapki company jo grade/origin asal mein deti hai,
//  woh pata chale toh yahan badal do.
//  types = kism, uses = kis kaam aata hai, specs = [cheez, matlab], ship = kaise bheja jaata hai
// =====================================================

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const details = {
  'Crude Oil': {
    types: ['Light sweet crude', 'Medium sour crude', 'Heavy crude', 'Condensate'],
    uses: ['Refining into petrol, diesel and jet fuel', 'Fuel oil and bitumen production', 'Petrochemical feedstock'],
    specs: [['API gravity', 'How light or heavy the crude is'], ['Sulphur', 'Sweet or sour, in % by weight'], ['Water and sediment', 'BS&W limit in %'], ['Volume', 'Barrels per month or per cargo']],
    ship: 'Moved by crude tanker or pipeline, and priced per barrel against a benchmark such as Brent, WTI or Dubai.',
  },
  'Petroleum Products': {
    types: ['Diesel (EN590)', 'Gasoline', 'Jet fuel (Jet A-1)', 'Naphtha'],
    uses: ['Road, sea and air transport', 'Power generation and machinery', 'Petrochemical feedstock (naphtha)'],
    specs: [['Sulphur', 'Limit in ppm, 10 ppm for EN590 diesel'], ['Octane or cetane', 'Octane for gasoline, cetane for diesel'], ['Flash point', 'Important for safe storage'], ['Volume', 'Tonnes or cubic metres per month']],
    ship: 'Moved in clean product tankers, by pipeline or by road tanker for shorter distances.',
  },
  'LNG': {
    types: ['Spot cargoes', 'Term supply', 'Small-scale LNG'],
    uses: ['Gas-fired power plants', 'City gas networks', 'Industrial heating', 'Marine fuel'],
    specs: [['Heating value', 'Energy content of the gas'], ['Composition', 'Methane, ethane and nitrogen content'], ['Quantity', 'Usually stated in MMBtu or cubic metres'], ['Terminal', 'Receiving terminal and unloading limits']],
    ship: 'Natural gas is cooled to about -162 °C, which shrinks it roughly 600 times, and is moved in insulated LNG carriers.',
  },
  'LPG': {
    types: ['Propane', 'Butane', 'Propane-butane mix'],
    uses: ['Cooking and heating', 'Commercial kitchens', 'Industrial burners', 'Autogas for vehicles'],
    specs: [['Mix ratio', 'Propane to butane share'], ['Vapour pressure', 'Suited to the climate and equipment'], ['Odour', 'Odorised or unodorised'], ['Quantity', 'Tonnes per month or per cargo']],
    ship: 'Moved in pressurised or refrigerated gas carriers, ISO tanks, road tankers and cylinders.',
  },
  'Bitumen': {
    types: ['Penetration grade 60/70', 'Penetration grade 80/100', 'Viscosity grades VG-30 and VG-40', 'Cutback and emulsion'],
    uses: ['Road construction', 'Airport runways', 'Roofing and waterproofing'],
    specs: [['Penetration', 'Hardness of the bitumen'], ['Softening point', 'Temperature at which it softens'], ['Viscosity', 'Flow at working temperature'], ['Packing', 'Drums, bags or hot bulk']],
    ship: 'Moved in steel drums, jumbo bags or heated bulk tankers.',
  },
  'Fuel Oil': {
    types: ['High sulphur fuel oil 380 cSt', 'High sulphur fuel oil 180 cSt', 'Very low sulphur fuel oil (0.50%)'],
    uses: ['Marine bunkering', 'Power plants', 'Industrial boilers and furnaces'],
    specs: [['Viscosity', 'In cSt at 50 °C'], ['Sulphur', 'Maximum % by weight'], ['Density and flash point', 'Checked for safe handling'], ['Volume', 'Tonnes per month or per cargo']],
    ship: 'Moved by tanker or barge and kept warm so that it can be pumped.',
  },
  'Coal': {
    types: ['Thermal coal', 'Coking coal', 'PCI coal', 'Anthracite'],
    uses: ['Electricity generation', 'Steel making', 'Cement kilns', 'Industrial boilers'],
    specs: [['Calorific value', 'Energy per kg, GAR or NAR basis'], ['Ash and moisture', 'Maximum % accepted'], ['Sulphur', 'Maximum % accepted'], ['Size', 'For example 0 to 50 mm']],
    ship: 'Moved as dry bulk in bulk carriers and barges, and inland by rail or truck.',
  },
  'Coking Coal': {
    types: ['Hard coking coal', 'Semi-soft coking coal', 'PCI coal'],
    uses: ['Coke for blast furnaces', 'Foundry coke', 'Pulverised injection in steel plants'],
    specs: [['Coke strength (CSR)', 'Strength of the coke it makes'], ['Volatile matter', 'Range accepted by the coke oven'], ['Ash, sulphur, phosphorus', 'Kept low for good steel'], ['Quantity', 'Tonnes per cargo or per year']],
    ship: 'Moved as dry bulk, normally in full vessel cargoes to steel-plant ports.',
  },
  'Thermal Coal': {
    types: ['High CV, about 6,000 kcal/kg NAR', 'Mid CV, about 5,500 kcal/kg NAR', 'Low CV, about 4,200 kcal/kg GAR'],
    uses: ['Power stations', 'Cement plants', 'Brick kilns and industrial boilers'],
    specs: [['Calorific value', 'State GAR or NAR and the minimum'], ['Total moisture', 'Maximum % as received'], ['Ash and sulphur', 'Maximum % for your boiler'], ['Size', 'For example 0 to 50 mm']],
    ship: 'Moved as dry bulk in geared or gearless bulk carriers, depending on the port.',
  },
  'Iron Ore': {
    types: ['Fines', 'Lumps', 'Pellets', 'Concentrate'],
    uses: ['Blast furnace steel making', 'Direct reduced iron (DRI)', 'Pellet and sinter plants'],
    specs: [['Iron content', 'Fe %, with 62% as the common benchmark'], ['Silica and alumina', 'Maximum % accepted'], ['Phosphorus', 'Kept low for steel quality'], ['Size and moisture', 'Fines, lumps or pellet size range']],
    ship: 'Moved as dry bulk in large bulk carriers and priced per dry tonne.',
  },
  'Steel Products': {
    types: ['Hot and cold rolled coils', 'Rebars and wire rod', 'Billets and slabs', 'Plates, pipes and sections'],
    uses: ['Buildings and bridges', 'Vehicles and appliances', 'Pipelines and tanks', 'Machinery and fabrication'],
    specs: [['Grade and standard', 'For example ASTM, EN or BS'], ['Size', 'Thickness, width, length or diameter'], ['Coating', 'Black, galvanised or painted'], ['Certificate', 'Mill test certificate with each lot']],
    ship: 'Moved as break-bulk cargo or in containers, with coils and bundles secured against movement.',
  },
  'Copper': {
    types: ['Cathodes', 'Concentrate', 'Wire rod', 'Scrap'],
    uses: ['Electrical wire and cable', 'Motors and electronics', 'Plumbing and air conditioning', 'Renewable energy equipment'],
    specs: [['Purity', 'Grade A cathode is about 99.99% copper'], ['Form', 'Cathode, rod, concentrate or scrap grade'], ['Impurities', 'Limits set in the contract'], ['Quantity', 'Tonnes per month or per lot']],
    ship: 'Cathodes and rod move in containers or as break-bulk. Concentrate moves as dry bulk or in big bags.',
  },
  'Aluminium': {
    types: ['Primary ingots (99.7%)', 'Extrusion billets', 'Casting alloys', 'Scrap'],
    uses: ['Windows and building profiles', 'Cars and aircraft', 'Cans and packaging', 'Power cables'],
    specs: [['Purity or alloy', 'For example P1020 ingot or 6063 billet'], ['Size', 'Ingot weight, billet diameter and length'], ['Impurities', 'Iron and silicon limits'], ['Quantity', 'Tonnes per month or per lot']],
    ship: 'Moved in containers or as strapped bundles in break-bulk vessels.',
  },
  'Gold': {
    types: ['Investment bars (999.9)', 'Good delivery bars', 'Kilobars', 'Doré'],
    uses: ['Jewellery', 'Investment and reserves', 'Electronics', 'Refining (doré)'],
    specs: [['Fineness', 'For example 995 or 999.9'], ['Weight', 'Grams, kilobars or troy ounces'], ['Assay', 'Refiner or laboratory certificate'], ['Origin papers', 'Full chain of custody documents']],
    ship: 'Moved by insured secure carrier, usually by air, with customs and origin documents.',
  },
  'Other Minerals': {
    types: ['Manganese ore', 'Chrome ore', 'Bauxite', 'Zinc and nickel'],
    uses: ['Steel and alloy making', 'Aluminium production', 'Galvanising and batteries', 'Glass, ceramics and chemicals'],
    specs: [['Main content', 'Mn, Cr₂O₃, Al₂O₃ or metal %'], ['Impurities', 'Silica, iron and phosphorus limits'], ['Size', 'Lumps, fines or concentrate'], ['Moisture', 'Maximum % at loading']],
    ship: 'Moved as dry bulk, in big bags or in containers, depending on the lot size.',
  },
  'Fertilizers': {
    types: ['Nitrogen: urea, ammonium sulphate', 'Phosphate: DAP, MAP, TSP', 'Potash: MOP, SOP', 'NPK compounds'],
    uses: ['Cereal and vegetable crops', 'Plantations and orchards', 'Blending plants'],
    specs: [['Nutrient content', 'N, P₂O₅ and K₂O in %'], ['Form', 'Granular, prilled, powder or soluble'], ['Moisture', 'Low moisture prevents caking'], ['Packing', 'Bulk, 50 kg bags or big bags']],
    ship: 'Moved in bulk vessels and bagged at the port, or sent ready bagged in containers.',
  },
  'Urea': {
    types: ['Granular urea 46% N', 'Prilled urea 46% N', 'Technical grade'],
    uses: ['Nitrogen for cereal crops', 'NPK blending', 'Resins and glue', 'Diesel exhaust fluid'],
    specs: [['Nitrogen', '46% as standard'], ['Biuret', 'Maximum %, often 1%'], ['Moisture', 'Maximum %, often 0.5%'], ['Packing', 'Bulk, 50 kg bags or big bags']],
    ship: 'Moved as dry bulk or in bags, and kept dry because urea absorbs moisture.',
  },
  'DAP / MAP': {
    types: ['DAP 18-46-0', 'MAP 11-52-0', 'Water-soluble MAP'],
    uses: ['Root growth at planting', 'NPK blending', 'Fertigation (soluble grades)'],
    specs: [['Nutrients', 'Nitrogen and P₂O₅ in %'], ['Form', 'Granular or soluble powder'], ['Moisture and size', 'Checked for smooth spreading'], ['Packing', 'Bulk, 50 kg bags or big bags']],
    ship: 'Moved as dry bulk or in bags, with covered storage at both ports.',
  },
  'NPK Fertilizer': {
    types: ['NPK 15-15-15', 'NPK 20-20-20', 'NPK 12-24-12', 'Custom blends'],
    uses: ['Balanced feeding of field crops', 'Fruit and vegetables', 'Drip irrigation (soluble grades)'],
    specs: [['Ratio', 'N, P and K numbers you need'], ['Type', 'Compound granule, blend or soluble'], ['Extras', 'Sulphur, magnesium or trace elements'], ['Packing', '25 kg or 50 kg bags, or bulk']],
    ship: 'Usually moved in bags by container, or in bulk for large tenders.',
  },
  'Cement': {
    types: ['Ordinary Portland Cement (OPC)', 'Blended and slag cement', 'Sulphate resisting cement', 'Clinker'],
    uses: ['Buildings and housing', 'Roads, bridges and dams', 'Precast concrete', 'Cement grinding units (clinker)'],
    specs: [['Strength class', 'For example 42.5N or 52.5N'], ['Standard', 'EN 197-1, ASTM C150 or local'], ['Setting time', 'Important in hot climates'], ['Packing', '50 kg bags, big bags or bulk']],
    ship: 'Moved in bulk vessels, or in bags as break-bulk and containers. Always kept dry.',
  },
  'Industrial Raw Materials': {
    types: ['Gypsum', 'Limestone', 'Slag', 'Aggregates and sand'],
    uses: ['Cement making', 'Concrete and road base', 'Plaster and boards', 'Steel making (limestone)'],
    specs: [['Purity', 'CaSO₄ or CaCO₃ content in %'], ['Size', 'Crushed size range in mm'], ['Moisture', 'Maximum % at loading'], ['Quantity', 'Tonnes per cargo or per month']],
    ship: 'Moved as dry bulk by ship, barge, rail or truck.',
  },
  'Petrochemicals': {
    types: ['Polyethylene (PE)', 'Polypropylene (PP)', 'PVC', 'Methanol and base oils'],
    uses: ['Packaging and films', 'Pipes and fittings', 'Car and household parts', 'Lubricants and chemicals'],
    specs: [['Grade', 'Film, injection, blow or pipe'], ['Melt flow and density', 'Matched to your machine'], ['Prime or off-grade', 'State which you accept'], ['Packing', '25 kg bags, big bags or bulk liquid']],
    ship: 'Polymers move in bags inside containers. Liquids move in chemical tankers, ISO tanks or drums.',
  },
  'Agricultural Products': {
    types: ['Grains', 'Sugar', 'Edible oils', 'Oilseeds and pulses'],
    uses: ['Food processing', 'Animal feed', 'Retail and wholesale', 'Government food supply'],
    specs: [['Quality', 'Grade, protein or purity'], ['Crop year', 'Current or previous harvest'], ['Certificates', 'Phytosanitary and health papers'], ['Packing', 'Bulk, bags or drums']],
    ship: 'Moved in bulk vessels or containers, with fumigation where the destination requires it.',
  },
  'Grains': {
    types: ['Barley', 'Soybeans', 'Lentils and chickpeas', 'Sorghum and oats'],
    uses: ['Flour and food', 'Animal feed', 'Malting', 'Oil crushing (soybeans)'],
    specs: [['Moisture', 'Maximum % for safe storage'], ['Protein', 'Minimum % for food or feed'], ['Foreign matter', 'Maximum % accepted'], ['Certificates', 'Phytosanitary and fumigation']],
    ship: 'Moved as dry bulk or in bags by container.',
  },
  'Wheat': {
    types: ['Milling wheat', 'Hard red winter wheat', 'Durum wheat', 'Feed wheat'],
    uses: ['Flour for bread and noodles', 'Pasta and semolina (durum)', 'Animal feed'],
    specs: [['Protein', 'Minimum %, such as 11.5% or 12.5%'], ['Test weight', 'Kg per hectolitre'], ['Moisture', 'Maximum % for safe storage'], ['Gluten and falling number', 'Baking quality']],
    ship: 'Moved as dry bulk to grain terminals, or in bags by container.',
  },
  'Corn / Maize': {
    types: ['Yellow maize, feed grade', 'Yellow maize, food grade', 'White maize'],
    uses: ['Poultry and cattle feed', 'Starch and syrup', 'Flour and snacks', 'Ethanol'],
    specs: [['Moisture', 'Maximum %, often 14%'], ['Broken kernels', 'Maximum % accepted'], ['Aflatoxin', 'Limit in ppb for food or feed'], ['GMO status', 'State if non-GMO is needed']],
    ship: 'Moved as dry bulk, or in 50 kg bags by container.',
  },
  'Rice': {
    types: ['Basmati', 'Long grain white', 'Parboiled', 'Broken rice'],
    uses: ['Retail packs', 'Hotels and catering', 'Food processing', 'Government supply'],
    specs: [['Broken', '% of broken grains, such as 5% or 25%'], ['Grain length', 'Average in mm'], ['Moisture', 'Maximum %, often 14%'], ['Packing', '5, 10, 25 or 50 kg bags']],
    ship: 'Moved in bags by container, or as break-bulk for large orders.',
  },
  'Sugar': {
    types: ['White refined, ICUMSA 45', 'White sugar, ICUMSA 100 to 150', 'Raw sugar, ICUMSA 600 to 1200'],
    uses: ['Drinks and confectionery', 'Bakeries and food plants', 'Retail packs', 'Refining (raw sugar)'],
    specs: [['ICUMSA', 'Colour, where lower is whiter'], ['Polarisation', 'Sucrose content, such as 99.8%'], ['Moisture', 'Maximum % for storage'], ['Packing', '50 kg bags, big bags or bulk']],
    ship: 'White sugar moves in 50 kg bags by container or vessel. Raw sugar moves in bulk.',
  },
  'Vegetable Oils': {
    types: ['Sunflower oil', 'Palm oil and palm olein', 'Soybean oil', 'Rapeseed oil'],
    uses: ['Cooking and frying', 'Food manufacturing', 'Soap and cosmetics', 'Biodiesel'],
    specs: [['Crude or refined', 'State which you need'], ['Free fatty acids', 'Maximum % accepted'], ['Moisture and impurities', 'Maximum % accepted'], ['Packing', 'Bulk, flexitank, drums or bottles']],
    ship: 'Moved in parcel tankers, flexitanks inside containers, drums or retail bottles.',
  },
  'Other Bulk Commodities': {
    types: ['Dry bulk cargoes', 'Liquid bulk cargoes', 'Bagged and big-bag cargoes'],
    uses: ['Industrial raw material supply', 'Project and tender supply', 'Regular monthly programmes'],
    specs: [['Commodity', 'Name and full specification'], ['Quantity', 'Per shipment and per year'], ['Ports', 'Loading and discharge ports'], ['Timing', 'First shipment and frequency']],
    ship: 'Moved in bulk carriers, tankers or containers, chosen for the cargo and the port.',
  },
};
