
//const{test,expect} = require('@playwright/test')
import {test,expect} from '@playwright/test'
export class APIUtilsTest
{
apiContext:any
loginPayload:string


    constructor(apiContext:any,loginPayload:string)
    {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;
    }

    async getToken()
    {
     const apiResponse =  await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                        data:this.loginPayload
                });    

              await  expect(apiResponse.ok()).toBeTruthy();
                
                                const apiResponseJSON = await apiResponse.json();
                                const token = apiResponseJSON.token;

                                 return token;
    }

    async createOrder(orderPayload:string)
    {
        let response : {token:string, orderId: any} = {token: "",orderId: ""};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
                data : orderPayload,
                headers:
                {
                  'Authorization' : await response.token,
                  'Content-Type' : 'application/json'      
                }
        })

        const orderResponseJson = await orderResponse.json();
        console.log(orderResponseJson);

        console.log("Status:", orderResponse.status());
console.log("Response:", orderResponseJson);
        let orderId = orderResponseJson.orders[0];

        response.orderId = orderId;

        return response;

    }

}


module.exports = {APIUtilsTest}