// Only add share links intended for guests. Keep private albums restricted at the provider.
const guestContent = {
  albums: {
    pennukanal: '',
    fixation: ''
  },

  // Each place has a name and area. Optional fields are about, order (an array
  // of dishes), tip and map (a Google Maps share URL or a search phrase).
  restaurants: [],
  cafes: [],
  sights: [],
  hangouts: [],
  daytrips: [],

  // Each dish is a pair of strings, [name, description].
  dishes: []
};
