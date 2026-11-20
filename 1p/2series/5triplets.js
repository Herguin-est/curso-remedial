let a = [-2, 2, 3, -5, 9]
for(let i = 0; i < a.length; i++)
  for(let j = i+1; j < a.length; j++)
    for(let k = j+1; k < a.length; k++)
      console.log(a[i], a[j], a[k])