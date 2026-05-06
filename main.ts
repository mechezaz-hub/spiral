turtle.setPosition(0, 0)
turtle.turnRight()
basic.forever(function on_forever() {
    turtle.pen(TurtlePenMode.Down)
    for (let index = 0; index < 11; index++) {
        turtle.forward(4 - index)
        turtle.turnRight()
    }
    for (let index2 = 0; index2 < 11; index2++) {
        turtle.turnLeft()
        turtle.back(index2)
    }
})
