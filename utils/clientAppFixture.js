

const base = require('@playwright/test');

exports.customtest = base.test.extend(
    {
        InputDetails :
        {
          username : "ArjunG756@gmail.com",
          password : "ArjuMeen@1234g"
        }
    }
)