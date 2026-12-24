import {test, expect} from "@playwright/test";

var userId : any;
test("GET Method", async ({request}) => {
    const response : any = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    console.log(await response.text());
    expect(response.status()).toBe(200)
})

test.only("POST Method", async ({request}) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts',
    {
        data : {
            "title": "Playwright Automation",
            "body": "Learning REST API testing",
            "userId": 1
        },
        headers : {
            "Accept" : "application/json"
        }
    })
    console.log(await response.json());
    expect(response.status()).toBe(201) 
    const res = await response.json()
    userId = res.id
})

