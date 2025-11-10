const API_KEY = 'd2527fbaccf642a6808f15515fc832f7';

// Test fetching data
async function testFetch() {
    try {
        const response = await fetch(
            'https://api.football-data.org/v4/competitions/PL/standings',
            { headers: { 'X-Auth-Token': API_KEY } }
        );
        
        const data = await response.json();
        console.log(data); // Check browser console
        
    } catch (error) {
        console.error('Error:', error);
    }
}

// Run the test
testFetch();