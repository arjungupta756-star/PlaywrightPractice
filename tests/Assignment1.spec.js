

const{test,expect} = require('@playwright/test')
const{loginAndGoToBooking} = require('../helpers/bookingHelper');

test(("Assignment Full Booking Register"),async({browser,page})=>
{
    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByText("Register").click();
    await page.waitForLoadState('networkidle');
    await page.getByPlaceholder("you@email.com").fill("arjun.gupta756@gmail.com");
    await page.locator("#register-password").fill("Arjumeen@1234");
    await page.getByPlaceholder("Repeat your password").fill("Arjumeen@1234");
    await page.getByText("Create Account").click();
    await page.pause();
}
)

test(("Assignment Full Booking Login Action Add Event"),async({page})=>
{
    //Step 1
    const title = "DanceProgram 2nd Jan 2028";
    await loginAndGoToBooking(page);

    //Step 2

    await page.getByText("Admin").click();
    await page.locator("[href='/admin/events']").nth(0).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/\/events/);
    await page.getByLabel("Title").fill(title);
    await page.getByPlaceholder('Describe the event').fill("Pakhi dance 2027");
    await page.getByLabel("Category").selectOption("Festival");
    await page.getByLabel("City").fill("Jhansi");
    await page.getByLabel("Venue").fill("panchkuiya jhansi");
    
    await page.getByLabel("Event Date").fill("2028-01-02T10:00");
    const value = await page.getByLabel("Event Date").inputValue();
console.log(value);
await page.getByLabel("Price").fill("100.11");
await page.getByLabel("Total Seats").fill("500");

await page.locator("#add-event-btn").click();

await page.pause();
})


test(('Assignment 1 Book Seat and Check Reduction'),async({page})=>
{
 const title = "DanceProgram 2nd Jan 2028";
       await loginAndGoToBooking(page);
   
    //Step 3

    await page.locator("[data-testid='nav-events']").click();
await page.locator("article[data-testid='event-card']").first().waitFor();
const text = await page.locator("article[data-testid='event-card']").filter({hasText:title}).
getByText("seat").innerText();

const seatBeforeBook = parseInt(text);
console.log(text);
console.log("seat before booking: ", seatBeforeBook);


await page.locator("article[data-testid='event-card']").filter({hasText:title}).getByText("Book Now").click();

await expect(page.getByText("Book Tickets")).toBeVisible({timeout:5000});

await page.getByPlaceholder("Your full name").fill("Meenakshi12");
await page.getByPlaceholder("you@email.com").fill("Meenakshi123@gmail.com");
await page.getByLabel("Phone").fill("9178009012");
await page.getByText("Confirm Booking").click();

await expect(page.locator(".booking-ref")).toBeVisible();
const BookingRef= (await page.locator(".booking-ref").innerText()).trim();
console.log("booking id:",  BookingRef);

await page.getByText("View My Bookings").click();

await page.locator("#booking-card").first().waitFor();

await expect(await page.locator("#booking-card").filter({hasText:BookingRef})).toContainText(title);


await page.locator("#nav-events").click();
await page.locator('#event-card').filter({hasText:title}).waitFor();
//await page.waitForTimeout(3000);

await expect.poll(async () => {

    const seatsValue = await page.locator('#event-card')
        .filter({hasText:title})
        .getByText("seats").innerText();

    const seatsAfterReduction = parseInt(seatsValue);

    console.log("seats after booking:", seatsAfterReduction);

    return seatsAfterReduction;

}, { timeout: 10000 }).toBe(seatBeforeBook - 1);

}
)