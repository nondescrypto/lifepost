# Energy Storage

Keeping power for later: how batteries work, what they are made of, and what it takes to build one.

## Science

### What is a battery?

A battery does not store electricity. It stores a chemical imbalance, and makes electricity as the imbalance settles.

#### The science

One material wants to give electrons away. Another wants them. Keep them apart, and the only way across is through your wire.

![A zinc and a copper plate stand in electrolyte. Electrons leave the zinc, pass through a lamp and reach the copper, while ions move through the liquid.](../.gitbook/assets/energy-storage/energy-storage-01.svg)

*The wire carries electrons. The liquid carries ions. Both paths are needed, or everything stops.*

##### 1. Give

*Negative side (anode)*

Atoms let go of electrons. This is called oxidation.

##### 2. Travel

*The circuit*

Electrons do the work on their way round.

##### 3. Receive

*Positive side (cathode)*

Electrons are taken in. This is called reduction.

##### 4. Balance

*The electrolyte*

Ions cross inside, so charge does not pile up.

##### Charging

Push electrons back the other way with a higher voltage, and in some materials the chemistry reverses. Those are rechargeable. In others it does not reverse cleanly, so never try to charge an ordinary disposable battery.

**Voltage comes from the pair of materials.** Size does not change it. A bigger cell lasts longer, and more cells in a row give more volts. See [series and parallel](power-generation.md).

#### The parts

Nearly every battery has these five.

| Part | Job | In a lithium cell |
| --- | --- | --- |
| Negative electrode | Gives electrons | Graphite on copper foil |
| Positive electrode | Takes electrons | Iron phosphate, or nickel with cobalt, on aluminium foil |
| Electrolyte | Carries ions, not electrons | A lithium salt in solvent |
| Separator | Keeps the sides from touching | Plastic film full of tiny holes |
| Case and terminals | Hold it and connect it | Steel, aluminium or pouch |

#### The words

What the label is telling you.

##### Capacity

*Ah and kWh*

Amp-hours times volts gives watt-hours. 100 Ah at 12.8 V is 1.28 kWh.

##### Depth of discharge

*How much you use*

Using less each time makes most batteries last longer.

##### Cycles

*Full uses*

Often counted until 80% of the capacity is left.

##### C-rate

*How fast*

1C empties it in an hour. 0.2C takes five hours, and is gentler.

##### Round trip

*What you get back*

Put in 10 kWh, get out 9: 90%.

##### BMS

*The guardian*

Battery management system. Cuts off too much charge, discharge, current or heat.

#### Why they wear out

The same reactions, never perfectly reversed.

##### Heat

*The great ager*

As a rule of thumb, ten degrees Celsius hotter can halve the life.

##### Extremes

*Too full, too empty*

Lithium dislikes waiting at full. Lead dislikes waiting empty.

##### Cold charging

*Lithium below 0°C*

Metal can plate onto the graphite and damage the cell for good.

## Build

### What it takes to build one

Three levels: a battery in an afternoon, a cell in a factory, and a pack for a home. Then how to choose one, how big, and where it goes.

#### By hand

Volta did this in about 1799, with metal discs and cloth soaked in brine. It is still the best way to understand batteries.

##### Copper

*One per cell*

Copper tape, pipe pieces or washers.

##### Zinc

*One per cell*

Galvanised washers.

##### Cardboard

*Soaked*

In salt water or vinegar. Damp, not dripping.

##### A meter and an LED

*To see it*

A red LED needs about 2 volts.

**Copper**Start the stack

**Damp cardboard**The electrolyte

**Zinc**One cell, up to about a volt

**Repeat**Copper straight onto zinc, five or six times

**Connect**Long leg of the LED to the copper end

##### What you learn

The zinc is slowly used up. That is the fuel. The current is tiny because the surfaces are small and the electrolyte resists. Every battery improvement since has worked on those same things.

**Try next.** Aluminium foil, a salty paper towel and activated charcoal make an aluminium-air cell, which breathes oxygen.

**Safety.** Do not eat any food you used, since metal dissolves into it. Never open a bought battery for its parts.

#### In a factory

A lithium cell cannot be made safely at home. It needs very pure materials, micrometre precision and air drier than any desert.

**Mix**Active powder, carbon and binder become a slurry

**Coat and dry**Spread thinly on metal foil

**Press and cut**Rollers squeeze it to an exact thickness

**Stack or wind**With separator between, in a dry room

**Fill and seal**Electrolyte goes in

**Form and age**The first slow charges, then up to three weeks of rest and testing

##### The energy it takes

Studies of large factories put it at roughly 30 to 55 kWh to make one kWh of cells, before counting the mining and refining. Drying and the dry rooms use most of it. A home battery cycled daily passes that much energy through in a couple of months.

##### What goes in

| Material | Used in | Worth knowing |
| --- | --- | --- |
| Lithium | All lithium cells | Australian rock, South American brine and China. Batteries take about 88% of world use |
| Cobalt | NMC, not iron phosphate | About 73% came from the DR Congo in 2025. Part is dug by hand, with reports of child labour |
| Nickel | NMC, nickel-iron | Indonesian mining has cleared forest |
| Graphite | Most lithium cells | Mostly processed in China |
| Iron and phosphate | LFP | Plentiful. Phosphate is also needed for food |
| Lead | Lead-acid | Toxic, and recycled better than almost anything |
| Vanadium | Flow batteries | Costly, but the liquid can be used again and again |

#### A home pack

You buy finished cells and join them. People do this well, and people have burned down sheds. Start with a small 12 volt pack and a mentor, or buy a certified one.

| Part | Why | Look for |
| --- | --- | --- |
| LFP prismatic cells | The store | Same batch, matched, from a seller who shows test reports |
| BMS | Guards every cell | Right cell count, current to spare, low-temperature cut-off |
| Main fuse | Stops a short circuit | Able to break thousands of amps. Class T is the usual choice, next to the positive terminal |
| Busbars and cable | Carry the current | Sized for the fuse, bolts set with a torque wrench |
| Fixture | Holds the cells | Insulation between cells, and the pressure the cell maker asks for |
| Disconnect and box | Control and shelter | Non-flammable, and no loose metal near terminals |

Four cells in series make 12.8 V, eight make 25.6 V and sixteen make 51.2 V. Sixteen cells of 280 Ah hold about 14 kWh.

**Check**Voltage and resistance of each cell. Reject swollen ones

**Balance**Bring every cell to the same full voltage, with a proper supply that is never left alone

**Assemble**One connection at a time, with insulated tools

**Wire the BMS**Exactly in the maker’s order

**Test**Every protection, at low current, outdoors

**Inspect**Have a qualified person check it before it meets a house

##### Safety

**A pack cannot be switched off.** The cells are always live. A dropped spanner can weld itself in place and spray molten metal. Remove rings and watches, wear eye protection, cover terminals, and work on one at a time.

**Fire.** LFP resists thermal runaway better than other lithium types, but it can still vent toxic, flammable gas. If a battery hisses, swells or smokes, get out, stay out and call the fire service.

**Rules.** Home-built packs may break local code or void insurance. Ask first. In the US, ask about UL 9540 and NFPA 855.

**Avoid** packs made from salvaged laptop cells. Their history is unknown, and they burn far more readily.

#### Choosing

No battery is best at everything. Weight matters in a car, and hardly at all in a shed.

| Kind | Wh per kg | Cycles | Round trip | Good for |
| --- | --- | --- | --- | --- |
| Lead-acid | 35–40 | 300–1,500 | about 80% | Starting engines, cheap backup |
| Lithium iron phosphate | 95–170 | 2,500–9,000 | 90–95% | Most homes today |
| Lithium nickel (NMC) | 150–300 | 1,000–3,000 | 90–95% | Cars, phones, tools |
| Sodium-ion | 75–200 | Thousands | about 90% | Cold places, and soon homes |
| Nickel-iron | 19–25 | 30–50 years | under 65% | Those who think in decades |
| Vanadium flow | 10–20 | 12,000 or more | 70–80% | Villages and grids |

Ranges are wide because makers test differently. Several come from sellers or from the makers themselves. Ask for the test conditions.

##### The short answer

For a home with solar, choose a certified lithium iron phosphate battery. It is the safest common lithium type, has no cobalt or nickel, and lasts many years.

##### How big?

> Interactive on the website; anything shown below uses its default settings.

Use about 80% for lithium iron phosphate and 50% for lead-acid. Cutting what you use is nearly always cheaper than a bigger battery.

##### Temperate

*10–25°C is ideal*

A garage, shed or utility room that does not freeze or bake.

##### Away from sleep and exits

*For any type*

Never in a bedroom, under stairs or on the only way out.

##### Dry and solid

*On a firm surface*

A 10 kWh lithium battery can weigh 100 kg.

## Materials

#### Lead-acid

From 1859, and still under the bonnet of most cars.

##### Negative

*Spongy lead*

Becomes lead sulphate as it discharges.

##### Positive

*Lead dioxide*

Becomes lead sulphate too.

##### Electrolyte

*Sulphuric acid*

It is used up as the battery empties, so its density shows the charge.

About 2.1 volts a cell. Six cells make 12 volts.

##### What it takes to build

Cast lead grids, pressed with lead oxide paste, cured, stacked with separators and filled with acid. The factory is simple beside a lithium one, but lead dust and acid make it dangerous to do at home.

##### Living with it

| Type | Life | Care |
| --- | --- | --- |
| Flooded | 3–7 years | Top up with distilled water, in moving air |
| AGM and gel (sealed) | 3–8 years | No watering. Needs the right charge voltage |
| Deep-cycle | 5–10 years, well kept | Use about half, then refill fully |

##### Care and ending

Recharge it soon. Left empty, hard crystals of sulphate form and it dies. Charging gives off hydrogen, so ventilate and keep sparks away. Wear goggles.

**Recycling.** Industry studies put US recycling at about 98 to 99%, the best of any battery. Where it is done informally, lead has poisoned whole neighbourhoods, so use a proper collector.

### Lithium

#### Lithium-ion

Sold since 1991, and honoured with the 2019 Nobel Prize in Chemistry.

![Lithium ions move between layers of graphite and a metal oxide or phosphate, while electrons pass through the outside circuit.](../.gitbook/assets/energy-storage/energy-storage-02.svg)

*Discharging. The ions slip out from between the layers of one side and into the other. Charging sends them back, like a rocking chair.*

##### LFP

*Iron phosphate, 3.2 V*

Long life, calmer in a fault, no cobalt. Heavier. The choice for homes.

##### NMC and NCA

*Nickel, 3.6–3.7 V*

Lighter for the same energy. Can burn fiercely.

##### LTO

*Titanate, 2.3 V*

Very long life, charges fast and in the cold. Costly and bulky.

##### Solid-state

Replaces the liquid with a solid, for more energy and perhaps more safety. As of early 2026 it had not reached the market at scale.

##### What it takes to build

A factory for the cells. Cells, a BMS and care for a pack. See Build.

##### Living with it

| Do | Why |
| --- | --- |
| Keep it mostly between 20 and 80% if you can | Less strain |
| Let LFP reach full now and then | The BMS needs it to balance and to count |
| Never charge below 0°C unless it has a heater | Permanent damage |
| Use the right charger | Overcharging can start a fire |

##### Ending

**Second life.** Many car batteries keep useful capacity for years of gentler work.

**Recycling.** Good plants report recovering around 95% of the lithium, nickel and cobalt that reaches them. Much never arrives: the EPA assumes the US rate is low. LFP pays less, because it lacks nickel and cobalt.

Never put one in household rubbish. Crushed cells start fires in trucks and sorting plants. Tape the terminals and take it to a collection point.

### Sodium

#### Sodium-ion

The same rocking chair, with an element found in salt.

##### Negative

*Hard carbon*

Sodium ions do not fit well in graphite.

##### Positive

*Oxides or Prussian white*

Often with no cobalt or nickel. Prussian white is a cousin of the blue pigment.

##### Foil

*Aluminium on both sides*

Copper is not needed, which saves money.

About 3 volts a cell. It can usually be emptied fully for shipping, and works better in the cold than LFP.

##### What it takes to build

Nearly the same machines as lithium-ion, which is why it has grown so quickly. It still needs a factory.

##### Where it stands

CATL, the largest battery maker, reports cells of up to 175 Wh per kg and planned large-scale use in 2026. Claims of 15,000 cycles and lower cost come from makers and have yet to be proven in the field.

**For a home.** Check that the inverter accepts its wide voltage swing. Otherwise treat it with the same respect as lithium, since the electrolyte can still burn.

**Ending.** Little of value inside, so recycling may need rules or fees to pay for it.

#### Nickel-iron

Developed by Jungner and Edison around 1900. Some old cells still work.

##### Negative

*Iron*

Turns to iron hydroxide.

##### Positive

*Nickel oxide-hydroxide*

Turns to nickel hydroxide.

##### Electrolyte

*Potassium hydroxide*

Strongly alkaline. It carries ions and is not used up.

About 1.2 volts a cell, so ten make a 12 volt battery.

##### What it takes to build

Of the rechargeable types here, the closest to a workshop build: plates, separators and a caustic liquid. Experimenters have made small ones. Lye burns skin and eyes, and nickel compounds can cause cancer, so it is work for a proper lab.

##### The bargain

**For.** 30 to 50 years. It forgives deep discharge, overcharge and neglect. No lead, cobalt or lithium.

**Against.** Gives back less than 65% of what you put in, loses 20 to 30% a month standing idle, is heavy and costly, and needs water often. It gives off hydrogen as it charges, so it needs real ventilation.

**Ending.** The electrolyte can be renewed, and steel and nickel are recyclable.

**Its cousins.** Nickel-cadmium is tough but toxic. Nickel-metal hydride is the safe, familiar rechargeable AA, and a good first choice for small things.

#### Flow and air

Two ways to store a great deal: keep the energy in tanks, or borrow half the battery from the air.

![Two tanks of liquid are pumped through a cell on either side of a membrane.](../.gitbook/assets/energy-storage/energy-storage-03.svg)

*A flow battery. Bigger tanks hold more energy. A bigger cell gives more power.*

##### Vanadium flow

*One metal, four charges*

The same element on both sides, so leaks across the membrane can be put right. 20 years or more.

##### Iron-air

*Rusting, reversed*

Breathes in oxygen and rusts to discharge. Form Energy aims for 100 hours. Its first utility pilot, in Minnesota, was being delivered in 2026.

##### Zinc-air

*Hearing aids*

Very light, as the air is free. Hard to recharge.

##### What it takes to build

Tanks, pumps, a membrane, carbon felt and control electronics. Hobbyists make small zinc-iodide or iron flow cells to learn. Vanadium runs in strong acid, and leaks are the constant trouble.

##### In practice

**For.** Vanadium flow does not burn, and holds its capacity for thousands of cycles. Iron and air are cheap and plentiful.

**Against.** Bulky, with pumps to maintain. Vanadium gives back about 70 to 80%. Iron-air is thought to return less than half, which is acceptable only when power is cheap and the wait is long.

**For a home.** Rarely. For a village or a neighbourhood, worth a look.

### Heat, Water, Motion

#### Heat, water and motion

Chemistry is one medium. Anything you can heat, lift, squeeze or spin can hold energy too.

##### Heat

If you need warmth in the end, store warmth. It is the cheapest storage most homes can have.

| Medium | Holds about | At home |
| --- | --- | --- |
| Hot water | 9 kWh in 200 litres warmed by 40°C | Run the tank heater from midday solar |
| Stone, brick, cob | About a fifth as much as water, by weight | A thick bench, wall or floor in the sun |
| Sand | Can go far hotter than water | A town in Finland heats homes from 100 MWh of crushed stone |
| Ice | 93 kWh in a tonne, as it melts | Make ice by day, stay cool by night |
| Wax and salts | Melt at a chosen temperature | Panels and heat packs |

###### What it takes to build

An insulated tank or a mass, something to heat it and a way to move the heat. **Safety:** a sealed water tank can explode without its pressure and temperature relief valve. Store water at 60°C against legionella, and fit a mixing valve against scalds.

##### Water and weight

Lift something now, let it down later.

###### Pumped hydro

*The giant*

Over 90% of the world’s long-duration storage. Gives back 70–80%.

###### Why not at home?

*Do the sum*

A cubic metre of water raised 10 metres holds just 0.027 kWh. A phone holds about half that.

###### What does work

*A high tank*

Pump water up while the sun shines, and let gravity water the garden. Store the water, not the power.

##### Motion and air

Fast in, fast out.

###### Flywheel

*Up to about 85–90%*

A heavy wheel in a vacuum. Good for seconds and minutes. A burst wheel is like a bomb, so not a home project.

###### Compressed air

*Up to about 70%*

Squeezing air makes heat, and efficiency depends on keeping it. Salt caverns suit it best. Small tanks waste most of it.

###### Springs

*Tiny*

Clocks and crank radios.

##### Electric field

A supercapacitor holds charge on the surface of very porous carbon, with almost no chemistry.

###### Strength

*Speed and long life*

Seconds to charge, and up to a million cycles.

###### Weakness

*Little energy*

Usually under 10 Wh per kg, and it leaks away.

###### Build

*Try it small*

Activated charcoal, salt water, foil and paper make a weak one.

##### Life

The oldest storage of all.

###### Wood, seed and soil

A kilogram of dry wood holds about 4 to 5 kWh of heat, many times any battery, and keeps for years. Fuels are storage too: see [hydrogen](power-generation.md) and [biogas](power-generation.md). A full larder and a warm, well-insulated house are batteries of a kind.

### Sources

#### Science

- [Electric battery](https://en.wikipedia.org/wiki/Electric_battery)
  Overview.
- [Galvanic cell](https://en.wikipedia.org/wiki/Galvanic_cell)
  The zinc and copper cell.
- [Electrode potentials](https://en.wikipedia.org/wiki/Standard_electrode_potential_(data_page))
  Where each voltage comes from.

#### Build

- [Voltaic pile](https://en.wikipedia.org/wiki/Voltaic_pile)
  Volta’s first battery.
- [Lithium-ion manufacturing](https://pmc.ncbi.nlm.nih.gov/articles/PMC8050716)
  A review of each step and its energy.
- [How a cell is produced](https://www.ffb.fraunhofer.de/en/Events/skill---scale-up/Manufacturing_Chemistry_Battery_Cell.html)
  Fraunhofer.
- [Lithium, 2026](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf)
  US Geological Survey.
- [Cobalt market report 2025](https://www.cobaltinstitute.org/wp-content/uploads/2026/05/Cobalt-Market-Report-2025.pdf)
  Cobalt Institute, an industry body.
- [Cobalt fact sheet](https://www.eesi.org/files/FactSheet_CriticalMinerals_Cobalt.pdf)
  Environmental and Energy Study Institute.
- [DIY solar handbook](https://www.diysolarforum.com/ewr-carta/handbook/)
  Community knowledge. Check it against makers’ manuals.
- [Lead-acid battery](https://en.wikipedia.org/wiki/Lead%E2%80%93acid_battery)
- [Lithium iron phosphate battery](https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery)
- [Vanadium redox battery](https://en.wikipedia.org/wiki/Vanadium_redox_battery)
- [Chemistry comparison guide](https://www.portlandiaelectric.supply/pages/battery-chemistry-comparison)
  A seller’s table, for the cycle ranges.

#### Lead-Acid

- [Lead-acid battery](https://en.wikipedia.org/wiki/Lead%E2%80%93acid_battery)
  Chemistry and figures.
- [Battery collection report](https://www.epa.gov/system/files/documents/2026-05/battery-collection-best-practices-report-to-congress_508.pdf)
  US EPA, 2026.

#### Lithium

- [Lithium-ion battery](https://en.wikipedia.org/wiki/Lithium-ion_battery)
  History, chemistry and safety.
- [Lithium iron phosphate battery](https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery)
  LFP in detail.
- [Thermal runaway](https://en.wikipedia.org/wiki/Thermal_runaway)
  How battery fires feed themselves.
- [Solid-state battery](https://en.wikipedia.org/wiki/Solid-state_battery)
  Where it stands.
- [Used lithium-ion batteries](https://www.epa.gov/recycle/used-lithium-ion-batteries)
  US EPA. How to dispose of them.

#### Sodium

- [Sodium-ion battery](https://en.wikipedia.org/wiki/Sodium-ion_battery)
  Materials and history.
- [CATL’s 2026 plans](https://carnewschina.com/2025/12/28/catl-confirms-2026-large-scale-sodium-ion-battery-deployment-in-multiple-sectors/)
  CarNewsChina. Company claims.

#### Nickel-Iron

- [Nickel-iron battery](https://en.wikipedia.org/wiki/Nickel%E2%80%93iron_battery)
  Figures and history.
- [Nickel-metal hydride battery](https://en.wikipedia.org/wiki/Nickel%E2%80%93metal_hydride_battery)
  The rechargeable AA.

#### Flow and Air

- [Flow battery](https://en.wikipedia.org/wiki/Flow_battery)
  Types and principles.
- [Vanadium redox battery](https://en.wikipedia.org/wiki/Vanadium_redox_battery)
  Figures.
- [Metal-air batteries](https://en.wikipedia.org/wiki/Iron%E2%80%93air_battery)
  Iron, zinc and others.
- [Form Energy](https://en.wikipedia.org/wiki/Form_Energy)
  The iron-air company.

#### Heat, Water, Motion

- [Thermal energy storage](https://en.wikipedia.org/wiki/Thermal_energy_storage)
  Water, stone, salts and ice.
- [Finland’s sand battery](https://www.euronews.com/2025/06/15/sand-batteries-could-be-key-breakthrough-in-storing-solar-and-wind-energy-year-round)
  Euronews, 2025.
- [Pumped-storage hydroelectricity](https://en.wikipedia.org/wiki/Pumped-storage_hydroelectricity)
  The world's largest store.
- [Flywheel energy storage](https://en.wikipedia.org/wiki/Flywheel_energy_storage)
  Spinning mass.
- [Compressed-air energy storage](https://en.wikipedia.org/wiki/Compressed-air_energy_storage)
  Caverns and heat.
- [Supercapacitor](https://en.wikipedia.org/wiki/Supercapacitor)
  Charge on carbon.

### Readings

- [*Batteries in a Portable World*](https://openlibrary.org/works/OL8823234W)
  Isidor Buchmann, 1997. How each kind of battery behaves, ages and fails, from the founder of Battery University.
- [*The Powerhouse*](https://openlibrary.org/works/OL19993194W)
  Steve LeVine, 2015. The race to build a better battery, told from inside the labs.
