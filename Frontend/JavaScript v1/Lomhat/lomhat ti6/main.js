function Sum (a, b) {
    let sum = 0;
    for (let i  = a ; i <= b ; i++) {
        sum = sum + i;
    }

    console.log(sum);
}

Sum(1, 15);