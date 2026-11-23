// Find the page controls and keep references to the result sections.
const button1 = document.getElementById('addLoot');
const button2 = document.getElementById('splitLoot');
const results = document.getElementById('results');
const results2 = document.getElementById('results2');

// Hide both result sections until loot is added or split.
results.style.visibility = 'hidden';
results2.style.visibility = 'hidden';

// Keep loot outside the click handlers so it remains available between clicks.
const loot = [];

// Calls the addLoot function when the Add Loot button is clicked.
button1.addEventListener('click', addLoot);
button2.addEventListener('click', splitLoot);

function addLoot(){
    // Bring back the loot table section.
    results.style.visibility = 'visible';

    let materialInput = document.getElementById("lootName").value;
    // Make names case-insensitive by converting them to lowercase.
    materialInput = materialInput.toLowerCase();

    // Require at least one item before the user enters "done".
    if(materialInput === 'done' && loot.length === 0){
        document.getElementById("output1").innerText =
            'Must insert at least 1 item';
        results.style.visibility = 'hidden';
        return;
    }else if(materialInput === ''){
        document.getElementById("output1").innerText =
            'Cannot allow an empty item name';
        if(loot.length === 0){
            results.style.visibility = 'hidden';
        }
        return;
    }

    let valueInput = parseInt(
        document.getElementById("lootValue").value
    );

    // Validate the value before changing the loot list.
    if(isNaN(valueInput) || valueInput <= 0){
        document.getElementById("output1").innerText =
            "Please enter a valid positive number.";
        return;
    }

    document.getElementById("output1").innerText = "";

    // Combine duplicate item values instead of creating duplicate entries.
    let dupeCheck = false;
    for(let i = 0; i < loot.length; i++){
        if(loot[i].name === materialInput){
            valueInput += loot[i].value;
            loot[i] = { name: materialInput, value: valueInput };
            dupeCheck = true;
            break;
        }
    }

    if(dupeCheck === false){
        loot.push({ name: materialInput, value: valueInput });
    }

    // Sort the loot array from highest value to lowest value.
    for(let i = 0; i < loot.length - 1; i++){
        for(let j = i + 1; j < loot.length; j++){
            if(loot[i].value < loot[j].value){
                const temp = loot[i];
                loot[i] = loot[j];
                loot[j] = temp;
            }
        }
    }

    renderLoot(loot, "output2", "output3");
}

function splitLoot(){
    const partyNumber = parseInt(
        document.getElementById('partyNumber').value
    );

    if(loot.length === 0){
        document.getElementById("output1").innerText =
            "Add loot before splitting.";
        return;
    }

    if(isNaN(partyNumber) || partyNumber <= 0 || partyNumber%1 >0){
        document.getElementById("output1").innerText =
            "Enter a valid party member count.";
        return;
    }

    results2.style.visibility = 'visible';

    // Create a separate split list so the original loot values stay unchanged.
    const splitTable = [];
    for(let i = 0; i < loot.length; i++){
        splitTable.push({
            name: loot[i].name,
            value: loot[i].value / partyNumber
        });
    }

    renderLoot(splitTable, "output4", "output5");
}

function renderLoot(items, targetId, totalId){
    const tbody = document.getElementById(targetId);

    // Clear old rows so each click rebuilds the table instead of duplicating rows.
    tbody.replaceChildren();

    let totalVal = 0;
    for(let i = 0; i < items.length; i++){
        const tr = document.createElement('tr');
        const td1 = document.createElement('td');
        const td2 = document.createElement('td');
        const td3 = document.createElement('td');

        td1.innerHTML = i + 1;
        td2.innerHTML = items[i].name;
        td3.innerHTML = items[i].value.toFixed(2);

        tr.append(td1, td2, td3);
        tbody.append(tr);
        totalVal = totalVal + items[i].value;
    }

    document.getElementById(totalId).innerText = totalVal.toFixed(2);
    document.getElementById('lootName').value = '';
    document.getElementById('lootValue').value = '';
}
