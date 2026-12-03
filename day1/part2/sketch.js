async function setup() {
  let lines = await loadStrings('../input.txt');
  let apparences = {}

  for (let i = 0; i < lines.length; i++){
    if (lines[i] === "") {
      continue
    }
    
    if (apparences[lines[i]] != null ) {
      apparences[lines[i]]++
      continue
    }

    apparences[lines[i]] = 1
  }

  //maior menor sempre atras
  let bigger = []
  
  for (const a in apparences) {

    let last = apparences[bigger[bigger.length - 1]]
    let menor = apparences[bigger[0]]
    let meio = apparences[bigger[1]]

    let atual = apparences[a]

    // linha == valor
    //apparences[linha] == quantas vezes aparece
    
    if (bigger.length < 3) {
      if (last == null) {
        bigger.push(a)
        continue
      }
    
      if (atual > menor) {
        bigger.unshift(a)
        continue
      }
    
      if (atual <= last) {
        bigger.push(a)
        continue
      }
    
      bigger.splice(1, 0, a)
      continue
    }

    if(atual <= last) {
      bigger.shift()
      bigger.push (a)
      continue
    }

    if (atual <= menor) {
      bigger.shift()
      if (atual <= meio) {
        bigger.splice(1, 0, a)
        continue
      }
      bigger.unshift(a)
    }
  }

  console.log(bigger[0] * bigger[1] * bigger[2])
  console.log(bigger.map(id => [id, apparences[id]]))
}
