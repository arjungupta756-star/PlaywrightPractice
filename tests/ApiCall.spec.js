const { test, expect, request } = require('@playwright/test');

test('Make login API call', async () => {
    const apiContext = await request.newContext();

    try {
        const response = await apiContext.post(
            'https://rahulshettyacademy.com/api/ecom/auth/login',
            {
                data: {
                    userEmail: 'ArjunG756@gmail.com',
                    userPassword: 'ArjuMeen@1234g'
                }
            }
        );

        expect(response.ok()).toBeTruthy();

        const responseBody = await response.json();

        expect(responseBody.token).toBeTruthy();
        console.log('API response status:', response.status());
        console.log('Login successful:', responseBody.message);
    } finally {
        await apiContext.dispose();
    }
});
