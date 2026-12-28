

const {test,expect} = require('@playwright/test')
const{loginAndGoToBooking} = require('../helpers/bookingHelper');


test(('Single Ticket Refund'), async({page})=>
{
    //step 1
    await loginAndGoToBooking(page);

     //step 2
    await page.getByRole("link",{name: 'Browse Events'}).nth(0).click();
    await page.locator("[data-testid='book-now-btn']").first().click();
    await page.locator("#customerName").fill("Arjun Gupta");
    await page.locator("#customer-email").fill("arjun.gupta756@gmail.com");
    await page.locator("#phone").fill("7303116904");
    await page.locator("#confirm-booking").click();

    //step 3

    await page.getByText("View My Bookings").click();
   await expect(page).toHaveURL(/\/bookings/);
   // await expect(page.url()).toContain("/bookings"); this wont wait for url always to load so error
   await page.locator("#booking-card").first().getByText("View Details").click(); 
   await expect(page.getByText("Booking Information")).toBeVisible();

   //step 4
   
   const BookingId = await page.locator("span.text-gray-900").nth(1).innerText();
   console.log(BookingId);
   const eventTitle = await page.locator("h1").innerText();
   console.log(eventTitle);
   await expect(BookingId.charAt(0)).toBe(eventTitle.charAt(0));
   

   //step 5
await page.getByText("Check eligibility").click();
await expect(page.locator("#refund-spinner")).toBeVisible();
await expect(page.locator("#refund-spinner")).toBeHidden({timeout:6000});


await expect(page.locator("#refund-result")).toBeVisible();
const RefundContext = await page.locator("#refund-result").innerText();

const splitBreak = RefundContext.split(".");
console.log(splitBreak);

await expect(splitBreak[0]).toContain("Eligible for refund");
await expect(splitBreak[1].trim()).toContain("Single-ticket bookings qualify for a full refund");

}
)

test("multi ticket booking",async({page})=>
{
await loginAndGoToBooking(page); 
await page.locator("#book-now-btn").first().click();

await page.locator("#customerName").fill("Arjun Gupta");
    await page.locator("#customer-email").fill("arjun.gupta756@gmail.com");
    await page.locator("#phone").fill("7303116904");
    await page.getByText("+").nth(1).click();
    await page.getByText("+").nth(1).click();
    await page.locator("#confirm-booking").click();
    await page.getByText("View My Bookings").click();


    await expect(page).toHaveURL(/\/bookings/);
await page.locator("#booking-card").first().getByText("View Details").click(); 
   await expect(page.getByText("Booking Information")).toBeVisible();
const BookingId = await page.locator("span.text-gray-900").nth(1).innerText();
   console.log(BookingId);
   const eventTitle = await page.locator("h1").innerText();
   console.log(eventTitle);
   await expect(BookingId.charAt(0)).toBe(eventTitle.charAt(0));
 await page.getByText("Check eligibility").click();
await expect(page.locator("#refund-spinner")).toBeVisible();
await expect(page.locator("#refund-spinner")).toBeHidden({timeout:6000});


await expect(page.locator("#refund-result")).toBeVisible();
const RefundContext = await page.locator("#refund-result").innerText();

const splitBreak = RefundContext.split(".");
console.log(splitBreak);

await expect(splitBreak[0]).toContain("Not eligible for refund");
await expect(splitBreak[1].trim()).toContain("Group bookings (3 tickets) are non-refundable");
}
)