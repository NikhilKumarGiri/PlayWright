class APIUtils
{
    constructor(apiContext,loginPayloadData){
        this.apiContext=apiContext;
        this.loginPayloadData=loginPayloadData;
    }
    //we have to make this function async because we are using await inside it
    async getToken()
    {
        const loginResponse=await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
            data:this.loginPayloadData
        });
        //no need to use expect here because we are not writing test case here, we are just creating a function to get 
        // the token
        //expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson =await loginResponse.json();
        const token=loginResponseJson.token;
        return token;

    }
    async createOrder(orderPayLoad)
    {
        let response={};
        response.token=await this.getToken();
        //this we are using to get the token from the getToken function
         const orderResponse=await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',{
        data:orderPayLoad,
        headers:{
            //previously we are using getToken() function to get the token but now we are using this.getToken() because we 
            // are calling the function from the class
            'Authorization':response.token,
            'Content-type':'application/json'
        }
    })
    //order response stored in orderResponseJson variable
    const orderResponseJson=await orderResponse.json();
    console.log(orderResponseJson);
    const orderId=orderResponseJson.orders[0];
    response.orderId=orderId;
    return response;

    }
}
 module.exports={APIUtils};