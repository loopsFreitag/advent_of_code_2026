
async function setup() {
  let instruction = await loadStrings('../input.txt');
  let path = ["r", "o", "y", "g", "b", "v"]
  let steps = 0
  let position = 0
    
  for (let i = 0; i < instruction[0].length; i++){
  let ml = true
    while(ml) {
      position++
      steps++
      if (position == path.length) {
        position = 0
      }
      if (path[position] == instruction[0][i]) {
        ml = false
        break
      }
    }
  }
  console.log(steps)
}


