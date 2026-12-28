

//const base = require('@playwright/test');
import{test as basetest} from '@playwright/test'

//type InputDetails =
//{
  //  username : string,
    //password : string
//}

interface InputDetails
{
    username : string,
    password : string
}

export const customtest = basetest.extend<{InputDetails:InputDetails}>
(
    {
        InputDetails :
        {
          username : "ArjunG756@gmail.com",
          password : "ArjuMeen@1234g"
        }
    }
)