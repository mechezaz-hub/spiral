turtle.set_position(0, 0)
turtle.turn_right()

def on_forever():
    turtle.pen(TurtlePenMode.DOWN)
    for index in range(11):
        turtle.forward(4 - index)
        turtle.turn_right()
    for index2 in range(11):
        turtle.turn_left()
        turtle.back(index2)
basic.forever(on_forever)
