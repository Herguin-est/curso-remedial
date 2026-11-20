for (let i = 1; i <= 10; i++) {
    let dado = Math.floor(Math.random() * 6) + 1;

    if (dado >= 1 && dado <= 6) {
        console.log("Lanzamiento " + i + ": " + dado);
    }
}