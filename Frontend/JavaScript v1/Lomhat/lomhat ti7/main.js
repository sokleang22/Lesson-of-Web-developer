function sumEven(a,b) {
    let sum = 0;
    for (let i=  a ; i <= b ; i++){
        if (i % 2 !== 0){
            continue;
        }

        sum += i;
    }

    console.log(sum);
}

sumEven(1,10);