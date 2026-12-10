// basic demo
var mycobot = require("mycobot")

// obj Based on SerialPort
const { SerialPort } = require("serialport")
var obj = new SerialPort({ path: process.env.PORT_PATH || "/dev/ttyACM0", baudRate: 115200 })

var down_position = [0, -30, -100, 50, 0, -45]

var up_position = [0, 0, 0, 0, 0, -45]

var speed = 100;

var delay = 1000;


async function main(position, gripper) {

    console.log(position);

    obj.write(mycobot.sendAngles(position.slice(0), speed));
    await sleep(delay);

    obj.write(mycobot.setGripperValue(gripper, speed));
    await sleep(delay);

    var newPos = position == up_position ? down_position : up_position;
    var newGrip = gripper == 0 ? 100 : 0;
    console.log(newPos)
    await main(newPos, newGrip);
}


main(up_position, 100);





function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


