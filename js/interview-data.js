/* Simulate-X Electrical interview questions (72, 9 subjects). c = subject, m = memory trick. */
window.INTERVIEW = [
{
"c": "Basic Electrical Engineering",
"q": "Why do we always connect a voltmeter in parallel and an ammeter in series?",
"a": "A voltmeter has very high internal resistance, so connecting it in parallel lets it measure voltage without drawing current away from the load. An ammeter has almost zero resistance, so connecting it in series lets all the circuit current pass through it without dropping voltage. Reversing them will either give zero reading or burn the ammeter.",
"m": "V = Parallel (High R), A = Series (Low R)."
},
{
"c": "Basic Electrical Engineering",
"q": "What is the difference between Earth and Neutral?",
"a": "Neutral is a working return wire that carries current back to the power source under normal conditions. Earth is a pure safety wire connected to the metal body of appliances; it carries zero current normally and only conducts fault current safely to the ground to prevent electric shock.",
"m": ""
},
{
"c": "Basic Electrical Engineering",
"q": "Why does a capacitor block DC but allow AC to pass through?",
"a": "A capacitor has an insulating layer between two metal plates. DC flows in one steady direction, so it charges the capacitor once and then stops completely. AC continuously reverses direction, repeatedly charging and discharging the plates, which creates a continuous flow of current in the circuit.",
"m": ""
},
{
"c": "Basic Electrical Engineering",
"q": "What is the difference between active power, reactive power, and apparent power?",
"a": "Active Power (kW) does the actual useful work like producing heat, light, or rotation. Reactive Power (kVAR) bounces back and forth to create magnetic fields in motors and transformers without doing real work. Apparent Power (kVA) is the total combined power supplied by the source.",
"m": "Beer Mug Analogy — Liquid = kW (useful), Foam = kVAR (magnetic), Total Glass = kVA."
},
{
"c": "Basic Electrical Engineering",
"q": "What is Ohm's Law, and where does it NOT apply?",
"a": "Ohm's Law states that current is directly proportional to voltage (V = I × R) when temperature and physical conditions remain constant. It does not apply to non-linear devices such as diodes, transistors, LEDs, vacuum tubes, or electrolytes. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                           Page 1 of 11",
"m": ""
},
{
"c": "Basic Electrical Engineering",
"q": "Why is a three-phase system preferred over a single-phase system for heavy loads?",
"a": "A three-phase system delivers smooth, constant power without pulsing to zero, makes motors self- starting and more efficient, and transmits more power using less copper conductor material compared to three separate single-phase circuits.",
"m": ""
},
{
"c": "Basic Electrical Engineering",
"q": "What happens to resistance if you stretch a copper wire to double its length?",
"a": "Its resistance becomes four times greater. When you double the length, the wire also becomes half as thick (half the cross-sectional area). Since resistance is directly proportional to length and inversely proportional to area (R = ρL/A), 2 ÷ 0.5 = 4 times.",
"m": ""
},
{
"c": "Basic Electrical Engineering",
"q": "Why do we use AC instead of DC for general household power?",
"a": "AC voltage can be stepped up or down easily and cheaply using transformers for long-distance transmission with low power loss, and AC motors (induction motors) are much simpler, cheaper, and require far less maintenance than DC motors.",
"m": ""
},
{
"c": "Transformers",
"q": "What is the function of a Buchholz relay in a transformer?",
"a": "A Buchholz relay is a gas-actuated safety device installed in the pipe between the main tank and the conservator tank of oil-filled transformers. For minor internal heating faults, trapped gas bubbles trigger an alarm; for severe short circuits, a sudden oil surge trips the circuit breaker to save the transformer.",
"m": ""
},
{
"c": "Transformers",
"q": "What is the role of the Breather and Silica Gel in a transformer?",
"a": "When transformer oil heats up and cools down, air enters and leaves the conservator tank through the breather. The breather contains silica gel, which absorbs moisture from incoming air so water cannot contaminate the insulating oil. Fresh silica gel is blue and turns pink when saturated with moisture.",
"m": ""
},
{
"c": "Transformers",
"q": "Why is the transformer core made of thin laminated silicon steel sheets?",
"a": "Silicon steel reduces hysteresis loss because it magnetizes and demagnetizes easily. Stacking thin insulated sheets (laminations) instead of using one solid iron block breaks up circulating currents, drastically reducing eddy current loss and core heating.",
"m": ""
},
{
"c": "Transformers",
"q": "Why are step-down distribution transformers usually connected in Delta-Star (Δ-Y)?",
"a": "The primary side is connected in Delta to handle high voltage without needing a neutral wire and to block third-harmonic currents. The secondary side is connected in Star because it provides a neutral point, allowing us to supply both 3-phase (400 V) and single-phase (230 V) loads to homes. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                            Page 2 of 11",
"m": ""
},
{
"c": "Transformers",
"q": "What happens if you accidentally connect a DC supply to a transformer primary?",
"a": "DC has zero frequency, so it produces no changing magnetic field and zero opposing back EMF in the primary winding. Because copper winding resistance is very low, an enormous current flows immediately, overheating and burning out the primary coil.",
"m": ""
},
{
"c": "Transformers",
"q": "Why should the secondary of a Current Transformer (CT) never be left open-circuited?",
"a": "Under normal operation, secondary current creates a magnetic flux that opposes the primary flux. If the secondary is opened while primary current flows, there is no opposing flux—causing extreme magnetic saturation in the core and inducing dangerously high voltage across the open terminals, risking shock and insulation failure.",
"m": ""
},
{
"c": "Transformers",
"q": "What is the difference between a Power Transformer and a Distribution Transformer?",
"a": "Power transformers operate at very high voltages in generating stations and substations, run near full load continuously, and are designed for maximum efficiency at 100% load. Distribution transformers step down voltage for local consumers, experience varying loads all day, and are designed for maximum efficiency at 50-70% load.",
"m": ""
},
{
"c": "Transformers",
"q": "What is the purpose of a Conservator Tank?",
"a": "A conservator is a small cylindrical drum mounted above the main transformer tank. It provides extra space for transformer oil to expand when it gets hot and supplies oil back when it cools down, keeping the main tank completely full of oil at all times.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "Why do we use a Star-Delta starter for large three-phase induction motors?",
"a": "At the moment of starting, a motor draws 5 to 7 times its normal current. A Star-Delta starter first connects the motor windings in Star, reducing the voltage across each phase to 58% (1/√3) and cutting starting current to one-third. Once the motor reaches ~80% speed, it switches to Delta for full running torque.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "Why can an induction motor never run at 100% synchronous speed?",
"a": "If the rotor spun at the exact same speed as the stator's rotating magnetic field, there would be zero relative motion between them. No voltage or current would be induced in the rotor bars, torque would drop to zero, and the rotor would slow down. Therefore, a small speed lag (slip) is always required.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "How do you reverse the direction of a three-phase induction motor?",
"a": "Simply interchange any two of the three incoming supply phase wires (for example, swap R and Y while keeping B unchanged). This reverses the rotation direction of the stator's magnetic field, making the rotor spin in the opposite direction. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                         Page 3 of 11",
"m": ""
},
{
"c": "Electrical Motors",
"q": "Why should a DC Series Motor NEVER be started without a mechanical load?",
"a": "In a DC series motor, the field winding carries the full armature current. Without a load, current drops very low, making the magnetic field extremely weak. Because motor speed is inversely proportional to magnetic flux (N 1/Φ), the motor accelerates uncontrollably to dangerously high speeds and can fly ∝ apart.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "What is \"Cogging\" and \"Crawling\" in an induction motor?",
"a": "Cogging is when a motor refuses to start because the stator and rotor magnetic teeth lock together directly opposite each other (prevented by skewing rotor slots). Crawling is when a motor runs stably at a very slow speed (about 1/7th of synchronous speed) due to harmonic magnetic fields.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "What does a Variable Frequency Drive (VFD) do?",
"a": "A VFD controls the speed and torque of an AC induction motor smoothly by varying both the supply frequency and voltage (keeping the V/f ratio constant). It also provides soft starting, saves energy on fans and pumps, and offers built-in overload protection.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "What is the function of the commutator in a DC machine?",
"a": "It acts as a mechanical rectifier/inverter: in a DC motor, it reverses current direction in the armature coils every half-turn so torque stays in one continuous direction; in a DC generator, it converts internal alternating voltage into unidirectional DC output.",
"m": ""
},
{
"c": "Electrical Motors",
"q": "Why are rotor bars in a squirrel-cage induction motor slightly skewed (slanted)?",
"a": "Skewing the rotor bars prevents magnetic locking (cogging) between stator and rotor teeth during starting, reduces magnetic humming noise, and produces smoother, more uniform turning torque.",
"m": ""
},
{
"c": "Power Transmission",
"q": "What is the Skin Effect in AC transmission lines?",
"a": "In high-voltage AC lines, alternating current tends to flow mostly near the outer surface (skin) of the conductor rather than evenly through its center. This reduces the effective cross-sectional area, increases resistance, and causes extra power loss. It does not happen in DC.",
"m": ""
},
{
"c": "Power Transmission",
"q": "What is the Ferranti Effect?",
"a": "In long high-voltage transmission lines operating at no load or very light load, the receiving-end voltage becomes higher than the sending-end voltage. This happens because the line's natural capacitance generates charging current that flows through the line inductance, boosting the voltage at the far end. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                          Page 4 of 11",
"m": ""
},
{
"c": "Power Transmission",
"q": "Why are ACSR conductors used for overhead transmission lines?",
"a": "ACSR (Aluminum Conductor Steel Reinforced) has a central core of high-strength galvanized steel strands surrounded by outer layers of lightweight aluminum strands. Steel provides mechanical strength to prevent snapping over long spans, while aluminum carries the electric current cheaply and efficiently.",
"m": ""
},
{
"c": "Power Transmission",
"q": "What is Corona Effect, and how can we reduce it?",
"a": "Corona is the ionization of air surrounding high-voltage conductors, causing a faint violet glow, hissing sound, ozone smell, and power loss. It is reduced by using larger-diameter conductors, increasing spacing between phases, and using bundled conductors (multiple sub-conductors per phase).",
"m": ""
},
{
"c": "Power Transmission",
"q": "Why are transmission lines transposed at regular intervals?",
"a": "Transposition means physically swapping the positions of the three phase conductors at regular distances along the route. This ensures each phase experiences equal average inductance and capacitance, keeping three-phase voltages balanced and reducing interference with nearby communication lines.",
"m": ""
},
{
"c": "Power Transmission",
"q": "What are those round dumbbell-shaped weights hanging near transmission towers?",
"a": "They are called Stockbridge dampers. Wind blowing across long cables creates tiny rapid vibrations (aeolian vibration) that can cause metal fatigue and snap the wire near tower clamps; these dampers absorb the vibration energy safely.",
"m": ""
},
{
"c": "Power Transmission",
"q": "When is HVDC (High Voltage Direct Current) better than HVAC transmission?",
"a": "HVDC is better for very long overhead distances (over 600-800 km), long underwater submarine cables (where AC charging losses are huge), and connecting two power grids that run at different frequencies (such as 50 Hz and 60 Hz).",
"m": ""
},
{
"c": "Power Transmission",
"q": "What is the purpose of a Wave Trap in a substation?",
"a": "A wave trap (line trap) is a coil connected in series with high-voltage lines that lets 50 Hz power flow freely while blocking high-frequency communication signals (PLCC) from entering the substation busbars, keeping voice and protection data signals confined along the transmission line.",
"m": ""
},
{
"c": "Power Distribution",
"q": "What is the difference between a Feeder, a Distributor, and a Service Mains?",
"a": "A Feeder carries bulk power from a substation to an area with no consumer tappings along the way (designed by current capacity). A Distributor runs along streets with tappings taken off for homes (designed by voltage drop limit). Service Mains is the final short cable connecting the street pole to a building's energy meter. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                          Page 5 of 11",
"m": ""
},
{
"c": "Power Distribution",
"q": "Why is a Ring Main distribution system preferred over a Radial system?",
"a": "In a Radial system, a single cable fault cuts power to everyone downstream. In a Ring Main system, power feeds consumers from two directions in a closed loop, so if one section fails or needs maintenance, power continues uninterrupted from the other side.",
"m": ""
},
{
"c": "Power Distribution",
"q": "Why are Capacitor Banks installed in distribution substations and factories?",
"a": "Motors and transformers draw lagging reactive power, which lowers the power factor. Capacitor banks supply leading reactive power locally to cancel out the lagging current, improving the power factor close to 1, reducing utility penalties, and freeing up transformer capacity.",
"m": ""
},
{
"c": "Power Distribution",
"q": "What is Load Factor, and why do power companies want it high?",
"a": "Load Factor is the ratio of Average Load to Maximum Peak Demand over a period. A high load factor (close to 1) means electricity is used steadily throughout the day rather than in sharp spikes, allowing power plants to run efficiently and lowering the cost per unit generated.",
"m": ""
},
{
"c": "Power Distribution",
"q": "What happens if the neutral wire breaks in a three-phase, four-wire distribution system?",
"a": "If loads on the three phases are unbalanced, a broken neutral causes a \"floating neutral.\" Heavily loaded phases experience a sharp voltage drop, while lightly loaded phases jump dangerously close to 400 V—often burning out single-phase appliances in those homes.",
"m": ""
},
{
"c": "Power Distribution",
"q": "What is the difference between a Drop-Out (DO) Fuse and a Lightning Arrester on a pole?",
"a": "A DO Fuse protects a distribution transformer from overloads and short circuits by melting and swinging open visibly. A Lightning Arrester diverts sudden high-voltage lightning or switching surges harmlessly to the earth without interrupting normal power flow.",
"m": ""
},
{
"c": "Power Distribution",
"q": "What is a Ring Main Unit (RMU) in underground distribution?",
"a": "An RMU is a compact, sealed metal switchgear cabinet used in underground medium-voltage networks (11 kV / 33 kV). It combines load-break switches and circuit breakers to isolate faulty underground cable sections quickly and keep power flowing to local transformers.",
"m": ""
},
{
"c": "Power Distribution",
"q": "Why is 11 kV or 33 kV used for primary distribution instead of 400 V?",
"a": "Carrying power across a city at 400 V would require huge current, causing massive voltage drop and requiring thick, expensive cables. Distributing at 11 kV or 33 kV keeps current low and steps down to 400 V only right next to the consumers. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                           Page 6 of 11",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "Why is SF6 (Sulfur Hexafluoride) gas used in high-voltage circuit breakers?",
"a": "SF6 is an electronegative gas that absorbs free electrons rapidly, giving it 2 to 3 times better insulating strength than air and superb arc-quenching ability. It is non-flammable, chemically stable, and allows high-voltage breakers to be very compact.",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "What is the exact sequence for opening and closing an Isolator and a Circuit Breaker?",
"a": "To disconnect a line: First open the Circuit Breaker (to break load current safely), then open the Isolator (at zero current). To reconnect a line: First close the Isolator, then close the Circuit Breaker. Never open an isolator under load, or a fatal arc flash will occur.",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "What is the difference between a Relay and a Circuit Breaker?",
"a": "A Relay is the \"brain\"—it monitors current and voltage via CTs/PTs, detects a fault, and sends a low- voltage trip signal. A Circuit Breaker is the \"muscle\"—it receives the relay's command and physically separates heavy contacts to extinguish the arc and cut high-voltage power.",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "What is the difference between an MCB, an RCCB, and an RCBO?",
"a": "An MCB protects wires against overload and short circuits. An RCCB protects humans against electric shock by detecting tiny earth leakage currents (30 mA). An RCBO combines both MCB and RCCB functions into a single device.",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "What is \"Arc Quenching\" in a circuit breaker, and why is it necessary?",
"a": "When breaker contacts pull apart under heavy fault current, the air or gas between them ionizes and forms a conductive plasma bridge (an electric arc) that keeps current flowing. Arc quenching cools, stretches, and splits this arc so it extinguishes completely at the next AC current zero-crossing.",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "What does \"Breaking Capacity\" (e.g., 10 kA) mean on an MCB?",
"a": "Breaking capacity is the maximum fault current the breaker can safely interrupt without welding its contacts together or exploding. For example, a 10 kA MCB can safely trip and extinguish a short-circuit surge of up to 10,000 amperes.",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "Why are Vacuum Circuit Breakers (VCBs) widely used in 11 kV to 33 kV systems?",
"a": "A vacuum has the highest dielectric insulating strength of any medium and contains no gas to ionize, so an arc extinguishes almost instantaneously when contacts separate inside a sealed vacuum bottle. VCBs require almost zero maintenance and have a very long mechanical life. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                           Page 7 of 11",
"m": ""
},
{
"c": "Switchgear & Protection",
"q": "What is Differential Protection (Merz-Price Protection)?",
"a": "Used to protect transformers and generators, it compares the current entering a winding with the current leaving it using CTs on both ends. Under healthy conditions, entering current equals leaving current (difference = 0); if an internal fault occurs, the difference triggers an instant trip.",
"m": ""
},
{
"c": "Electric Traction",
"q": "Why is 25 kV, 50 Hz single-phase AC the standard for modern mainline railways?",
"a": "Using high voltage (25 kV) keeps line current low, allowing lighter overhead copper wires, fewer traction substations (spaced 40-60 km apart), lower transmission losses, and simple voltage step-down directly inside the locomotive.",
"m": ""
},
{
"c": "Electric Traction",
"q": "Why is the overhead contact wire (catenary) laid in a zig-zag (staggered) pattern?",
"a": "If the overhead wire ran in a straight line directly over the center of the track, it would constantly rub the exact same spot on the train's pantograph strip, cutting a deep groove into it. Staggering the wire left and right distributes wear evenly across the entire width of the pantograph.",
"m": ""
},
{
"c": "Electric Traction",
"q": "What is a \"Neutral Section\" in railway overhead lines?",
"a": "Adjacent railway substations are fed from different phases of the national grid. A Neutral Section is a short insulated dead zone in the overhead wire separating two substation zones so a train's pantograph does not bridge two different phases and cause a massive phase-to-phase short circuit.",
"m": ""
},
{
"c": "Electric Traction",
"q": "How does Regenerative Braking work in electric trains and metros?",
"a": "When the driver applies brakes or goes downhill, the traction motors switch into generator mode. The train's forward kinetic energy spins the motors to generate electricity, which is fed back into the overhead line to power nearby accelerating trains, saving 20-30% of energy.",
"m": ""
},
{
"c": "Electric Traction",
"q": "Why are three-phase induction motors used in modern locomotives instead of DC series motors?",
"a": "Three-phase induction motors have no brushes or commutators to wear out, offer higher power-to- weight ratio, handle muddy/wet track conditions better without wheel slip, and enable smooth regenerative braking using modern VFD inverters.",
"m": ""
},
{
"c": "Electric Traction",
"q": "How does electricity complete its return path back to the traction substation?",
"a": "Current enters the locomotive from the overhead contact wire through the pantograph, powers the motors, and returns back to the substation through the steel running rails (which are bonded together with copper jumpers and grounded). Smart Electrical & Electronics Interview FAQ (9 Subjects)                                           Page 8 of 11",
"m": ""
},
{
"c": "Electric Traction",
"q": "Why do urban Metro systems often use 750 V DC Third Rail instead of 25 kV overhead lines?",
"a": "Underground metro tunnels have tight ceiling clearances where maintaining safe air gaps for 25 kV overhead wires would require digging much larger, costlier tunnels. A side-mounted 750 V DC third rail fits inside compact tunnels and works well for short distances between stations.",
"m": ""
},
{
"c": "Electric Traction",
"q": "What is the difference between the Catenary wire and the Contact wire?",
"a": "The upper Catenary wire hangs in a curve between poles and supports the weight of the system, while vertical dropper wires hang from it to hold the lower Contact wire completely flat and level so the train's pantograph maintains smooth, bounce-free contact at high speeds.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "What is the difference between a BJT and a MOSFET?",
"a": "A BJT (Bipolar Junction Transistor) is a current-controlled device that needs continuous base current to stay on. A MOSFET is a voltage-controlled device driven by gate voltage alone, making it much faster, cooler, and more efficient for modern power supplies and switching circuits.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "How does a Zener Diode differ from an ordinary diode?",
"a": "An ordinary diode conducts only in the forward direction and gets destroyed if forced to conduct in reverse. A Zener diode is specially designed to operate safely in reverse breakdown at a fixed \"Zener voltage,\" making it ideal as a simple voltage regulator or surge protector.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "What is PWM (Pulse Width Modulation) and how does it dim an LED or control a motor?",
"a": "PWM switches a steady DC voltage ON and OFF hundreds or thousands of times per second. By changing the percentage of ON-time (duty cycle)—for example, 25% ON for dim light or 80% ON for bright light—it controls average power efficiently without wasting heat in resistors.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "What is the difference between a Rectifier and an Inverter?",
"a": "A Rectifier converts Alternating Current (AC) into Direct Current (DC) using diodes (used inside phone chargers). An Inverter does the opposite—it converts DC (from a battery or solar panel) into AC using high-speed MOSFETs or IGBTs.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "Why is a Bridge Rectifier preferred over a Half-Wave Rectifier?",
"a": "A half-wave rectifier wastes half of the AC cycle, resulting in low efficiency and heavy ripple. A bridge rectifier uses 4 diodes to convert both positive and negative halves of the AC wave into DC, giving double the output frequency, smoother DC, and no need for a bulky center-tapped transformer. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                          Page 9 of 11",
"m": ""
},
{
"c": "Basic Electronics",
"q": "What is an Optocoupler, and why is it used in circuits?",
"a": "An optocoupler contains an internal LED and a light-sensitive phototransistor sealed inside one chip. It transfers signals using light instead of wires, providing complete electrical isolation so high-voltage spikes on one side cannot destroy sensitive microcontrollers on the other side.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "What is an IGBT, and where is it used?",
"a": "An IGBT (Insulated Gate Bipolar Transistor) combines the easy voltage-gate control of a MOSFET with the high-current, high-voltage handling capacity of a BJT. It is the core switching component in VFDs, electric trains, solar inverters, and induction cooktops.",
"m": ""
},
{
"c": "Basic Electronics",
"q": "What is the difference between Analog and Digital signals?",
"a": "An Analog signal is continuous and can take any smooth value within a range (like temperature or sound waves). A Digital signal has only two discrete voltage levels—HIGH (1) and LOW (0)—making it far more immune to electrical noise and easy for computers to process.",
"m": ""
},
{
"c": "Building Electrification",
"q": "What is the difference between Pipe Earthing and Plate Earthing?",
"a": "In Pipe Earthing, a perforated galvanized iron (GI) pipe is buried vertically in alternating layers of charcoal and salt; it is economical and easy to pour water into during dry summers. In Plate Earthing, a thick copper or GI plate is buried deep underground, providing very low earth resistance for heavy building loads.",
"m": ""
},
{
"c": "Building Electrification",
"q": "Why do we put Charcoal and Salt in an earthing pit?",
"a": "Dry soil is a poor conductor of electricity. Salt increases the electrical conductivity of the soil around the electrode, while charcoal retains moisture for a long time—keeping earth resistance low (ideally below 1-2 ohms) even in hot weather.",
"m": ""
},
{
"c": "Building Electrification",
"q": "What is a Two-Way Switch wiring, and where is it used?",
"a": "Two-way switching uses two SPDT (Single Pole Double Throw) switches connected by two traveler wires so a single light can be turned ON or OFF from two different locations—commonly used at the top and bottom of staircases, long corridors, or bedroom doors and bedsides.",
"m": ""
},
{
"c": "Building Electrification",
"q": "What is Diversity Factor in building electrical load calculation?",
"a": "Diversity Factor is the ratio of the sum of individual maximum demands of all rooms/apartments to the actual peak demand of the whole building. Since every resident will not turn on every AC, geyser, and oven at the exact same second, Diversity Factor allows sizing main cables and transformers realistically without overpaying. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                           Page 10 of 11",
"m": ""
},
{
"c": "Building Electrification",
"q": "What is a Busbar Trunking (Rising Main) system in high-rise buildings?",
"a": "Instead of running dozens of thick, heavy cables vertically up a multi-story building shaft, a Rising Main uses rigid, insulated copper or aluminum busbars enclosed in a metal duct. Tap-off boxes on each floor plug directly into the busbar to supply power safely and neatly.",
"m": ""
},
{
"c": "Building Electrification",
"q": "Why should heavy appliances like Geysers and ACs have a separate dedicated circuit?",
"a": "High-power appliances draw large continuous currents (10 A to 20 A). Giving each heavy appliance its own dedicated MCB and thick wire (2.5 mm2 or 4 mm2) prevents overloading shared wall sockets, avoids wire overheating, and ensures a fault in one appliance does not trip the whole floor.",
"m": ""
},
{
"c": "Building Electrification",
"q": "How does a Lightning Protection System on a tall building roof work?",
"a": "It consists of pointed copper/aluminum air terminals (lightning rods) on the highest roof points, thick down-conductors running down the exterior walls, and dedicated earth pits. It attracts lightning strikes and guides the massive surge safely into the ground around the building without passing through interior wiring.",
"m": ""
},
{
"c": "Building Electrification",
"q": "What is the standard mounting height for switches, sockets, and distribution boards in a home?",
"a": "As per standard building wiring rules: light switchboards are mounted at 1.2 m to 1.3 m (4 ft) from the floor for easy hand reach; low-level power sockets are at 0.3 m (1 ft); kitchen counter sockets are at 1.1 m to 1.2 m; and the main Distribution Board (DB) is mounted at 1.5 m to 1.8 m (5-6 ft) out of children's reach. Smart Electrical & Electronics Interview FAQ (9 Subjects)                                        Page 11 of 11",
"m": ""
}
];
