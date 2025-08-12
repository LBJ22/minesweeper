// run all the code once the page has loaded
document.addEventListener('DOMContentLoaded', () => {

    // FUNCTION FOR ASSIGNING MINES TO 10 RANDOM SPACES
    function placeMines () {

        // array for storing the mine locations
        let mineLocations = [];

        // produce 10 random spaces for the mines to be located
        while (mineLocations.length < 10) {
            let random = Math.floor(Math.random() * 64);
            if (mineLocations.indexOf(random) === -1) {
                mineLocations.push(random);
            }
        }

        // return the array of mine locations
        return mineLocations;
    }

    // FUNCTION FOR CREATING THE GRID SPACES
    function createGrid () {

        // target the .grid element
        const grid = document.querySelector('.grid');

        // create 64 spaces for the grid
        for (let i = 0; i < 64; i++) {
            let space = document.createElement('div');
            space.classList.add('space');
            space.id = i;
            grid.appendChild(space);
        }
        
    }

    // FUNCTION FOR CALCULATING THE NUMBER OF MINES SURROUNDING A SPACE
    function calcNumMines (index, mineLocations) {

        // variable for the number of mines, and the locations of edge cases
        let numMines = 0;
        let topRow = [1, 2, 3, 4, 5, 6];
        let bottomRow = [57, 58, 59, 60, 61, 62];
        let leftEdge = [8, 16, 24, 32, 40, 48];
        let rightEdge = [15, 23, 31, 39, 47, 55];

        // check corner cases
        if (index == 0) {
            numMines += mineLocations.filter((element) => {
                return element === 1 || element === 8 || element === 9;
            }).length;
        } else if (index == 7) {
            numMines += mineLocations.filter((element) => {
                return element === 6 || element === 14 || element === 15;
            }).length;
        } else if (index == 56) {
            numMines += mineLocations.filter((element) => {
                return element === 48 || element === 49 || element === 57;
            }).length;
        } else if (index == 63) {
            numMines += mineLocations.filter((element) => {
                return element === 54 || element === 55 || element === 62;
            }).length;
        }

        // check top row cases
        else if (topRow.includes(index)) {
            numMines += mineLocations.filter((element) => {
                return element === index-1 || element === index+1 || element === index+7 || element === index+8 || element === index+9;
            }).length;
        }

        // check right edge cases
        else if (rightEdge.includes(index)) {
            numMines += mineLocations.filter((element) => {
                return element === index-8 || element === index-9 || element === index-1 || element === index+7 || element === index+8;
            }).length;
        }

        // check bottom row cases
        else if (bottomRow.includes(index)) {
            numMines += mineLocations.filter((element) => {
                return element === index-1 || element === index-9 || element === index-8 || element === index-7 || element === index+1;
            }).length;
        }

        // check left edge cases
        else if (leftEdge.includes(index)) {
            numMines += mineLocations.filter((element) => {
                return element === index-8 || element === index-7 || element === index+1 || element === index+9 || element === index+8;
            }).length;
        }

        // else - normal case
        else {
            numMines += mineLocations.filter((element) => {
                return element === index-9 || element === index-8 || element === index-7 || element === index-1 || element === index+1 || element === index+7 || element === index+8 || element === index+9;
            }).length;
        }

        // return the number of mines found
        return numMines.toString();
    }

    // create the grid and the mine locations
    createGrid();   
    let mineLocations = placeMines();
    
    // game complete variable, object for colors of numbers and count for successful digs
    let complete = 0;
    let numColors = {
        '0' : '#2d2d2d',
        '1' : '#1368de',
        '2' : '#13ab4a',
        '3' : '#da9b25',
        '4' : '#dc5411',
        '5' : '#da1116',
        '6' : '#7a11ee'
    };
    let success = 0;
    let flag = 0;

    // target the flag icon button
    const flagBtn = document.getElementById('choose-flag');
    // add click event listener for flag button
    flagBtn.addEventListener('click', () => {
        if (flag === 0) {
            flag = 1;
            flagBtn.style.backgroundColor = 'skyblue';
        } else {
            flag = 0;
            flagBtn.style.backgroundColor = 'lightgrey';
        }
        console.log(flag);
    });

    // target the spaces in the grid
    const spaces = document.querySelectorAll('.space');
    
    // add click event listener for each space
    spaces.forEach((space) => {
        space.addEventListener('click', () => {

            // if in flag mode - place a flag
            if (flag) {
                // if space already flagged - remove flag
                if (space.classList.contains('flagged')) {
                    space.removeChild(space.firstElementChild);
                    space.classList.remove('flagged');
                } 
                // if not flagged - add a flag
                else {
                    let placeFlag = document.createElement('i');
                    placeFlag.classList.add('fa-solid', 'fa-flag');
                    space.classList.add('flagged');
                    space.appendChild(placeFlag);
                }
                
            }

            // only play game if it is incomplete
            else if (!complete) {

                //  change the styling of the space
                space.style.backgroundColor = '#efefef';

                // condition if the space clicked is a mine
                if (mineLocations.indexOf(parseInt(space.id)) >= 0) {

                    let sound = new Audio('explosion-sound.wav');
                    sound.play();   

                    for (let i = 0; i < mineLocations.length; i++) {
                        // collect each mine space
                        let mineSpace = document.getElementById(mineLocations[i]);
                        
                         // remove a flag icon if there is one
                        if (mineSpace.classList.contains('flagged')) {
                            mineSpace.removeChild(mineSpace.firstChild);
                        }

                        // add an explosion icon to all spaces with a mine
                        let mineIcon = document.createElement('i');
                        mineSpace.appendChild(mineIcon);
                        mineIcon.classList.add('fa-solid', 'fa-explosion');

                    }
                
                    // display an alert
                    alert('Oops! you stepped on a mine...');

                    // game is complete
                    complete = 1;
                } else {

                    // increment success count
                    success++;

                    // calculate the number of mines surrounding the space
                    let numMines = calcNumMines(parseInt(space.id), mineLocations);
                    console.log(numMines);

                    // display the number of mines around the space if there is at least one
                    if (numMines > 0) {
                        space.textContent = numMines;
                        space.style.color = numColors[numMines];
                    }
                    
                }

                if (success === 54) {
                    complete = 1;
                    alert('Congratulations! You made your way through the minefield');
                    alert('Refresh the page to start a new game');
                }
            }

        });
    });
});