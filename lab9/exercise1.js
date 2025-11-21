// Task 1.1
function createPromise() {
    let fruits =["apple", "orange", "banana"]
    let p= new Promise((resolve, reject) => 
        setTimeout(() => {resolve(fruits)}, 2000)
    );

    return p 
}
createPromise()
    .then(myValue => {console.log(myValue);
    return myValue})
   


//Task 1.2
(function () {
    function randomPromise() {
        let p = new Promise((resolve, reject) => {
            let chance = Math.random();
            if (chance > 0.5) {
                resolve("Operation successful!");
            } else {
                reject("Operation failed!");
            }
        });

        return p;
    }

    randomPromise()
        .then(msg => console.log("✓", msg))
        .catch(err => console.error("✗", err));
})();


// Task 1.3
(function () {

    function step1() {
        let p = new Promise(resolve =>
            setTimeout(() => {
                console.log("Step 1: Preparing ingredients");
                resolve("Ingredients ready");
            }, 1000)
        );
        return p;
    }

    function step2(previous) {
        let p = new Promise(resolve =>
            setTimeout(() => {
                console.log("Step 2: Cooking");
                resolve("Food cooked");
            }, 1000)
        );
        return p;
    }

    function step3(previous) {
        let p = new Promise(resolve =>
            setTimeout(() => {
                console.log("Step 3: Plating");
                resolve("Meal ready!");
            }, 1000)
        );
        return p;
    }

    step1()
        .then(result => step2(result))
        .then(result => step3(result))
        .then(final => console.log("Final result:", final));

})();


// Task 1.4
(function () {
    function loadUsers() {
        let p = new Promise(resolve =>
            setTimeout(() => resolve(["Alice", "Bob", "Charlie"]), 2000)
        );
        return p;
    }

    function loadPosts() {
        let p = new Promise(resolve =>
            setTimeout(() => resolve(["Post A", "Post B", "Post C"]), 1000)
        );
        return p;
    }

    function loadComments() {
        let p = new Promise(resolve =>
            setTimeout(() => resolve(42), 1500)
        );
        return p;
    }

    Promise.all([loadUsers(), loadPosts(), loadComments()])
        .then(values => {
            console.log("Users:", values[0]);
            console.log("Posts:", values[1]);
            console.log("Comments:", values[2]);
        });

})();
