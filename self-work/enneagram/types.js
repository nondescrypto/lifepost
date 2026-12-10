/* The nine types, their lines and their wings. Shared by the Enneagram of
   Personality page and the Charting Pathways calculator. */
window.Enneagram = (() => {
  const TYPES = {
    1: {name:'The Reformer', center:'gut', fear:'Being corrupt, wrong or defective', desire:'To be good, right and in integrity',
        text:'Principled, conscientious and self-disciplined, Ones see how things ought to be and work hard to make them so. They hold themselves to high standards and carry a strong inner critic. At their best they are wise, fair and quietly inspiring. Their growth lies in accepting imperfection, in themselves and the world, and letting joy in.'},
    2: {name:'The Helper', center:'heart', fear:'Being unwanted or unworthy of love', desire:'To be loved and needed',
        text:'Warm, generous and attuned to others, Twos notice what people need and offer it, often before they are asked. Their sense of worth can hinge on being indispensable. At their best they love freely and without strings. Their growth lies in recognising their own needs and receiving as easily as they give.'},
    3: {name:'The Achiever', center:'heart', fear:'Being worthless apart from what they achieve', desire:'To be valuable and admired',
        text:'Adaptable, driven and image-aware, Threes set goals and reach them, reading the room to become what success looks like. They can lose track of who they are beneath the performance. At their best they are authentic, gracious role models. Their growth lies in valuing being over doing, and letting themselves be seen as they are.'},
    4: {name:'The Individualist', center:'heart', fear:'Having no identity or personal significance', desire:'To find themselves and their unique meaning',
        text:'Sensitive, expressive and introspective, Fours feel life deeply and seek what is authentic and beautiful. They can feel that something essential is missing, and long for what others seem to have. At their best they turn pain into art and depth into compassion. Their growth lies in appreciating the ordinary and acting on their gifts rather than waiting for feelings.'},
    5: {name:'The Investigator', center:'head', fear:'Being useless, helpless or overwhelmed', desire:'To be capable and competent',
        text:'Perceptive, curious and independent, Fives observe the world closely and build understanding before acting. They guard their time and energy and can retreat into their minds. At their best they are visionary pioneers of ideas. Their growth lies in engaging fully with life and trusting that they have enough to share.'},
    6: {name:'The Loyalist', center:'head', fear:'Being without support or guidance', desire:'To have security and support',
        text:'Committed, responsible and alert to risk, Sixes are the troubleshooters who anticipate what could go wrong. They can swing between trust and doubt, seeking certainty in people or systems, or rebelling against them. At their best they are courageous, steady and deeply loyal. Their growth lies in trusting their own inner authority.'},
    7: {name:'The Enthusiast', center:'head', fear:'Being deprived, trapped or in pain', desire:'To be satisfied and free',
        text:'Spontaneous, versatile and optimistic, Sevens chase experience, ideas and possibility, keeping options open. Restlessness can keep them skimming the surface of life to avoid discomfort. At their best they are joyful, grateful and accomplished. Their growth lies in staying present with what is, including the hard parts, and finding depth in it.'},
    8: {name:'The Challenger', center:'gut', fear:'Being harmed, controlled or violated', desire:'To protect themselves and be in control of their life',
        text:'Strong, decisive and direct, Eights take charge, protect the vulnerable and confront injustice head-on. They can armour their tenderness and push too hard. At their best they are magnanimous leaders who use their strength for others. Their growth lies in allowing vulnerability, and finding that openness is its own kind of power.'},
    9: {name:'The Peacemaker', center:'gut', fear:'Loss, separation and conflict', desire:'To have inner stability and peace of mind',
        text:'Easygoing, accepting and supportive, Nines see every side and bring calm wherever they go. To keep the peace they can go along, numb out or forget their own priorities. At their best they are a grounded, healing presence who unite people. Their growth lies in waking up to their own wants and showing up fully in their own life.'}
  };
  const STRESS = {1:4, 2:8, 3:9, 4:2, 5:7, 6:3, 7:1, 8:5, 9:6};
  const GROWTH = {1:7, 2:4, 3:6, 4:1, 5:8, 6:9, 7:5, 8:2, 9:3};
  const CENTER_NAME = {gut:'Body centre', heart:'Heart centre', head:'Head centre'};
  const wings = n => [n === 1 ? 9 : n - 1, n === 9 ? 1 : n + 1];
  // the eighteen wings: Riso and Hudson's names, with our own short note on what each wing adds
  const WINGS = {
    '1w9': ['The Idealist', 'Cooler, calmer and more detached. Reforms from a distance, through principle and example rather than pressure; more introverted, and more at ease alone.'],
    '1w2': ['The Advocate', 'Warmer and more involved with people. Reforms by helping and teaching; more active and persuasive, and more ready to correct others.'],
    '2w1': ['The Servant', 'More principled and dutiful. Gives as service, with a conscience about doing it right; more restrained, private and self-critical.'],
    '2w3': ['The Host or Hostess', 'More outgoing, charming and ambitious. Gives through hospitality and presence; more social and more aware of image.'],
    '3w2': ['The Charmer', 'Warmer and more people-centred. Succeeds by being liked, by encouragement and charm; more sociable and more sensitive to others.'],
    '3w4': ['The Professional', 'More inward and work-focused. Seeks success through craft and distinction; more serious, private and concerned with depth.'],
    '4w3': ['The Aristocrat', 'More expressive, ambitious and aware of image. Wants to be seen as distinctive and to make something of their gifts; more outgoing.'],
    '4w5': ['The Bohemian', 'More withdrawn, intellectual and unconventional. Lives in a rich inner world; more private, original and detached from convention.'],
    '5w4': ['The Iconoclast', 'More creative, emotional and idiosyncratic. The artist-thinker, drawn to the imaginative and the strange; more sensitive and solitary.'],
    '5w6': ['The Problem Solver', 'More practical, sceptical and systematic. Applies knowledge to real problems; more cooperative and loyal, and more anxious.'],
    '6w5': ['The Defender', 'More independent, serious and guarded. Finds security in expertise and preparation; more intellectual and more self-reliant.'],
    '6w7': ['The Buddy', 'More outgoing, playful and sociable. Finds security in people and good times; warmer, more spontaneous, more scattered.'],
    '7w6': ['The Entertainer', 'More loyal, responsible and connected. Playful and funny, with an eye on the group; more anxious and more committed.'],
    '7w8': ['The Realist', 'More assertive, driven and practical. Pursues experience with force and confidence; more materialistic and more blunt.'],
    '8w7': ['The Maverick', 'More expansive, adventurous and impulsive. Big energy, big plans and big appetites; more sociable and more restless.'],
    '8w9': ['The Bear', 'Calmer, steadier and more protective. Quiet strength, slow to anger and immovable once roused; more patient and more private.'],
    '9w8': ['The Referee', 'More grounded, earthy and assertive. Easygoing but able to push back; more physical, stubborn and outspoken.'],
    '9w1': ['The Dreamer', 'More orderly, idealistic and self-contained. Peace through principle and routine; more restrained, and more critical inwardly.']
  };
  return {TYPES, STRESS, GROWTH, CENTER_NAME, wings, WINGS};
})();
