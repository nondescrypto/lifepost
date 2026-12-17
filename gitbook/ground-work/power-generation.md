# Power Generation

Making your own electricity from what the place you live provides.

## Science

What electricity and magnetism are, and how moving one makes the other.

#### Electricity

Charge, and what happens when it moves. Every source on this page ends here.

##### What it is

Electrons carry negative charge, protons positive. Opposites attract. In a metal, some electrons are free to drift, and a voltage pushes them round a loop.

![A battery, a switch and a lamp in a loop. Electrons leave the negative end, pass through the lamp and return to the positive end.](../.gitbook/assets/power-generation/power-generation-01.svg)

*Current is drawn from plus to minus, by a convention older than the discovery of the electron. Electrons really travel the other way round.*

###### A strange fact

The electrons themselves drift slowly, often less than a millimetre a second. The lamp lights almost at once because the electromagnetic field that moves them travels along the wire at a large fraction of the speed of light.

##### Five words

Water in a pipe is a useful picture, though not a perfect one.

| Word | Unit | In the water picture | What it means |
| --- | --- | --- | --- |
| Voltage | volt (V) | Pressure | How hard the charge is pushed |
| Current | ampere (A) | Flow | How much charge passes each second |
| Resistance | ohm (Ω) | A narrow pipe | How much the path holds it back |
| Power | watt (W) | Force of the jet | How fast energy is used or made |
| Energy | watt-hour (Wh) | Water in the bucket | Power over time. 1,000 Wh is 1 kWh |

###### V = I × R

*Ohm’s law*

Voltage is current times resistance. 12 volts across 6 ohms gives 2 amperes.

###### P = V × I

*Power*

Volts times amperes. 12 volts at 2 amperes is 24 watts.

###### E = P × t

*Energy*

Watts times hours. A 24 W lamp for 5 hours uses 120 Wh.

##### AC and DC

Two ways of moving.

###### Direct current

*DC*

Flows one way. Solar panels, batteries, phones and LEDs.

###### Alternating current

*AC*

Swings back and forth, 50 or 60 times a second. Wall sockets, most generators and the grid.

###### Between them

*Converters*

An inverter turns DC into AC. A rectifier, like the one in a phone charger, turns AC into DC. Each step loses a little.

##### Series and parallel

How you join panels or batteries decides what you get. Take two 12 V batteries of 100 Ah.

| Join | How | Result | Energy |
| --- | --- | --- | --- |
| Series | Plus to minus, in a line | 24 V, 100 Ah | 2,400 Wh |
| Parallel | Plus to plus, minus to minus | 12 V, 200 Ah | 2,400 Wh |

###### Why higher voltage helps

Heat lost in a wire grows with the square of the current. Moving 480 watts takes 40 amperes at 12 V, and only 10 at 48 V. A quarter of the current means a sixteenth of the loss in the same wire.

This is why larger home systems use 48 V batteries, and why the grid uses very high voltages over distance.

##### At home

Learn your own numbers before you build anything.

###### Read the label

*Today*

Look for watts. If there are only volts and amperes, multiply them for a rough maximum.

###### Measure

*This week*

A plug-in energy meter shows what each thing really uses, including when it is “off”.

###### Make a list

*One page*

Watts times hours for everything in a day. That total sizes your whole system.

###### Build a circuit

*Hands on*

One AA battery, a 1.5 V bulb and two wires. Then add a second bulb, in series and in parallel.

###### Safety

Treat anything above about 50 volts as able to kill, and less than that when wet. Low-voltage batteries can still cause severe burns and fire if shorted. Fuses protect the wire, so match the fuse to the wire.

Practise on small batteries, never on house wiring.

#### Magnetism

The other face of electricity. Move one and you get the other, and most of the world’s power is made this way.

##### What it is

Moving charge makes a magnetic field. So does the spin of electrons.

###### Permanent magnets

*Iron, ferrite, neodymium*

In a few materials, the spins of countless electrons line up and stay that way.

###### Electromagnets

*Current in a coil*

Wind a wire into a coil and its field adds up. Switch off the current and it is gone.

###### The Earth

*A planet-sized field*

Made by moving, molten iron in the outer core. It turns a compass, and helps shield us from the solar wind.

##### Induction

In 1831 Michael Faraday showed that a changing magnetic field makes a voltage in a coil.

![A bar magnet moves into a coil of wire. A meter joined to the coil shows a voltage.](../.gitbook/assets/power-generation/power-generation-02.svg)

*Hold the magnet still and the meter falls back to zero. Only change makes a voltage.*

###### More voltage

*Three ways*

Move faster, use a stronger magnet, or wind more turns.

###### Nothing is free

*Lenz’s law*

The current makes its own field, which pushes back. You feel it as drag, and that push is the energy you are turning into electricity.

#### Machines

##### Three machines

One principle, used three ways.

###### Generator

*Motion to electricity*

Turn magnets past coils, or coils past magnets.

###### Motor

*Electricity to motion*

The same machine in reverse. Many motors can also generate.

###### Transformer

*Voltage to voltage*

Two coils share a changing field. Twice the turns gives twice the voltage and half the current. It needs AC.

#### Where it is used

##### Where each source uses it

Most differ only in what does the turning.

| Source | What turns the generator |
| --- | --- |
| Wind | Moving air |
| Hydro | Falling or flowing water |
| Coal, gas, nuclear, geothermal | Mostly steam, or hot gas |
| Bicycle or hand crank | You |
| Solar panels | Nothing. Light moves the electrons directly |

###### One thing, not two

In the 1860s James Clerk Maxwell joined electricity and magnetism into one theory. It predicted waves in the electromagnetic field, moving at the speed of light. Light is such a wave, so sunlight on a panel belongs to the same story.

##### At home

Three experiments for a table in the yard.

###### See the field

*Iron filings*

Put a magnet under paper and sprinkle filings on top. Tap gently.

###### Make a magnet

*Nail, wire, battery*

Wind about 50 turns of thin insulated copper wire round an iron nail and touch the ends to one AA battery. A few seconds only, because it gets hot.

###### Make a current

*Coil, magnet, meter*

Wind a few hundred turns round a tube, join it to a multimeter on millivolts, and drop a magnet through.

###### Safety and cost

Keep strong magnets away from children and from pacemakers. Swallowing more than one can be fatal.

The strongest magnets use neodymium, a rare earth whose mining and refining can do serious harm to land and water. Salvage them from old hard drives and motors where you can.

## Generation

The ways of making it: what each uses, how it works, and what you could build at home.

### Solar

#### How to capture energy

More energy reaches the Earth from the sun in a couple of hours than humanity uses in a year. A panel turns a little of it into electricity, with no moving parts.

##### The science

The photovoltaic effect: light frees electrons, and a built-in electric field gives them a direction.

![A solar cell in cross-section. Light frees an electron near the junction. The electron leaves from the top, passes through a lamp and returns at the bottom.](../.gitbook/assets/power-generation/power-generation-03.svg)

*A solar cell from the side, not to scale. The whole wafer is under a fifth of a millimetre thick.*

###### 1. A photon arrives

*Energy*

Light comes in packets. In silicon, a packet needs about 1.1 electronvolts to free an electron. Weaker light passes through or warms the cell.

###### 2. An electron breaks free

*Charge*

It leaves behind a gap, called a hole, which acts like a positive charge.

###### 3. The junction sorts them

*Direction*

Phosphorus makes one side rich in electrons, boron makes the other rich in holes. Where they meet, a field sends electrons one way and holes the other.

###### 4. A circuit lets them home

*Current*

The electrons travel through your lamp to meet the holes again. Each cell gives roughly 0.6 volts, so many are joined in series.

###### Why not 100%?

Sunlight is a mix of colors, and each color carries a different amount of energy. Silicon is tuned to one amount. Here is roughly where the energy in sunlight goes:

###### Too weak

*about 19%*

Infrared light with less than 1.1 electronvolts cannot free an electron. It passes through or becomes heat.

###### Too strong

*about 33%*

Blue light may carry 2.5 or more, but one photon still frees just one electron. The extra energy becomes heat.

###### Lost inside

*about 19%*

Some electrons fall back into holes before they get out, and the cell’s voltage is always lower than the full 1.1.

###### Electricity

*about 29%*

This is the efficiency limit: the most an ordinary silicon cell can reach, even if it is built perfectly.

###### From 29% to the panel on your roof

**Real panels reach about 20 to 25%.** A little more is lost to reflection, the shadow of the metal lines, resistance in the wiring and the gaps between cells.

**Could it go higher?** Yes, by stacking materials tuned to different colors. These tandem cells have passed 30% in the lab, and are only beginning to reach the market.

**Does it matter?** Less than it sounds. The sunlight is free, so efficiency mostly decides how much space you need. In full sun, about 1,000 watts fall on a square metre, and a 22% panel turns 220 of them into electricity.

**Heat matters too.** Panels like bright, cool days. Most lose around 0.3 to 0.4% of their power for each degree Celsius above 25.

##### How it works

From sunlight to a socket. An off-grid system has five parts.

**Panels**Make direct current (DC)

**Charge controller**Protects the battery. MPPT types harvest more than PWM

**Battery**Holds the day for the night

**Inverter**Turns DC into household AC

**Your home**Lights, fridge, pump, tools

###### Off-grid

*Independent*

Panels, battery and careful use. You carry every cloudy day yourself.

###### Grid-tied

*Simplest for a house*

No battery needed. It normally shuts off in a power cut, to protect line workers.

###### Hybrid

*Both*

Grid-tied with a battery, and backup power if it is designed for it.

#### Materials

##### What it is made of

By weight, a typical silicon panel is mostly glass.

| Material | Share | What it does |
| --- | --- | --- |
| Glass | about 76% | Protects the cells and lets light in |
| Polymers | about 10% | Seal the cells and back the panel |
| Aluminium | about 8% | The frame |
| Silicon | about 5% | The cells themselves |
| Copper | about 1% | Carries the current |
| Silver and others | under 0.1% | Fine contact lines. Some panels also contain lead in the solder |

###### Quartz

*Mined*

High-purity quartz is heated with carbon in an arc furnace to make raw silicon.

###### Polysilicon

*Purified*

Refined chemically until almost nothing else is left. This step takes a lot of energy.

###### Ingot and wafer

*Grown and sliced*

Melted at about 1,414°C, grown into a crystal, then cut into thin wafers.

###### Cell and panel

*Assembled*

Doped, coated, printed with contacts, wired together and sealed under glass.

###### The honest cost

**Energy.** A panel repays the energy used to make it in roughly one year, depending on where it is made and used. It then runs for decades.

**People and power.** China holds over 80% of every main manufacturing stage. The US Department of Labor reports forced labour in polysilicon made in Xinjiang. Ask sellers where the polysilicon comes from, or buy used.

#### Lifespan

##### How long it lasts

Panels fade slowly. The parts around them usually go first.

| Part | Typical life | What to know |
| --- | --- | --- |
| Panels | 25–30 years or more | The median loss is about 0.5% a year, which leaves roughly 88% after 25 years. Whole systems in the field lose more, about 0.75%, and hot climates are harder on them |
| Inverter | 10–15 years | Plan to replace it once |
| Charge controller | 10–15 years | Keep it cool and dry |
| Lithium iron phosphate battery | 10–15 years | Do not charge it below freezing unless it is built for that |
| Lead-acid battery | 3–7 years | Cheaper. Dislikes deep discharge |
| Mounts | 25 years or more | Galvanised steel or aluminium |

**Care.** Keep shade off, rinse away heavy dust when the glass is cool, and check the cables and bolts once a year.

#### Recycling

##### What happens at the end

Most of a panel can be recycled. Often it is not, because the valuable parts are thin and hard to reach.

**Test and reuse**Many retired panels still work

**Take apart**Frame, junction box and cable come off first

**Separate**Heat, blades, crushing or chemicals free the glass from the cells

**Recover**Glass, aluminium and copper. With further treatment, silicon and silver too

###### The easy part

*Glass, aluminium, copper*

Most of the weight. Ordinary recyclers can handle much of it.

###### The hard part

*Silicon and silver*

Needs specialised plants. In simpler processes the cells are burned or lost.

###### The gap

*Money and rules*

Industry estimates put US recycling at about $15–45 a panel, against $1–5 for landfill. The EU treats panels as electronic waste, and producers must fund take-back.

###### What you can do

Buy panels that will last. Reuse before recycling: an old panel can still run a pump or a shed. Never break panels or put them in household waste. Ask the seller about take-back before you buy.

##### At home

Start small, learn, then grow.

###### One panel

*100–200 W*

Phones, lights, a fan or a small pump. A panel, a controller, a fused battery. The best teacher.

###### Plug-in solar

*Up to about 800 W*

One or two panels and a small inverter that plugs into the home. Common in Germany, not allowed everywhere. Check your local rules.

###### Ground mount

*2–4 kW*

Roughly 5 to 10 panels, and 10 to 20 square metres of glass plus space between rows. A serious share of an efficient home.

###### What could you make?

> Interactive on the website; anything shown below uses its default settings.

Peak sun hours measure how much sun a place gets, not how long the day is. Look yours up in the [Global Solar Atlas](https://globalsolaratlas.info/) (a yearly figure divided by 365) and size for your darkest month.

###### 1. Use less

*First*

Add up what you use in a day, in watt-hours. Every one you save is one you need not make.

###### 2. Watch the shade

*A day, in each season*

Note what is in full sun from 9 to 3. A little shade on one panel can cost a lot.

###### 3. Face the sun

*Aim*

Toward the equator: south in the north, north in the south. A tilt close to your latitude is a good start.

###### 4. Check the rules

*Before buying*

Permits, grid connection, setbacks, and what your insurer says.

###### 5. Anchor it

*Wind*

A panel is a sail. Use ground screws, posts or enough ballast.

###### 6. Match the parts

*Design*

Panel voltage rises in the cold. Keep it within the limit of the controller or inverter.

###### 7. Measure

*Always*

Log what you make and use for a month. Then decide what to add.

###### Safety

Panels are live whenever there is light. Batteries can deliver enough current to start a fire. Fuse every battery, use cable and switches rated for DC, and earth the system as your code requires.

Anything that connects to house wiring or the grid is work for a licensed electrician. Never feed a house through an improvised plug.

### Wind

#### How to capture energy

The sun warms the Earth unevenly, warm air rises, cooler air moves in, and the planet’s turning bends its path. Wind is sunlight in motion.

##### The science

Air has weight, about 1.2 kilograms per cubic metre at sea level. When it moves, it carries energy.

![A wind turbine from the side. Fast air arrives in a narrow stream, slows at the rotor and leaves in a wider, slower stream.](../.gitbook/assets/power-generation/power-generation-04.svg)

*The rotor slows the air, so the air spreads out behind it. The energy it gives up is what you can use.*

###### 1. Lift

*Like a wing*

Air flowing over a shaped blade makes a force across the flow. That force, more than a simple push, turns the rotor.

###### 2. Area

*Diameter squared*

Double the blade length and you sweep four times the area, for four times the power.

###### 3. Speed

*Cubed*

Double the wind speed and there is eight times the power. Nothing matters more.

###### 4. Induction

*Magnets and coils*

The rotor turns magnets past coils. See Magnetism.

###### P = ½ ρ A v³

Power is half the air density, times the swept area, times the wind speed cubed. For each square metre of rotor:

| Wind speed | Feels like | Power in the wind |
| --- | --- | --- |
| 3 m/s | Leaves rustle | about 17 W |
| 5 m/s | Leaves and small twigs keep moving | about 77 W |
| 7 m/s | Small branches move | about 210 W |
| 10 m/s | Small trees sway | about 610 W |

###### Why not 100%?

Here is roughly where the energy in the wind goes:

###### Must keep moving

*about 41%*

Air that stopped would block the air behind it. So at least 41% of the energy has to pass through or around. This is the Betz limit.

###### Lost in the machine

*about 14%*

Drag on the blades, swirling air at the tips and in the wake, and friction and heat in the gears and generator.

###### Electricity

*about 45%*

About what a good large turbine reaches at its best wind speed. The limit for any open rotor is 59.3%.

###### What it means for you

Small turbines usually turn 20 to 30% of the wind’s energy into electricity at their best, and less over a whole year. Because speed is cubed, a better site beats a better machine.

##### How it works

From moving air to a socket.

**Rotor**Usually three blades

**Generator**Small ones are often driven directly. Many large ones use a gearbox

**Controller and dump load**Charges the battery, and burns off the extra so the rotor never runs free

**Battery or grid**Holds it or shares it

**Inverter**Makes household AC

###### Horizontal axis

*The familiar shape*

The most efficient. It turns to face the wind, and needs clean, steady air.

###### Vertical axis

*Savonius, Darrieus*

Takes wind from any side. Usually makes less for its size, and makes a fine teaching project.

###### Storm protection

*Furling, pitch, brake*

Every turbine needs a way to shed power in high wind.

#### Materials

##### What it is made of

Large turbines, by weight.

| Material | Share | Where |
| --- | --- | --- |
| Steel | 66–79% | Tower, shaft and frame |
| Fibreglass, resin or plastic | 11–16% | Blades and the generator housing |
| Iron or cast iron | 5–17% | Hub and castings |
| Copper | about 1% | Generator and cables |
| Aluminium | 0–2% | Housing and fittings |

###### The honest cost

**Energy.** Studies of large turbines find they repay the energy used to make them in under a year. Poorly sited small ones may take far longer, or never manage it.

**Foundations.** Large turbines also need a great deal of concrete, which is not in the table.

**Rare earths.** Many use neodymium magnets, with the mining costs described under Magnetism.

**Wildlife.** A USGS-led study estimated over 1.5 million bat deaths a year at US wind farms since 2021. Estimates for birds run to the hundreds of thousands, far fewer than from buildings and cats. Siting matters, and so does slowing rotors on calm nights, when bats are most at risk.

#### Lifespan

##### How long it lasts

It has moving parts, outdoors, in the windiest place you can find. Expect to look after it.

| Part | Typical life | What to know |
| --- | --- | --- |
| Large turbine | 20–25 years | Often extended, or replaced with a bigger one |
| Small turbine | 10–20 years | Depends on quality, site and care |
| Blades | 10–20 years or more | The leading edge wears. Inspect for cracks |
| Bearings | 5–15 years | Listen for new noises |
| Controller and inverter | 10–15 years | Plan to replace them once |
| Tower and guy wires | 20 years or more | Check tension, bolts and rust every year |

#### Recycling

##### What happens at the end

Most of a turbine is metal, and easy to recycle. The blades are the problem.

###### The easy part

*85–90%*

Steel, iron, copper and aluminium. This share leaves out the foundation and buried cables.

###### The hard part

*Blades*

Glass fibre locked in a resin that will not melt. Made to last, and hard to take apart.

###### The ways through

*Today*

Burning in cement kilns, where the ash replaces raw material. Grinding for filler. Reuse as bridges, shelters and walls.

###### Where it is going

Germany, Austria, Finland and the Netherlands are reported to ban blades from landfill. New resins that can be dissolved or melted are being tried, so future blades may come apart cleanly.

**At small scale.** Wooden blades can be carved, oiled and repaired at home, and wood is easier to part with than fibreglass.

##### At home

An honest answer: most small yards are poor places for wind. Find out before you spend.

###### Good signs

Open land of at least half an acre. An average wind of 10 mph (4.5 m/s) or more at the height of the rotor. A tower that puts the blades at least 30 feet (9 m) above anything within 500 feet (150 m). Rules that allow it, and neighbours who agree.

**If not.** In a UK trial of 39 turbines mounted on buildings, most in towns and suburbs made under 25 kWh a year for each square metre of rotor. Good rural sites made 100 to 280. In town, solar is nearly always the better choice, or a share in a community turbine.

###### What could you make?

> Interactive on the website; anything shown below uses its default settings.

A rough estimate that assumes a typical spread of wind speeds. Look up your place in the [Global Wind Atlas](https://globalwindatlas.info/), then expect less: its lowest height is 10 metres, and it cannot see your trees and fences.

###### 1. Look

*Today*

Flags, bent trees, where the snow drifts. Local airport records help.

###### 2. Measure

*Months, ideally a year*

Put an anemometer on a pole at the height you plan to use.

###### 3. Check the rules

*Before buying*

Many places limit height to about 35 feet. Ask about noise and setbacks too.

###### 4. Go high

*Not on the roof*

Roof air is turbulent, and the house carries the vibration. In open country, doubling the height gives roughly a third more power.

###### 5. Ignore the big number

*Rated power*

It is reached only in strong wind. Compare swept area and yearly kWh at your average speed.

###### 6. Pair it with solar

*Balance*

In many climates winter is windier and summer sunnier, so they cover for each other.

###### A first project

*Under a metre*

A small rotor on a salvaged motor, lighting an LED. It teaches everything on this page.

###### Build your own

*2–4 m rotor*

Hugh Piggott’s open designs use carved wooden blades and hand-wound coils. Learn with a group or a course first.

###### Safety

Never stand under or near a spinning rotor, and never climb a tower alone or untrained. A tilt-down tower lets you work on the ground. Keep the whole fall zone clear of houses, paths and power lines.

Never disconnect a spinning turbine from its load: it can overspeed and break apart. Have the tower and the grid connection checked by professionals.

### Hydro

#### How to capture energy

The sun lifts water as vapour, it falls as rain, and gravity brings it home. A turbine borrows some of that fall.

##### The science

Two things make the power: how far the water falls, called head, and how much of it there is, called flow.

![Water leaves a stream high on a hill, runs down a pipe to a turbine and returns to the stream. The height between is the head.](../.gitbook/assets/power-generation/power-generation-05.svg)

*Water is borrowed, not used up. It goes back to the stream below the turbine.*

###### 1. Head

*Height*

Double the fall and you double the power.

###### 2. Flow

*Litres a second*

Double the water and you double the power.

###### 3. Pressure or push

*Two kinds of turbine*

Some are struck by a fast jet. Others sit inside the moving water.

###### 4. Induction

*Magnets and coils*

The shaft turns a generator. See Magnetism.

###### P = 9.81 × Q × H

Watts in the water are 9.81, times the litres a second, times the metres of fall. One litre a second falling ten metres carries about 98 watts.

###### Why not 100%?

A large, modern hydro turbine is among the most efficient machines we have:

###### Lost

*about 10%*

Friction in the pipe, swirl in the water leaving the turbine, and a little heat in the generator.

###### Electricity

*about 90%*

What a good large plant can reach. No limit like the one for wind applies, because the water is enclosed.

###### What it means for you

Small systems lose more. Expect about half of the water’s energy to arrive as electricity. But a stream runs day and night, so a small steady output adds up.

##### How it works

A small run-of-river system needs no large dam.

**Intake and screen**Takes some of the stream, keeps out leaves and fish

**Pipe (penstock)**Carries the water down and builds pressure

**Turbine and generator**Turn pressure and speed into power

**Controller and dump load**Use up the extra, so the turbine never runs free

**Battery, inverter, home**As with solar

###### Pelton and Turgo

*High head, low flow*

A jet strikes cups on a wheel. The usual choice for a steep hillside.

###### Crossflow and Francis

*Middle ground*

Crossflow is simple and sheds leaves. Francis is the workhorse of large dams.

###### Kaplan, screw and wheel

*Low head, high flow*

For rivers and old mill sites. Archimedes screws turn slowly and can be gentler on fish.

###### Dam

*Stores water*

Power on demand, at the cost of a drowned valley.

###### Run-of-river

*Takes it as it comes*

Less storage and usually less harm, but it follows the seasons.

###### Pumped storage

*A water battery*

Pump uphill when power is plentiful, and let it fall when it is needed. Most get back about 70–80%.

#### Materials

##### What it is made of

Mostly simple, heavy, long-lasting things.

| Part | Material | Note |
| --- | --- | --- |
| Dam or weir | Concrete, rock, earth | Cement is the main carbon cost of building |
| Penstock | Steel, HDPE or PVC | In a small system, often the largest cost. Keep PVC out of the sun |
| Turbine runner | Bronze or stainless steel | Small ones may be plastic |
| Generator | Copper, steel, sometimes magnets | As in wind |
| Screen | Stainless steel | Cleaning it is the main chore |

###### The honest cost

**Rivers.** Dams block fish, trap sediment, change water temperature and have displaced millions of people.

**Methane.** Flooded plants rot and release it. The IPCC median is 24 g of CO₂ equivalent per kWh, but that leaves out some reservoir carbon. One study found a median near 100, with enormous variation. Warm, shallow reservoirs tend to be worst.

**Failure.** Dam collapses are rare and terrible. The Banqiao failure in China in 1975 killed somewhere between 26,000 and 240,000 people.

#### Lifespan

##### How long it lasts

The longest of any source here, if it is looked after.

| Part | Typical life | What to know |
| --- | --- | --- |
| Large dam | 50–100 years or more | Silt slowly fills the reservoir. About 85% of US dams were over 50 years old in 2020 |
| Large turbine | 30–50 years | Then refurbished |
| Small turbine | 15–30 years | Grit wears the runner |
| Bearings | 5–10 years | Cheap, and worth keeping spare |
| Penstock | 25–50 years | Protect it from frost, sun and falling trees |

#### Recycling

##### What happens at the end

Steel, copper and bronze recycle well. The river is the larger question.

###### The easy part

*Metals*

Runners, shafts and generators are worth good money as scrap.

###### The hard part

*Concrete and silt*

Concrete can be crushed for fill. Decades of sediment must be released or removed with care.

###### The hopeful part

*Dam removal*

Four dams on the Klamath River in the US were taken out by 2024, and salmon returned upstream within weeks.

##### At home

If you have a stream with a drop, this may be the best source you can have. Most yards do not.

###### Good signs

Water that runs all year. A fall of at least a few metres within reach of a pipe. The legal right to use it. A short run to the house.

**What about rain from the roof?** A 100 m² roof with a metre of rain a year and a 5 metre drop carries about 1.4 kWh, in the whole year. Keep the rain for the garden.

###### What could you make?

> Interactive on the website; anything shown below uses its default settings.

Use the flow of the driest month, and take only part of the stream. In US units, head in feet times gallons a minute, divided by 10, gives a rough number of watts.

###### 1. Watch

*A full year*

Know the stream in drought and in flood.

###### 2. Measure the head

*A hose and a gauge*

Every 10 metres of fall gives about 1 bar, or 14 psi, in a full, still pipe.

###### 3. Measure the flow

*Bucket and watch*

Catch the whole stream and time it. Use a float or a weir for larger ones.

###### 4. Ask permission

*Before digging*

Water rights, fish, neighbours downstream. Even tiny systems may need a permit.

###### 5. Size the pipe

*Wide is better*

A narrow pipe wastes head as friction.

###### 6. Leave water in

*Always*

The stream was home to others first.

###### Safety

Moving water and intakes can trap people and animals. Screen and fence them. Close valves slowly, since stopping water suddenly can burst the pipe. Have the electrical work checked, as water and wiring are close together.

### Fossil Fuels

#### How to capture energy

Coal, oil and gas are ancient life, buried and cooked for millions of years. They built the modern world, and burning them is heating it.

##### The science

Plants stored sunlight by joining carbon and hydrogen. Burning joins them to oxygen again and lets the energy out as heat.

![Fuel heats water in a boiler. Steam turns a turbine and generator, is cooled back to water in a condenser, and returns to the boiler.](../.gitbook/assets/power-generation/power-generation-06.svg)

*The same steam loop serves coal, nuclear, some geothermal and many solar thermal plants. Only the fire changes.*

###### Coal

*Mostly carbon*

Ancient swamp forests, pressed into rock. The most carbon for each unit of heat.

###### Oil

*Liquid chains*

Mostly from tiny sea life. Dense, pourable, and hard to replace in transport.

###### Gas

*Mostly methane*

Burns the cleanest of the three, but leaks warm the planet strongly.

###### Why not 100%?

In an average US coal plant, for every 100 units of heat in the fuel:

###### Heat thrown away

*about 67%*

Any engine that runs on heat must give some to a cold place. The rest goes up the chimney or is lost in the machinery.

###### Electricity

*about 33%*

Gas plants that use the heat twice average about 45% in the US. The best pass 60%, by the way makers usually measure.

###### What it means for you

Burning fuel far away to make electric heat wastes much of it. A heat pump, or a plant that also warms nearby homes, gets far more from the same fuel.

##### How it works

From the ground to a socket.

**Extract**Mine or drill

**Process and move**Wash, refine, pipe or ship

**Burn**Boiler, gas turbine or engine

**Turn a generator**The same coils and magnets

**Grid**Wires to your home

#### Materials

##### What it is made of

The plant is steel and concrete. What sets it apart is that it must be fed for ever.

###### Plant

*Built once*

Steel, concrete, copper, and tough alloys in the hottest parts.

###### Fuel

*Every day*

Around half a kilogram of coal for each kWh.

###### Water

*Often a great deal*

For cooling, unless the plant is air-cooled.

###### Side by side

| Source | Deaths per TWh | CO₂ equivalent, g per kWh |
| --- | --- | --- |
| Coal | 24.6 | 820 |
| Oil | 18.4 | not listed by the IPCC |
| Gas | 2.8 | 490 |
| Hydro | 1.3 | 24 |
| Wind | 0.04 | 11 |
| Nuclear | 0.03 | 12 |
| Solar | 0.02 | 41–48 |

Deaths cover accidents and air pollution, from Our World in Data, which says the fossil figures are probably too low. Hydro is mostly one dam failure. Emissions are IPCC medians from 2014, over the whole life of each source.

###### The honest account

**What they gave.** Cheap, dense, storable energy. Fertiliser, medicine, transport and light for billions.

**What they cost.** Polluted air, warming, spills, scarred land, and wars in which oil played a part.

**Where we are.** In 2025 fossil fuels still made about 57% of the world’s electricity, down from about 67% in 2015. Coal fell below a third.

#### Lifespan

##### How long it lasts

The plants last decades. The carbon dioxide lasts far longer.

| Thing | Typical life | What to know |
| --- | --- | --- |
| Coal plant | 40–50 years | Many are closing sooner |
| Gas plant | 25–40 years | Turbines are rebuilt along the way |
| Portable generator | 1,000–3,000 hours | Depends greatly on oil changes |
| Stored petrol | 3–12 months | Stabiliser helps. Propane keeps for years |
| CO₂ in the air | Centuries and more | Part of it stays for thousands of years |

#### Recycling

##### What happens at the end

Fuel can be burned only once. The plant can be recycled, and the rest has to be cared for.

###### Plant

*Mostly metal*

Steel and copper are recycled. Old sites have good grid connections, useful for batteries and solar.

###### Ash

*Holds toxic metals*

Some goes into concrete. Much sits in ponds and landfills.

###### Wells and mines

*Left behind*

Unplugged wells can leak methane for decades.

##### At home

You probably use these already. The practical work is using less, and using what remains safely.

###### 1. Seal and insulate

*First*

The cheapest fuel is the fuel you do not need.

###### 2. Change the big three

*As they wear out*

Heating, hot water and the car are the largest uses in most homes.

###### 3. Keep a small backup

*If you need one*

A generator charging a battery for a few hours burns far less than one idling all day.

###### Safety

**Carbon monoxide kills without a smell.** Never run a generator, grill or camp stove indoors, in a garage or near a window. Keep generators at least 20 feet (6 m) from the house, exhaust pointing away, and fit carbon monoxide alarms.

Never plug a generator into a wall socket: it can kill a line worker. Have a transfer switch fitted. Let the engine cool before refuelling. If you smell gas, leave first, then call.

### Nuclear

#### How to capture energy

The heart of an atom holds millions of times more energy than its chemistry. Splitting heavy atoms makes about 9% of the world’s electricity.

##### The science

A slow neutron enters a uranium-235 nucleus. It wobbles, splits, and lets go of heat and more neutrons.

![A neutron strikes a uranium nucleus, which splits into two smaller nuclei and releases neutrons that can split more.](../.gitbook/assets/power-generation/power-generation-07.svg)

*Each split frees two or three neutrons. A steady reactor lets exactly one, on average, go on to split another atom.*

###### 1. Fission

*Splitting*

The pieces weigh slightly less than the whole. The missing mass became energy: E = mc².

###### 2. Chain reaction

*One leads to one*

Control rods soak up neutrons to slow it or stop it.

###### 3. Moderator

*Slowing neutrons*

Water in most reactors. Slow neutrons split uranium-235 far more easily.

###### 4. Decay heat

*It does not stop at once*

The fragments stay hot after shutdown, so cooling must continue. Losing it caused the Fukushima meltdowns.

###### Why not 100%?

A reactor is a way to boil water, so it meets the same limit as any heat engine:

###### Heat thrown away

*about 67%*

Released to a river, the sea or a cooling tower. The white plume is water.

###### Electricity

*about 33%*

Reactor steam is kept cooler than in the best coal plants, which limits it.

###### Fusion, the other way

Joining light atoms powers the sun. In 2022 a US laboratory got more energy out of a fusion target than its lasers put in, though far less than the lasers drew from the grid. No fusion plant yet supplies electricity.

##### How it works

The most common type is the pressurised water reactor.

**Fuel rods**Heat the water around them

**Primary loop**Water under high pressure, so it does not boil

**Steam generator**Passes the heat to separate, clean water

**Turbine and generator**The same steam loop

**Containment**Thick steel and concrete around the reactor

#### Materials

##### What it is made of

Very little fuel, and a great deal of concrete and care.

| Material | Where | Note |
| --- | --- | --- |
| Uranium | Fuel | Mined, then enriched from 0.7% to about 3–5% uranium-235 |
| Zirconium alloy | Fuel tubes | Lets neutrons through |
| Steel | Vessel and pipes | The vessel sets much of the plant’s life |
| Concrete | Containment and shielding | Most of the weight |
| Boron, cadmium or hafnium | Control | They absorb neutrons |

###### The honest account

**For.** Steady, very low carbon, small in land and fuel. Counting Chernobyl and Fukushima, deaths per unit of electricity are close to wind and solar.

**Against.** Slow and costly to build, with many projects far over budget. Waste that outlives civilisations. Accidents are rare but can empty whole towns. Uranium mining has harmed communities, the Navajo among them, and the technology has ties to weapons.

Thoughtful people weigh these differently.

#### Lifespan

##### How long it lasts

Longer than first planned.

| Part | Typical life | What to know |
| --- | --- | --- |
| Reactor | 40–60 years | Some in the US are licensed for 80 |
| Fuel | 3–6 years in the reactor | About a third is swapped at each refuelling |
| Dry casks | Decades | A holding place, not a final one |
| Decommissioning | 10–60 years | Paid for from money set aside while running |

#### Waste

##### What happens to the waste

Used fuel is solid, small in volume, and dangerous for a very long time.

###### About 96%

*Uranium*

Can be recovered, though using it again is costly.

###### About 1%

*Plutonium*

Can be made into new fuel, as France does. It also raises weapons concerns.

###### About 3%

*Fission products*

The fierce part. Much of it fades over a few hundred years, some of it takes far longer.

**Pool**Several years under water

**Dry cask**Steel and concrete, cooled by air

**Deep rock**The long-term plan

###### The first deep home

In October 2026 Finland granted an operating licence for Onkalo, the world’s first permanent deep repository for used fuel. Final tests must be approved before burial begins.

##### At home

There is no backyard version, and there should not be. Gathering radioactive material is dangerous and usually illegal. These are worth doing instead.

###### Test for radon

*The useful one*

A natural radioactive gas from the ground, and a leading cause of lung cancer. Kits are cheap, and it can be fixed.

###### See background radiation

*A cloud chamber*

Alcohol vapour over dry ice shows trails from natural particles. No source is needed. Use gloves, fresh air and no flames, with an adult in charge.

###### Use the reactor you have

*150 million km away*

Solar panels run on fusion.

###### Safety

Never open a smoke detector: many hold a little americium. If you live near a plant, know the local emergency plan.

### Geothermal

#### How to capture energy

The Earth is still warm from its birth, and natural radioactive decay keeps adding heat. It rises day and night, in every season.

##### The science

Away from the edges of tectonic plates, the ground warms by about 25 to 30°C for each kilometre down. Near volcanoes it is far quicker.

![Hot water rises from a deep well to a power plant and cooler water is returned down a second well.](../.gitbook/assets/power-generation/power-generation-08.svg)

*Putting the water back keeps the pressure up and keeps its salts and gases underground. Not to scale.*

###### Deep heat

*Kilometres*

Hot enough for steam and electricity, where the rock allows it.

###### Warm water

*Hundreds of metres*

Baths, greenhouses and whole districts, as in Iceland.

###### Shallow ground

*The top few metres*

Steady, at roughly 7 to 24°C depending on place. This is mostly stored sunshine, not deep heat.

###### Why not 100%?

The water is much cooler than a boiler’s steam, so less of its heat can become motion. A typical modern plant:

###### Stays as heat

*about 88%*

Returned to the ground or the air. Some plants use it to warm homes first.

###### Electricity

*about 12%*

Typically 10–13% for the common binary type. The heat is free, so low efficiency matters less.

###### What it means for you

For heat, the picture turns round. A ground-source heat pump moves 3 to 6 units of heat for each unit of electricity, because it carries heat more than it makes it.

##### How it works

Three kinds of power plant, and one for homes.

###### Dry steam

*Rare*

Steam from the ground drives the turbine directly.

###### Flash

*Very hot water*

Pressure drops, and some of the water becomes steam.

###### Binary

*Moderate heat*

The hot water boils another fluid in a closed loop. The most common new type.

###### Heat pump

*For homes*

A buried loop, and a machine like a refrigerator that runs both ways.

###### Making it work in more places

Enhanced geothermal cracks hot, dry rock and sends water through it. Fervo’s Cape Station in Utah began commercial operation in September 2026. It can cause small earthquakes: a project in Basel was stopped after tremors up to magnitude 3.4, and accounts of the seismic risk at Cape Station differ.

#### Materials

##### What it is made of

Most of the cost is the hole.

| Part | Material | Note |
| --- | --- | --- |
| Wells | Steel casing and cement | Hot, salty water corrodes them |
| Plant | Steel, copper, sometimes titanium | Heat exchangers are the key part |
| Working fluid | Pentane, butane or similar | Kept in a closed loop |
| Home loop | HDPE pipe, water and antifreeze | Use a food-safe antifreeze, such as propylene glycol |
| Heat pump | Steel, copper, refrigerant | Refrigerants are strong greenhouse gases if they leak |

#### Lifespan

##### How long it lasts

The ground part outlives the machine.

| Part | Typical life | What to know |
| --- | --- | --- |
| Power plant | 30 years or more | Some fields have run far longer |
| Wells | 20–30 years | Fields cool if heat is drawn faster than it returns |
| Heat pump | 20–25 years | Indoors, so it is sheltered |
| Ground loop | 50 years or more | It can serve a second and third heat pump |

#### Recycling

##### What happens at the end

Little waste, if the fluids go back down.

###### Metals

*Recycled*

Pipe, turbines and heat exchangers.

###### Wells

*Plugged*

Sealed with cement to protect groundwater.

###### Brine and scale

*Handle with care*

May hold arsenic or other minerals. Some brines hold lithium, which people are learning to recover.

##### At home

You almost certainly cannot make electricity this way at home. You can use the steady ground for heating, cooling and storing food.

###### Root cellar

*A shovel and good drainage*

The simplest use of all. Cool in summer, above freezing in winter.

###### Sunken greenhouse

*A weekend to a season*

Earth on the sides softens cold nights. Plan for drainage and walls that will not collapse.

###### Horizontal loop

*Needs open ground*

Trenches about 1–2 m deep. Cheaper, but it digs up the yard.

###### Vertical loop

*Fits a small yard*

Boreholes tens of metres deep or more, by a licensed driller.

###### 1. Insulate

*First*

A smaller need means a smaller loop.

###### 2. Know your ground

*Ask a driller*

Soil, rock and water change the cost.

###### 3. Compare

*With an air-source heat pump*

Often much cheaper to fit, and good enough.

###### 4. Look for help

*Grants and neighbours*

A shared loop can cut the cost.

###### 5. Use a trained installer

*Always*

Good sizing matters more than the brand.

###### Safety

Never enter an unsupported trench deeper than your waist: soil can bury you in seconds. Call before you dig, to find buried lines. Vent cellars, test for radon, and leave refrigerant to licensed people.

### Human Power

#### How to capture energy

The oldest engine. It runs on food, repairs itself, and is better at doing work directly than at making electricity.

##### The science

Food is sunlight stored by plants. Muscles turn it into movement, and you feel the rest as warmth.

| Who | Mechanical power | For how long |
| --- | --- | --- |
| Steady manual work | about 75 W | An eight-hour day |
| A fit adult | 50–150 W | An hour of hard effort |
| An elite cyclist | around 440 W | An hour |
| A track sprinter | over 2,000 W | Seconds |

###### Why not 100%?

From food to a charged battery, roughly:

###### Body heat

*about 75%*

Muscles average about 25% over many minutes. That is why you warm up.

###### Lost in the machine

*about 12%*

Belts, generator, electronics and battery lose about half of what your legs give.

###### Electricity

*about 13%*

An hour at a strong 200 W gives perhaps 100 Wh. Most people manage half that or less.

###### What it means for you

A UK home uses about 8 to 10 kWh a day. At 50 Wh an hour, you would pedal for 160 hours or more to cover one day. It teaches respect for a light switch. Pedalling straight into a pump or mill skips the electrical losses.

##### How it works

A pedal generator.

**You**Legs are far stronger than arms

**Pedals and belt**Speed up the turning

**Generator**A permanent magnet motor run backwards

**Controller**Holds the voltage steady. Pedalling is uneven

**Battery**Then lights, phones and radio

#### Materials

##### What you need

Most of it can be found second-hand.

###### Frame

*An old bicycle*

With a stand that holds the back wheel clear.

###### Motor

*Permanent magnet DC*

From a treadmill or scooter. It becomes the generator.

###### Electronics

*Small*

A blocking diode, a fuse, and a charge controller suited to the generator and battery.

###### Battery

*12 V*

LiFePO₄ with built-in protection is a good choice.

#### Lifespan

##### How long it lasts

With oil and new parts, a lifetime.

| Part | Typical life | What to know |
| --- | --- | --- |
| Bicycle frame | Decades | Keep it dry |
| Chain or belt | A few years | Cheap to replace |
| Motor brushes | Hundreds to thousands of hours | Often replaceable |
| Hand-crank gadgets | Varies widely | The small battery inside usually fails first |
| You | A long time | Use is maintenance |

#### Recycling

##### What happens at the end

Steel, aluminium and copper all recycle well. Better still, the parts become someone else’s bicycle. Take batteries to a collection point.

##### At home

Use muscle for the work itself, and keep the generator for learning and emergencies.

###### Ride

*The best use*

A bicycle moves a person on less energy than walking.

###### Grind and thresh

*Pedal or hand mill*

Flour for a family is within reach.

###### Lift water

*Treadle or rope pump*

Can water a garden.

###### Wash clothes

*Pedal drum or plunger*

Good exercise, no electricity.

###### Cut and dig

*Scythe, broadfork*

Quiet, and good for the soil.

###### Keep in touch

*Crank radio and light*

Worth having in any emergency kit.

###### What could you make?

> Interactive on the website; anything shown below uses its default settings.

###### Safety

Guard chains, belts and flywheels from fingers, hair and clothing. Fuse the battery. Build up slowly, and ask a doctor first if you have a heart condition.

### Hydrogen Cells

#### How to capture energy

A fuel cell joins hydrogen with oxygen and gives electricity, heat and water. But there are few wells of hydrogen. It usually has to be made, so treat it as a way to store energy.

##### The science

It is a controlled meeting. Hydrogen’s electrons must go round through your circuit to reach the oxygen.

![Hydrogen enters at the left. Its protons cross the membrane while its electrons travel through a lamp. They meet oxygen at the right and form water.](../.gitbook/assets/power-generation/power-generation-09.svg)

*A proton exchange membrane fuel cell. The grey layers are the electrodes, coated with a little platinum.*

###### 1. Split

*Anode*

Platinum helps hydrogen part into protons and electrons.

###### 2. Sort

*Membrane*

Protons pass through. Electrons cannot.

###### 3. Work

*Circuit*

The electrons go round through your lamp. One cell gives about 0.6 to 0.7 volts under load.

###### 4. Join

*Cathode*

Protons, electrons and oxygen become water.

###### Why not 100%?

Start with 100 units of solar electricity, make hydrogen, store it, then make electricity again:

###### Splitting water

*about 30%*

An electrolyser needs 50–55 kWh for each kilogram of hydrogen.

###### Compressing

*about 7%*

Hydrogen is very light, so it must be squeezed or chilled. Liquefying costs far more.

###### In the fuel cell

*about 31%*

Cells are 40–60% efficient. The rest is heat, which can warm a building.

###### Electricity again

*about 32%*

The World Nuclear Association gives 40% as the most to expect.

###### What it means for you

A lithium battery gives back around 85 to 90%. Use a battery for days. Hydrogen makes most sense for seasons, and for steel, fertiliser, ships and other things that batteries suit poorly.

##### How it works

A complete system.

**Solar or wind**The real source

**Electrolyser**Splits purified water

**Storage**Pressure tank or metal hydride

**Fuel cell**Makes DC power and heat

**Battery and inverter**Handle quick changes

###### Grey

*Most of it today*

From natural gas or coal, releasing CO₂.

###### Blue

*Same, with capture*

As good as its capture rate and its gas leaks.

###### Green

*From renewable power*

Low-emissions hydrogen of all kinds is still under 1% of world production.

#### Materials

##### What it is made of

Thin layers, stacked like pages.

| Part | Material | Note |
| --- | --- | --- |
| Catalyst | Platinum on carbon | Scarce and costly. Mostly mined in South Africa |
| Membrane | Fluorinated polymer | A kind of PFAS, which lasts in nature |
| Gas layer | Carbon paper | Spreads the gas |
| Plates | Graphite or coated steel | Most of the weight |
| Electrolyser | Nickel, or platinum and iridium | Iridium is rarer than platinum |
| Tank | Carbon fibre or steel | Made and tested for hydrogen only |

#### Lifespan

##### How long it lasts

Counted in running hours.

| Part | Typical life | What to know |
| --- | --- | --- |
| Vehicle fuel cell | 5,000–10,000 hours or more | Starts and stops wear it |
| Stationary fuel cell | 20,000–60,000 hours | Steady running suits it |
| Electrolyser stack | 40,000–80,000 hours | Needs very pure water |
| Carbon fibre tank | 15–20 years | Has an expiry date |

#### Recycling

##### What happens at the end

The platinum makes it worth the trouble.

###### The easy part

*Platinum, steel*

Precious metal refiners can recover most of the platinum.

###### The hard part

*Membrane*

Burning fluorinated plastic releases toxic gas, so it needs special treatment.

###### The tank

*Carbon fibre*

Hard to recycle, like turbine blades.

##### At home

Learn with it at a small scale. For running a home, a battery is cheaper, simpler and safer today.

###### A classroom kit

*Start here*

A small reversible cell splits a few drops of water, then runs a tiny fan. It shows the whole story on a table.

###### A packaged system

*Rare and costly*

Some homes have them. They need professional design, permits and gas detection.

###### Put solar first

*The better step*

Panels and a LiFePO₄ battery do the daily work.

###### Safety

Hydrogen leaks easily, has no smell, burns with a nearly invisible flame and ignites over a wide range of mixtures with air. Do not build your own electrolyser, and never collect or store the gas at home. Use a bought kit, follow its instructions, and keep it in fresh air away from flames.

Never add table salt to the water: it can make chlorine gas.

### More

#### More ways

Some are old, some are young, and a few suit a small yard well.

##### Biogas

Microbes eat food scraps and manure where there is no air, and breathe out methane. What remains is fertiliser.

**Feed**Scraps, manure and water

**Digester**Sealed and warm, ideally near 35°C

**Gas holder**Low pressure

**Scrub**Remove hydrogen sulphide

**Stove**Cooking is the best use

###### How much

*About 6 kWh of heat*

In each cubic metre of gas. India’s programme suggests a 2 m³ plant to cook for a family of five.

###### Lifespan

*5–20 years or more*

Bag digesters are short-lived. Brick domes can last decades.

###### At home

*Good in warm places*

Cold slows it nearly to a stop. Check local rules.

###### Safety

Biogas can explode, suffocate and poison. Keep it outdoors, away from flames, with a flame arrester and a pressure release. Never enter a digester, even an empty one.

#### Wood

##### Wood and wood gas

Burn it for heat, or heat it with little air and it gives a gas that can run an engine.

###### Wood heat

*The simple use*

Dry wood, a clean stove and a thick wall or bench to hold the warmth.

###### Wood gas

*Runs an engine*

Kept many vehicles moving in Europe in the 1940s. Tar and daily tending are the price.

###### Is it clean?

*It depends*

Trees can regrow, but slowly, and smoke harms lungs. Use waste wood and burn it hot.

###### Safety

Wood gas can be more than a quarter carbon monoxide. A leak can kill quickly. Outdoors only, with alarms and training.

#### Heat engines

##### Small heat engines

Electricity from a difference in temperature.

###### Thermoelectric

*No moving parts*

Two materials joined, hot on one side and cold on the other. Only a few percent efficient. On a wood stove it can run a fan or charge a phone.

###### Stirling engine

*Quiet*

Heat from outside moves a sealed gas back and forth. A lovely thing to build small.

###### Solar thermal

*Sun as heat*

Mirrors make steam at large scale. At home, a solar water heater or oven is the practical version.

##### The sea

Great power, salt water and storms.

###### Tides

*Moon and sun*

Predictable for centuries ahead. Sihwa Lake in South Korea and La Rance in France are the best-known plants.

###### Waves

*Wind, stored*

Many clever machines, few that survive long.

###### Salt and warmth

*Early days*

Fresh water meeting salt water, or warm surface water over cold depths, can both make power.

##### Living things

Tiny power, and a good lesson.

###### Microbial fuel cell

*Mud and carbon*

Some soil bacteria pass electrons to an electrode. Kits can blink an LED.

###### Lemon battery

*Zinc and copper*

The energy comes from the zinc, not the lemon.

###### Algae and crops

*Grown fuel*

Photosynthesis usually stores only a percent or two of sunlight. Panels catch about twenty.

##### Free energy

You will meet devices said to make more than they take in.

###### A fair test

None has ever passed an independent test, and they would break the best-tested law in physics: energy is neither made nor destroyed. Ask where the energy comes in. Measure everything going in and out, over days. Be careful of anyone selling plans.

The sun, wind and rain are as close to free energy as we know, and they come to every yard.

#### Choosing

##### Choosing for a small yard

Start at the top.

| Source | Small yard? | Best for |
| --- | --- | --- |
| Using less | Always | Everything. Do it first |
| Solar | Usually the best | Electricity and hot water |
| Hydro | Excellent, if you have a stream with a fall | Steady power, day and night |
| Ground heat | Often possible | Heating, cooling, storing food |
| Human power | Always | Direct work and emergencies |
| Biogas | In warm places | Cooking and fertiliser |
| Wind | Rarely | Open, windy land |
| Hydrogen | Not yet | Learning |
| Fossil fuels | Backup only | Rare emergencies |
| Nuclear | No | The grid |

### Sources

#### Electricity

- [Electricity](https://en.wikipedia.org/wiki/Electricity)
  The wider story.
- [Ohm’s law](https://en.wikipedia.org/wiki/Ohm%27s_law)
  Voltage, current and resistance.
- [Drift velocity](https://en.wikipedia.org/wiki/Drift_velocity)
  How slowly electrons move.
- [Joule heating](https://en.wikipedia.org/wiki/Joule_heating)
  Why current warms a wire.
- [Series and parallel circuits](https://en.wikipedia.org/wiki/Series_and_parallel_circuits)
  Joining parts together.

#### Magnetism

- [Magnetism](https://en.wikipedia.org/wiki/Magnetism)
  Its causes and kinds.
- [Electromagnetic induction](https://en.wikipedia.org/wiki/Electromagnetic_induction)
  Faraday and Lenz.
- [Electric generator](https://en.wikipedia.org/wiki/Electric_generator)
  How they are built.
- [Transformer](https://en.wikipedia.org/wiki/Transformer)
  Turns and voltage.
- [Maxwell’s equations](https://en.wikipedia.org/wiki/Maxwell%27s_equations)
  The joined theory.
- [Neodymium magnet](https://en.wikipedia.org/wiki/Neodymium_magnet)
  Strength, hazards and materials.

#### Solar

- [Photovoltaic lifetime](https://www.nlr.gov/pv/lifetime)
  National Laboratory of the Rockies, formerly NREL. How fast panels lose power.
- [Photovoltaics Report](https://www.ise.fraunhofer.de/en/publications/studies/photovoltaics-report.html)
  Fraunhofer ISE. Efficiency and energy payback.
- [How Are Solar Panels Made?](https://blog.ucsusa.org/charlie-hoffs/how-are-solar-panels-made/)
  Union of Concerned Scientists. Materials by weight.
- [Solar panel recycling](https://www.epa.gov/hw/solar-panel-recycling)
  US Environmental Protection Agency.
- [Solar PV global supply chains](https://www.iea.org/reports/solar-pv-global-supply-chains/executive-summary)
  International Energy Agency, 2022.
- [Solar supply chain](https://www.dol.gov/agencies/ilab/reports/child-labor/list-of-goods/supply-chains/solar)
  US Department of Labor, on forced labour.
- [Recycling cost calculator](https://solarcalculatorhq.com/calculators/solar-panel-recycling-cost-calculator/)
  Solar Calculator HQ. Industry estimates, so treat them as rough.
- [Balcony solar power](https://en.wikipedia.org/wiki/Balcony_solar_power)
  Plug-in systems and the rules by country.
- [Solar cell](https://en.wikipedia.org/wiki/Solar_cell)
  The physics in more depth.
- [Shockley–Queisser limit](https://en.wikipedia.org/wiki/Shockley%E2%80%93Queisser_limit)
  Why a single-material cell has a ceiling.
- [PVWatts](https://pvwatts.nlr.gov/)
  National Laboratory of the Rockies. A fuller calculator for your own address.

#### Wind

- [Small Wind Guidebook](https://windexchange.energy.gov/small-wind-guidebook)
  US Department of Energy. The best place to start.
- [Guide to Small Wind Energy Systems](https://www.energy.gov/sites/prod/files/guide_to_small_wind_energy_systems.pdf)
  US Department of Energy, 2010. Land, height and wind speed.
- [UK field trial of building-mounted turbines](https://eprints.soton.ac.uk/184639/)
  James and others, Energy Policy, 2010. The town and rural yields.
- [The Scoraig wind trials](https://eprints.whiterose.ac.uk/id/eprint/162396/)
  Leary, Piggott and Howell, 2021. Home-built turbines measured in the field.
- [What materials are used to make wind turbines?](https://www.usgs.gov/faqs/what-materials-are-used-make-wind-turbines)
  US Geological Survey.
- [Wind turbine recycling](https://www.energy.gov/eere/wind/wind-turbine-recycling)
  US Department of Energy.
- [Blade recycling picks up speed](https://cen.acs.org/articles/102/i31/Wind-turbine-blade-recycling-picks.html)
  Chemical & Engineering News, 2024.
- [Bat fatalities at wind facilities](https://www.usgs.gov/news/featured-story/usgs-study-outlines-scope-and-severity-bat-fatalities-us-wind-energy-facilities)
  US Geological Survey.
- [Impacts on birds and bats](https://tethys.pnnl.gov/publications/impacts-wind-energy-development-birds-bats-looking-problem)
  Tethys, Pacific Northwest National Laboratory.
- [Life cycle of two 2 MW turbines](https://ui.adsabs.harvard.edu/abs/2012REne...37...37G)
  Energy payback of about seven months.
- [Betz’s law](https://en.wikipedia.org/wiki/Betz%27s_law)
  Why 59.3% is the limit.
- [Wind turbine design](https://en.wikipedia.org/wiki/Wind_turbine_design)
  Blades, control and towers.
- [Scoraig Wind](https://scoraigwind.co.uk/)
  Hugh Piggott’s home-built turbines.

#### Hydro

- [Microhydropower handbook](https://www1.eere.energy.gov/water/pdfs/doewater-10107-vol.1-pt1.pdf)
  US Department of Energy. Old, long and thorough.
- [Micro hydro](https://en.wikipedia.org/wiki/Micro_hydro)
  Turbine types and efficiencies.
- [Water turbine](https://en.wikipedia.org/wiki/Water_turbine)
  Pelton, Francis, Kaplan and the rest.
- [Hydropower and greenhouse gases](https://www.hydropower.org/factsheets/greenhouse-gas-emissions)
  International Hydropower Association, an industry body.
- [Life-cycle emissions from hydropower](https://pubmed.ncbi.nlm.nih.gov/31703242/)
  A higher, independent estimate.
- [Banqiao Dam](https://en.wikipedia.org/wiki/Banqiao_Dam)
  The 1975 failure.
- [Dam removal](https://en.wikipedia.org/wiki/Dam_removal)
  Ageing dams and what follows.
- [What are the safest and cleanest sources of energy?](https://ourworldindata.org/safest-sources-of-energy)
  Our World in Data.

#### Fossil Fuels

- [What are the safest and cleanest sources of energy?](https://ourworldindata.org/safest-sources-of-energy)
  Our World in Data.
- [Life-cycle emissions of energy sources](https://en.wikipedia.org/wiki/Life-cycle_greenhouse_gas_emissions_of_energy_sources)
  Wikipedia, with the IPCC medians.
- [Efficiency of power plants](https://www.eia.gov/tools/faqs/faq.php?id=107&t=3)
  US Energy Information Administration.
- [Global Electricity Review 2026](https://ember-energy.org/latest-insights/global-electricity-review-2026/2025-in-review/)
  Ember. World electricity in 2025.
- [Fossil fuel](https://en.wikipedia.org/wiki/Fossil_fuel)
  Formation and use.
- [Combined cycle power plant](https://en.wikipedia.org/wiki/Combined_cycle_power_plant)
  Using the heat twice.
- [Carbon monoxide](https://www.cdc.gov/carbon-monoxide/about/index.html)
  US Centers for Disease Control and Prevention.

#### Nuclear

- [Processing of used nuclear fuel](https://world-nuclear.org/information-library/nuclear-fuel-cycle/fuel-recycling/processing-of-used-nuclear-fuel)
  World Nuclear Association, an industry body.
- [Finland’s permanent repository](https://www.aljazeera.com/news/2026/10/23/finland-nearing-opening-of-worlds-first-permanent-nuclear-waste-repository)
  Al Jazeera, October 2026.
- [What are the safest and cleanest sources of energy?](https://ourworldindata.org/safest-sources-of-energy)
  Our World in Data.
- [Efficiency of power plants](https://www.eia.gov/tools/faqs/faq.php?id=107&t=3)
  US Energy Information Administration.
- [Nuclear power](https://en.wikipedia.org/wiki/Nuclear_power)
  Share, history and debate.
- [Nuclear fission](https://en.wikipedia.org/wiki/Nuclear_fission)
  The physics.
- [Pressurized water reactor](https://en.wikipedia.org/wiki/Pressurized_water_reactor)
  The common design.
- [Nuclear fusion](https://en.wikipedia.org/wiki/Nuclear_fusion)
  Joining light atoms.
- [Radon](https://www.epa.gov/radon)
  US Environmental Protection Agency.

#### Geothermal

- [Geothermal power](https://en.wikipedia.org/wiki/Geothermal_power)
  Plant types, efficiency and Basel.
- [Geothermal gradient](https://en.wikipedia.org/wiki/Geothermal_gradient)
  How the ground warms with depth.
- [Geothermal heat pumps](https://www.energy.gov/sites/default/files/2021-08/ES-Geothermal%20heat%20pumps_080221.pdf)
  US Department of Energy consumer guide.
- [Ground-source heat pumps](https://basc.pnnl.gov/resource-guides/ground-source-heat-pumps)
  Pacific Northwest National Laboratory.
- [Cape Station begins operating](https://www.powermag.com/fervos-cape-station-starts-commercial-operations-marking-major-enhanced-geothermal-milestone/)
  POWER magazine, 2026.
- [Seismic behaviour at Cape Station](https://fervoenergy.com/october-2026-insights-on-seismic-behavior-at-cape-station/)
  Fervo’s own account.
- [Cape Station, a full guide](https://www.insidedeeptech.com/fervo-energy-cape-station-enhanced-geothermal-full-guide/)
  InsideDeepTech. A more cautious account.

#### Human Power

- [Human power](https://en.wikipedia.org/wiki/Human_power)
  What a body can sustain.
- [Pedal-powered generators](https://hackaday.com/2025/08/17/practical-guide-to-pedal-powered-electrical-generators/)
  Hackaday, 2025. A practical guide.
- [Powering a home by bike](https://www.cyclingweekly.com/news/power-generation)
  Cycling Weekly.
- [Low-tech Magazine](https://solar.lowtechmagazine.com/)
  Many articles on pedal and hand power.

#### Hydrogen Cells

- [Fuel cell](https://en.wikipedia.org/wiki/Fuel_cell)
  Types and efficiencies.
- [Fuel cells](https://www.energy.gov/eere/fuelcells/fuel-cells)
  US Department of Energy.
- [Hydrogen production](https://en.wikipedia.org/wiki/Hydrogen_production)
  Energy needed for each kilogram.
- [Hydrogen production and uses](https://world-nuclear.org/information-library/energy-and-the-environment/hydrogen-production-and-uses)
  World Nuclear Association. The round trip.
- [Global Hydrogen Review 2025](https://www.iea.org/reports/global-hydrogen-review-2025/executive-summary)
  International Energy Agency.
- [Proton-exchange membrane fuel cell](https://en.wikipedia.org/wiki/Proton-exchange_membrane_fuel_cell)
  The kind in the diagram.

#### More

- [Biogas questions](https://biogas.mnre.gov.in/faqs)
  Government of India.
- [Biogas](https://en.wikipedia.org/wiki/Biogas)
  How it is made and used.
- [Wood gas](https://en.wikipedia.org/wiki/Wood_gas)
  Composition and history.
- [Thermoelectric generator](https://en.wikipedia.org/wiki/Thermoelectric_generator)
  Power from a temperature difference.
- [Stirling engine](https://en.wikipedia.org/wiki/Stirling_engine)
  The sealed heat engine.
- [Tidal power](https://en.wikipedia.org/wiki/Tidal_power)
  Plants and effects.
- [Wave power](https://en.wikipedia.org/wiki/Wave_power)
  Designs and trials.
- [Microbial fuel cell](https://en.wikipedia.org/wiki/Microbial_fuel_cell)
  Electricity from bacteria.
- [Perpetual motion](https://en.wikipedia.org/wiki/Perpetual_motion)
  A long history of trying.

### Readings

#### Electricity and magnetism

- [*Electricity and Magnetism*](https://openlibrary.org/works/OL16806064W)
  Edward M. Purcell, 1965. The classic first course, from charge to fields and induction.

#### Generation

- [*Sustainable Energy – Without the Hot Air*](https://www.withouthotair.com/)
  David MacKay, 2008. How much energy we use, how much each source could give, in plain numbers. Free to read online.
- [*Wind Power*](https://openlibrary.org/works/OL3510493W)
  Paul Gipe, 2004. Small and large turbines, and how to choose one.
- [*Microhydro*](https://openlibrary.org/works/OL8167437W)
  Scott Davis, 2003. Clean power from a stream, for homes and small communities.
