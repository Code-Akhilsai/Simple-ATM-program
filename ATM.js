import readline from "readline";
import fs from "fs";
const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let total_amount = Number(fs.readFileSync("balance.txt", "utf8"));

function ATM(option) {
  //Deposite  logic
  const deposite_fun = () => {
    r1.question("\nEnter the deposite amount:", (d_amount) => {
      total_amount = total_amount + Number(d_amount);
      fs.writeFileSync("balance.txt", total_amount.toString());
      if (total_amount !== 0) {
        console.log(
          `\n${d_amount} Amount successfully deposited in your account.`
        );

        setTimeout(() => {
          r1.question("\n Do you want to check balance ? y/n :", (cb) => {
            if (cb === "y") {
              console.log(`Total balance : ${total_amount}`);
              setTimeout(() => console.log("\n \nThank You 🙏🏼"), 1500);

              r1.close();
            } else {
              setTimeout(() => console.log("\n \nThank You 🙏🏼"), 1500);

              r1.close();
            }
          });
        }, 3000);
      } else {
        console.log("\nFailed to deposite the amount!!");

        r1.close();
      }
    });
  };

  // Withdraw logic

  const withdraw_fun = () => {
    r1.question("Enter the withdraw amount :", (w_amout) => {
      if (Number(w_amout) > total_amount) {
        console.log("Unable to withdraw due to insufficent funds");
        setTimeout(() => console.log("Thank You 🙏🏼"), 1500);
      } else {
        total_amount = total_amount - w_amout;
        fs.writeFileSync("balance.txt", total_amount.toString());
        console.log(
          `${w_amout} amount is withdrawed from your account successfully.`
        );
        setTimeout(() => {
          r1.question("\n Do you want to check balance ? y/n :", (cb) => {
            if (cb === "y") {
              console.log(`Total balance : ${total_amount}`);
              setTimeout(() => console.log("\n \nThank You 🙏🏼"), 1500);

              r1.close();
            } else {
              setTimeout(() => console.log("\n \nThank You 🙏🏼"), 1500);

              r1.close();
            }
          });
        }, 3000);
      }
    });
  };

  //Check balance logic

  const check_bal_fun = () => {
    r1.question("Enter the pin :", (pin) => {
      if (Number(pin) < 10000) {
        setTimeout(() => {
          console.log(`Total balance : ${total_amount}`);
        }, 2000);

        setTimeout(() => console.log("\n Thank You 🙏🏼"), 3500);
        r1.close();
      } else {
        console.log("Invalid pin!!");

        setTimeout(() => console.log("\n \nThank You 🙏🏼"), 1500);

        r1.close();
      }
    });
  };

  switch (option) {
    case "1":
      return deposite_fun();
      break;

    case "2":
      return withdraw_fun();
      break;

    case "3":
      return check_bal_fun();
      break;

    default:
      return "Invalid option number";
      break;
  }
}

console.log("\n Choose the give options below:");
console.log("\n 1.Deposite");
console.log("\n 2.Withdraw");
console.log("\n 3.Check balance");

r1.question("\n Enter the number of the option that you choosed :", (number) =>
  ATM(number)
);
