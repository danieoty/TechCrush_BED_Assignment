const myProfile = {
    name: "Daniel Otong",
    age: 30,
    country: "Ngeria",
    hobby: "Trying out new things"
}

function displayProfile(person) {
  console.log(
    '{person.name} is ${person.age} years old, lives in {person.country}, and enjoys {person.hobby}.'
  );
}
displayProfile(myProfile)

//But can alternatively be displayed as follows:
console.log(Object.keys(myProfile))
console.log(Object.values(myProfile))
console.log(Object.entries(myProfile))