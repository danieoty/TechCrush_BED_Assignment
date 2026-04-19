function formatName(firstName, lastName) {
  var cleanFirst = firstName.trim();
  var cleanLast = lastName.trim();

  var formattedLast = cleanLast.toUpperCase();

  var formattedFirst = cleanFirst.charAt(0).toUpperCase() + 
                       cleanFirst.slice(1).toLowerCase();

  
  return formattedLast + ", " + formattedFirst;
}

console.log(formatName('  esther  ', '  ogbu  '));
