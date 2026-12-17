# Materials

## Lead-acid

From 1859, and still under the bonnet of most cars.

**Negative** · *Spongy lead*  
Becomes lead sulphate as it discharges.

**Positive** · *Lead dioxide*  
Becomes lead sulphate too.

**Electrolyte** · *Sulphuric acid*  
It is used up as the battery empties, so its density shows the charge.

About 2.1 volts a cell. Six cells make 12 volts.

### What it takes to build

Cast lead grids, pressed with lead oxide paste, cured, stacked with separators and filled with acid. The factory is simple beside a lithium one, but lead dust and acid make it dangerous to do at home.

### Living with it

| Type | Life | Care |
| --- | --- | --- |
| Flooded | 3–7 years | Top up with distilled water, in moving air |
| AGM and gel (sealed) | 3–8 years | No watering. Needs the right charge voltage |
| Deep-cycle | 5–10 years, well kept | Use about half, then refill fully |

{% hint style="success" %}

**Care and ending**

Recharge it soon. Left empty, hard crystals of sulphate form and it dies. Charging gives off hydrogen, so ventilate and keep sparks away. Wear goggles.

**Recycling.** Industry studies put US recycling at about 98 to 99%, the best of any battery. Where it is done informally, lead has poisoned whole neighbourhoods, so use a proper collector.

{% endhint %}

## Lithium-ion

Sold since 1991, and honoured with the 2019 Nobel Prize in Chemistry.

<figure><img src="../../.gitbook/assets/energy-storage/energy-storage-02.svg" alt="Lithium ions move between layers of graphite and a metal oxide or phosphate, while electrons pass through the outside circuit."><figcaption><p>Discharging. The ions slip out from between the layers of one side and into the other. Charging sends them back, like a rocking chair.</p></figcaption></figure>

**LFP** · *Iron phosphate, 3.2 V*  
Long life, calmer in a fault, no cobalt. Heavier. The choice for homes.

**NMC and NCA** · *Nickel, 3.6–3.7 V*  
Lighter for the same energy. Can burn fiercely.

**LTO** · *Titanate, 2.3 V*  
Very long life, charges fast and in the cold. Costly and bulky.

{% hint style="success" %}

**Solid-state**

Replaces the liquid with a solid, for more energy and perhaps more safety. As of early 2026 it had not reached the market at scale.

{% endhint %}

### What it takes to build

A factory for the cells. Cells, a BMS and care for a pack. See [Build](build.md).

### Living with it

| Do | Why |
| --- | --- |
| Keep it mostly between 20 and 80% if you can | Less strain |
| Let LFP reach full now and then | The BMS needs it to balance and to count |
| Never charge below 0°C unless it has a heater | Permanent damage |
| Use the right charger | Overcharging can start a fire |

{% hint style="success" %}

**Ending**

**Second life.** Many car batteries keep useful capacity for years of gentler work.

**Recycling.** Good plants report recovering around 95% of the lithium, nickel and cobalt that reaches them. Much never arrives: the EPA assumes the US rate is low. LFP pays less, because it lacks nickel and cobalt.

Never put one in household rubbish. Crushed cells start fires in trucks and sorting plants. Tape the terminals and take it to a collection point.

{% endhint %}

## Sodium-ion

The same rocking chair, with an element found in salt.

**Negative** · *Hard carbon*  
Sodium ions do not fit well in graphite.

**Positive** · *Oxides or Prussian white*  
Often with no cobalt or nickel. Prussian white is a cousin of the blue pigment.

**Foil** · *Aluminium on both sides*  
Copper is not needed, which saves money.

About 3 volts a cell. It can usually be emptied fully for shipping, and works better in the cold than LFP.

### What it takes to build

Nearly the same machines as lithium-ion, which is why it has grown so quickly. It still needs a factory.

### Living with it

{% hint style="success" %}

**Where it stands**

CATL, the largest battery maker, reports cells of up to 175 Wh per kg and planned large-scale use in 2026. Claims of 15,000 cycles and lower cost come from makers and have yet to be proven in the field.

**For a home.** Check that the inverter accepts its wide voltage swing. Otherwise treat it with the same respect as lithium, since the electrolyte can still burn.

**Ending.** Little of value inside, so recycling may need rules or fees to pay for it.

{% endhint %}

## Nickel-iron

Developed by Jungner and Edison around 1900. Some old cells still work.

**Negative** · *Iron*  
Turns to iron hydroxide.

**Positive** · *Nickel oxide-hydroxide*  
Turns to nickel hydroxide.

**Electrolyte** · *Potassium hydroxide*  
Strongly alkaline. It carries ions and is not used up.

About 1.2 volts a cell, so ten make a 12 volt battery.

### What it takes to build

Of the rechargeable types here, the closest to a workshop build: plates, separators and a caustic liquid. Experimenters have made small ones. Lye burns skin and eyes, and nickel compounds can cause cancer, so it is work for a proper lab.

### Living with it

{% hint style="success" %}

**The bargain**

**For.** 30 to 50 years. It forgives deep discharge, overcharge and neglect. No lead, cobalt or lithium.

**Against.** Gives back less than 65% of what you put in, loses 20 to 30% a month standing idle, is heavy and costly, and needs water often. It gives off hydrogen as it charges, so it needs real ventilation.

**Ending.** The electrolyte can be renewed, and steel and nickel are recyclable.

{% endhint %}

**Its cousins.** Nickel-cadmium is tough but toxic. Nickel-metal hydride is the safe, familiar rechargeable AA, and a good first choice for small things.

## Flow and air

Two ways to store a great deal: keep the energy in tanks, or borrow half the battery from the air.

<figure><img src="../../.gitbook/assets/energy-storage/energy-storage-03.svg" alt="Two tanks of liquid are pumped through a cell on either side of a membrane."><figcaption><p>A flow battery. Bigger tanks hold more energy. A bigger cell gives more power.</p></figcaption></figure>

**Vanadium flow** · *One metal, four charges*  
The same element on both sides, so leaks across the membrane can be put right. 20 years or more.

**Iron-air** · *Rusting, reversed*  
Breathes in oxygen and rusts to discharge. Form Energy aims for 100 hours. Its first utility pilot, in Minnesota, was being delivered in 2026.

**Zinc-air** · *Hearing aids*  
Very light, as the air is free. Hard to recharge.

### What it takes to build

Tanks, pumps, a membrane, carbon felt and control electronics. Hobbyists make small zinc-iodide or iron flow cells to learn. Vanadium runs in strong acid, and leaks are the constant trouble.

### Living with it

{% hint style="success" %}

**In practice**

**For.** Vanadium flow does not burn, and holds its capacity for thousands of cycles. Iron and air are cheap and plentiful.

**Against.** Bulky, with pumps to maintain. Vanadium gives back about 70 to 80%. Iron-air is thought to return less than half, which is acceptable only when power is cheap and the wait is long.

**For a home.** Rarely. For a village or a neighbourhood, worth a look.

{% endhint %}

## Heat, water and motion

Chemistry is one medium. Anything you can heat, lift, squeeze or spin can hold energy too.

### Heat

If you need warmth in the end, store warmth. It is the cheapest storage most homes can have.

| Medium | Holds about | At home |
| --- | --- | --- |
| Hot water | 9 kWh in 200 litres warmed by 40°C | Run the tank heater from midday solar |
| Stone, brick, cob | About a fifth as much as water, by weight | A thick bench, wall or floor in the sun |
| Sand | Can go far hotter than water | A town in Finland heats homes from 100 MWh of crushed stone |
| Ice | 93 kWh in a tonne, as it melts | Make ice by day, stay cool by night |
| Wax and salts | Melt at a chosen temperature | Panels and heat packs |

{% hint style="success" %}

**What it takes to build**

An insulated tank or a mass, something to heat it and a way to move the heat. **Safety:** a sealed water tank can explode without its pressure and temperature relief valve. Store water at 60°C against legionella, and fit a mixing valve against scalds.

{% endhint %}

### Water and weight

Lift something now, let it down later.

**Pumped hydro** · *The giant*  
Over 90% of the world’s long-duration storage. Gives back 70–80%.

**Why not at home?** · *Do the sum*  
A cubic metre of water raised 10 metres holds just 0.027 kWh. A phone holds about half that.

**What does work** · *A high tank*  
Pump water up while the sun shines, and let gravity water the garden. Store the water, not the power.

### Motion and air

Fast in, fast out.

**Flywheel** · *Up to about 85–90%*  
A heavy wheel in a vacuum. Good for seconds and minutes. A burst wheel is like a bomb, so not a home project.

**Compressed air** · *Up to about 70%*  
Squeezing air makes heat, and efficiency depends on keeping it. Salt caverns suit it best. Small tanks waste most of it.

**Springs** · *Tiny*  
Clocks and crank radios.

### Electric field

A supercapacitor holds charge on the surface of very porous carbon, with almost no chemistry.

**Strength** · *Speed and long life*  
Seconds to charge, and up to a million cycles.

**Weakness** · *Little energy*  
Usually under 10 Wh per kg, and it leaks away.

**Build** · *Try it small*  
Activated charcoal, salt water, foil and paper make a weak one.

### Life

The oldest storage of all.

{% hint style="success" %}

**Wood, seed and soil**

A kilogram of dry wood holds about 4 to 5 kWh of heat, many times any battery, and keeps for years. Fuels are storage too: see [hydrogen](../power-generation/generation.md) and [biogas](../power-generation/generation.md). A full larder and a warm, well-insulated house are batteries of a kind.

{% endhint %}
