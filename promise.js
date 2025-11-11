// pada promise, yang dilakuin yang lebih dulu waktunya
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// const fetch = () => { 
//     return new Promise((resolve, reject) => {
//         setTimeout(() => resolve("Success fetched data!"), 200)
//     })
// }

// lakukan fetch
// fetch().then(data => console.log(data));
delay(500).then(() => console.log('Executed after 500ms'));

// fetch JSON API Placeholder
const fetchAPI = async() => { //async untuk await, dengan menunggu respon dari API
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
    }
    catch (error) {
        console.error('Fetch error:', error.message);
    }
}

fetchAPI();