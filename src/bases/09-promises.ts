const myPromise = new Promise<boolean>((resolve, reject) => {
    setTimeout(() => {
        //! Yo quiero mi dinero
        // resolve(true);
        reject(`No money :c`);
    }, 2000);
});

myPromise.then((myMoneyBack => {
    console.log(`Tengo mi dinero ${myMoneyBack}`);
})).catch(reason => {
    console.warn(reason);
}).finally(() => {
    console.log("Continue?");
});