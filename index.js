function tribonacci(signature,n){
  if (n === 0) {
    return [] 
  }
  let arr = []
  for (i = 3; i < n; i++) {
    signature.push(signature[i - 1] + signature[i - 2] + signature[i - 3])  
  }
  if (n < 4) {
    for (let i = 0; i < n; i++) {
      arr.push(signature[i])
    }
    return arr 
  }
  return signature 
}