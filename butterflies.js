const butterfliesData = [
    {
      commonName: "Monarch",
      scientificName: "Danaus plexippus",
      description: `3 1/2-4" (89-102 mm). Very large, with FW long and drawn out. Above, bright, burnt-orange with black veins and black margins sprinkled with white dots; FW tip broadly black interrupted by larger white and orange spots. Below, paler, duskier orange. 1 black spot appears between HW cell and margin on male above and below. Female darker with black veins smudged.`
    },
    {
      commonName: "Zebra Longwing",
      scientificName: "Heliconius charitonius",
      description: `3-3 3/8" (76-78 mm). Wings long and narrow. Jet-black above, banded with lemon-yellow (sometimes pale yellow). Beneath similar; bases of wings have crimson spots.`
    },
    {
      commonName: "Crimson-patched Longwing",
      scientificName: "Heliconius erato",
      description: `3-3 3/8" (76-86 mm). Wings long, narrow, and rounded. Black above, crossed on FW by broad crimson patch, and on HW by narrow yellow line. Below, similar but red is pinkish and HW has less yellow.`
    },
    {
      commonName: "Common Buckeye",
      scientificName: "Junonia coenia",
      description: `	2-2 1/2" (51-63 mm). Wings scalloped and rounded except at drawn-out FW tip. Highly variable. Above, tawny-brown to dark brown; 2 orange bars in FW cell, orange submarginal band on HW, white band diagonally crossing FW. 2 bright eyespots on each wing above: on FW, 1 very small near tip and 1 large eyespot in white FW bar; on HW, 1 large eyespot near upper margin and 1 small eyespot below it. Eyespots black, yellow-rimmed, with iridescent blue and lilac irises. Beneath, FW resembles above in lighter shades; HW eyespots tiny or absent, rose-brown to tan, with vague crescent-shaped markings.`
    },
    {
      commonName: "American Copper",
      scientificName: "Lycaena phlaeas",
      description: `7/8-1 1/8" (22-28 mm). Above, FW bright copper or brass-colored with dark spots and margin; HW dark brown with copper margin. Undersides mostly grayish with black dots; FW has some orange, HW has prominent submarginal orange band.`
    },
    {
      commonName: "Mourning Cloak",
      scientificName: "Nymphalis antiopa",
      description: `2 7/8-3 3/8" (73-86 mm). Large. Wing margins ragged. Dark with pale margins. Above, rich brownish-maroon... Below, striated, ash-black with row of blue-green to blue-gray chevrons just inside dirty yellow border.`
    },
    {
      commonName: "Giant Swallowtail",
      scientificName: "Papilio cresphontes",
      description: `3 3/8-5 1/2" (86-140 mm). Very large. Long, dark, spoon-shaped tails have yellow center. Dark brownish-black above with 2 broad bands of yellow spots... Thorax has yellow lengthwise spots or stripes.`
    },
    {
      commonName: "Cabbage White",
      scientificName: "Pieris rapae",
      description: `1 1/4-1 7/8" (32-48 mm). Milk-white above with charcoal FW tips, black submarginal sex spots on FW (1 on male, 2 on female) and on HW costa. Below, FW tip and HW pale to bright mustard-yellow, speckled with grayish spots and black FW spots.`
    },
    {
      commonName: "Red Admiral",
      scientificName: "Vanessa atalanta",
      description: `1 3/4-2 1/4" (44-57 mm). FW tip extended, clipped. Above, black with orange-red to vermilion bars across FW and on HW border. Below, mottled black, brown, and blue with pink bar on FW...`
    },
    {
      commonName: "Painted Lady",
      scientificName: "Vanessa cardui",
      description: `2-2 1/4" (51-57 mm). FW tip extended slightly, rounded. Above, salmon-orange with black blotches, black-patterned margins, and broadly black FW tips with clear white spots; outer HW crossed by small black-rimmed blue spots...`
    }
  ];
const searchBox = document.getElementById('butterfly-search');
const searchBtn = document.getElementById('search-btn');
const searchDiv = document.getElementById("search-container");
const butterflyList = document.getElementById('butterfly-list');
const checkboxes = document.querySelectorAll('input[type="checkbox"]');


  
function findMatches(q) {
  q = q.toLowerCase().trim();
  if (q.length > 20) {
    alert("Search term must be 20 characters or fewer.");
    return [];
  }
  if (!/^[a-z]+$/i.test(q)){
    alert("Search term must contain only letters (a-z).");
    return [];
  }

  // Determine selected types from the checkboxes
  const selectedTypes = Array.from(document.querySelectorAll('.type-filter:checked')).map(cb => cb.value);

  // Find matches in commonName, description or scientificName
  let matches = butterfliesData.filter(butterfly =>
    butterfly.commonName.toLowerCase().includes(q) ||
    butterfly.description.toLowerCase().includes(q) ||
    butterfly.scientificName.toLowerCase().includes(q)
  );

  // Filter matches further by selected types (if any). If none selected, no results.
  if (selectedTypes.length > 0) {
    matches = matches.filter(b => selectedTypes.includes(b.commonName));
  } else {
    matches = [];
  }
  const commonNames = matches.map(match => match.commonName);
  if (commonNames.length > 0) {
    alert("Matches found: " + commonNames.join(", "));
  } else {
    alert("No matches found.");
  }
  

  return matches;
}

function listMatches(t){
  let listDiv = document.querySelector("#search-results"); // assume it exists or will be created once
  if (listDiv) {
    listDiv.remove();
  }
  listDiv = document.createElement("div");
  listDiv.id = "search-results";
  searchDiv.insertAdjacentElement("afterend", listDiv);
  let searchList = document.createElement("ol");
  t = t.toLowerCase().trim();

  const tables = butterflyList.querySelectorAll("table");
  for (const table of tables) {
    let hasMatch = Array.from(table.querySelectorAll("td, th"))
      .some(cell => cell.textContent.toLowerCase().includes(t));

    const value = table.rows[1].cells[1].textContent;
    let hasTypeMatch = false;
    const selectedTypes = Array.from(document.querySelectorAll('.type-filter:checked')).map(cb => cb.value);
    for (const type of selectedTypes) {
      if (value === type) {
        hasTypeMatch = true;}
    }
    hasMatch = hasMatch && hasTypeMatch;

    if (hasMatch) {
      // clone the whole table
      const clone = table.cloneNode(true);
      clone.classList.add("cloned-table");
      const li = document.createElement("li");
      li.appendChild(clone);
      searchList.appendChild(li);
    }}
  listDiv.appendChild(searchList);
  if (searchList.children.length === 0){
    listDiv.remove(); // remove if no matches
  }
  if (t === "") {
    listDiv.remove(); // remove if search box is empty
  }
  return listDiv;
} 

  searchBtn.addEventListener('click', () => findMatches(searchBox.value));
  searchBox.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      findMatches(searchBox.value);
    }
    const text = searchBox.value.trim();
    listMatches(text);
  });
  for (const checkbox of checkboxes) {
    checkbox.addEventListener('change', () => {
      const text = searchBox.value.trim();
      listMatches(text);
    });
  };