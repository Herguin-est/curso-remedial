function getSubsets(arr, num) {
    let r = [];
    let seen = new Set();

    function search(indice, conjunto, sum) {

        if (sum === num && conjunto.length > 0) {
            let key = conjunto.join(",");

            if (!seen.has(key)) {
                r.push([...conjunto]);
                seen.add(key);
            }
        }

        if (indice === arr.length) {
            return;
        }

        conjunto.push(arr[indice]);
        search(indice + 1, conjunto, sum + arr[indice]);
        conjunto.pop();

        search(indice + 1, conjunto, sum);
    }

    search(0, [], 0);

    r.sort((a, b) => {
        if (a.length !== b.length) {
            return a.length - b.length;
        }

        for (let i = 0; i < a.length; i++) {
            if (a[i] !== b[i]) {
                return a[i] - b[i];
            }
        }

        return 0;
    });

    return r;
}