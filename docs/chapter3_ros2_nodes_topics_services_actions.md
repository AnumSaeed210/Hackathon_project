---
sidebar_position: 3
title: "Chapter 3 — ROS 2: Nodes, Topics, Services & Actions"
---

Welcome to the third chapter of "Physical AI & Humanoid Robotics." In this chapter, we will dive into the heart of robot communication: the Robot Operating System (ROS 2). ROS 2 is the backbone of modern robotics, providing the tools and conventions for different parts of your robot's software to communicate with each other. Understanding ROS 2 is like learning the language of robots, and it's a crucial skill for anyone working in this field.

## What is ROS 2?

ROS 2 is an open-source framework for robotics that provides a structured way to build and manage complex robot software. It's not a traditional operating system like Windows or Linux, but rather a set of libraries and tools that help you write modular and reusable code. Think of it as a software development kit (SDK) specifically designed for robotics.

At its core, ROS 2 is all about communication. It allows you to create a network of independent processes, called **nodes**, that can exchange information and work together to achieve a common goal. This modular approach is perfect for robotics, where you have many different components (sensors, motors, AI algorithms, etc.) that need to coordinate their actions.

In this chapter, we will explore the four main communication methods in ROS 2:
- **Nodes**: The fundamental building blocks of a ROS 2 system.
- **Topics**: For continuous streams of data.
- **Services**: For request-response interactions.
- **Actions**: For long-running tasks that provide feedback.

We'll use a humanoid robot as our main example to illustrate these concepts. Imagine a humanoid robot that can walk, talk, and interact with its environment. This robot has many different components: cameras for vision, microphones for hearing, motors for movement, and a "brain" for decision-making. All these components need to communicate with each other, and that's where ROS 2 comes in.

## Nodes: The Building Blocks of ROS 2

A **node** is the most basic element of a ROS 2 system. It's a process that performs a specific task. You can think of a node as a small, independent program that is part of a larger robotic application. For our humanoid robot, we might have several nodes:

- A `camera_node` that reads data from the robot's cameras.
- A `motor_controller_node` that controls the robot's joints.
- A `navigation_node` that plans the robot's movements.
- A `voice_recognition_node` that processes voice commands.

Each of these nodes is responsible for a single task, and they can be written in different programming languages (like Python or C++). They can also be run on different computers, allowing you to create a distributed system.

Here's a simple diagram illustrating the concept of nodes in a humanoid robot:

```mermaid
graph TD;
    A[camera_node] --> C{ROS 2 Network};
    B[motor_controller_node] --> C;
    D[navigation_node] --> C;
    E[voice_recognition_node] --> C;
```

### Creating a Simple ROS 2 Node (Python)

Let's create a simple ROS 2 node using the `rclpy` library (ROS Client Library for Python). This node will just print a message to the console.

First, you need to have ROS 2 installed and your environment set up. If you haven't done this already, please refer to the official ROS 2 documentation.

Now, let's write the code for our first node. Create a file named `simple_node.py`:

```python
import rclpy
from rclpy.node import Node

class SimpleNode(Node):
    def __init__(self):
        super().__init__('simple_node')
        self.get_logger().info('Hello from the simple node!')

def main(args=None):
    rclpy.init(args=args)
    node = SimpleNode()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

Let's break down this code:
1. We import the necessary libraries: `rclpy` and `Node`.
2. We create a class `SimpleNode` that inherits from `Node`.
3. In the constructor, we call the parent class's constructor and give our node a name: `'simple_node'`.
4. We use `self.get_logger().info()` to print a message. This is the standard way to log information in ROS 2.
5. The `main` function initializes `rclpy`, creates an instance of our node, and then calls `rclpy.spin(node)`. This function keeps the node running so it can continue to do its work.
6. Finally, `rclpy.shutdown()` cleans up the ROS 2 resources when the node is stopped.

To run this node, open a terminal, source your ROS 2 setup file, and then run the script:

```bash
ros2 run your_package_name simple_node.py
```

You should see the message "Hello from the simple node!" printed to the console.

## Topics: One-Way Asynchronous Communication

**Topics** are one of the most common communication methods in ROS 2. They are used for continuous streams of data, like sensor readings, camera images, or the robot's state.

Topics use a **publish-subscribe** model. A node can **publish** messages to a topic, and other nodes can **subscribe** to that topic to receive the messages. This is a one-way, asynchronous communication method. The publisher doesn't know who is subscribing, and the subscribers don't know who is publishing. This decoupling is very powerful, as it allows you to add or remove nodes without affecting the rest of the system.

For our humanoid robot, we could have several topics:

- `/camera/image_raw`: A topic for the raw camera images. The `camera_node` would publish to this topic, and a `vision_node` could subscribe to it to process the images.
- `/joint_states`: A topic for the current state of the robot's joints (position, velocity, etc.). The `motor_controller_node` would publish to this topic.
- `/cmd_vel`: A topic for velocity commands. The `navigation_node` could publish to this topic to tell the robot how to move.

Here's a diagram illustrating the publish-subscribe model:

```mermaid
graph TD;
    Publisher -- "Publishes message" --> Topic;
    Topic -- "Sends message to" --> Subscriber1;
    Topic -- "Sends message to" --> Subscriber2;
```

### Publishing and Subscribing in Python

Let's create a simple publisher and subscriber in Python. The publisher will publish a string message to a topic, and the subscriber will receive the message and print it to the console.

#### The Publisher

Create a file named `talker.py`:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class TalkerNode(Node):
    def __init__(self):
        super().__init__('talker_node')
        self.publisher_ = self.create_publisher(String, 'chatter', 10)
        self.timer = self.create_timer(1.0, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello, world! {self.i}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    node = TalkerNode()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

In this code:
- We import `String` from `std_msgs.msg`. This is a standard message type for sending strings.
- We create a publisher using `self.create_publisher()`. We specify the message type (`String`), the topic name (`'chatter'`), and the queue size (`10`). The queue size is a quality-of-service (QoS) setting that determines how many messages to buffer if the subscriber is not keeping up.
- We create a timer that calls the `timer_callback` function every 1 second.
- In the `timer_callback`, we create a `String` message, set its `data` field, and then publish it using `self.publisher_.publish(msg)`.

#### The Subscriber

Now, create a file named `listener.py`:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class ListenerNode(Node):
    def __init__(self):
        super().__init__('listener_node')
        self.subscription = self.create_subscription(
            String,
            'chatter',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: "{msg.data}"')

def main(args=None):
    rclpy.init(args=args)
    node = ListenerNode()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

In this code:
- We create a subscriber using `self.create_subscription()`. We specify the message type, the topic name, the callback function to call when a message is received (`self.listener_callback`), and the queue size.
- The `listener_callback` function receives the message as an argument and prints its content to the console.

To run these nodes, open two terminals. In the first terminal, run the talker:
```bash
ros2 run your_package_name talker.py
```

In the second terminal, run the listener:
```bash
ros2 run your_package_name listener.py
```

You should see the talker publishing messages and the listener receiving them.

## Services: Two-Way Synchronous Communication

**Services** are used for request-response communication. They are ideal for situations where you need to perform a specific action and get a result back, like querying a database or asking a robot to perform a specific task.

Services use a **client-server** model. A **service client** sends a request to a **service server**, and the server processes the request and sends back a response. This is a synchronous communication method, meaning the client will wait until it receives a response from the server.

For our humanoid robot, we could have several services:
- `/get_joint_angle`: A service to get the current angle of a specific joint. The client would send the joint name in the request, and the server would return the angle in the response.
- `/set_led_color`: A service to set the color of an LED on the robot. The client would send the color in the request, and the server would return a success or failure message in the response.
- `/calculate_inverse_kinematics`: A service to calculate the joint angles required to move the robot's hand to a specific position.

Here's a diagram illustrating the client-server model:
```mermaid
graph TD;
    Client -- "Sends request" --> Server;
    Server -- "Processes request" --> Server;
    Server -- "Sends response" --> Client;
```

### Creating a Service and Client in Python

Let's create a simple service and client. The service will add two integers, and the client will send two integers and receive the sum.

First, we need to define the service message format. Create a file named `AddTwoInts.srv` in a directory named `srv` inside your package:

```
int64 a
int64 b
---
int64 sum
```

The first part of the file is the request, and the second part (after the `---`) is the response.

Now, let's create the service server. Create a file named `add_two_ints_server.py`:

```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class AddTwoIntsServerNode(Node):
    def __init__(self):
        super().__init__('add_two_ints_server')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Incoming request\na: {request.a} b: {request.b}')
        self.get_logger().info(f'Sending back response: {response.sum}')
        return response

def main(args=None):
    rclpy.init(args=args)
    node = AddTwoIntsServerNode()
    rclpy.spin(node)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```
Now for the client, `add_two_ints_client.py`:

```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class AddTwoIntsClientNode(Node):
    def __init__(self):
        super().__init__('add_two_ints_client')
        self.client = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.client.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('service not available, waiting again...')
        self.request = AddTwoInts.Request()

    def send_request(self, a, b):
        self.request.a = a
        self.request.b = b
        self.future = self.client.call_async(self.request)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()

def main(args=None):
    rclpy.init(args=args)
    client_node = AddTwoIntsClientNode()
    response = client_node.send_request(5, 10)
    client_node.get_logger().info(
        f'Result of add_two_ints: for 5 + 10 = {response.sum}')
    client_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Actions: For Long-Running Tasks

**Actions** are used for long-running tasks that provide feedback, like navigation or manipulation. They are similar to services, but they are asynchronous and provide continuous feedback on the task's progress.

Actions use a client-server model, but with a more complex communication protocol. An **action client** sends a **goal** to an **action server**. The server accepts the goal and starts executing the task. While the task is running, the server can send **feedback** to the client. When the task is finished, the server sends a **result** to the client.

For our humanoid robot, we could have several actions:
- `/navigate_to_pose`: An action to navigate the robot to a specific pose (position and orientation). The feedback could be the robot's current distance to the goal, and the result would be a success or failure message.
- `/pick_up_object`: An action to pick up an object. The feedback could be the current state of the robot's hand (e.g., "moving to object," "grasping object"), and the result would be a success or failure message.
- `/wave_hand`: An action to make the robot wave its hand.

Here's a diagram illustrating the action model:

```mermaid
graph TD;
    ActionClient -- "Sends goal" --> ActionServer;
    ActionServer -- "Accepts/rejects goal" --> ActionClient;
    ActionServer -- "Sends feedback" --> ActionClient;
    ActionServer -- "Sends result" --> ActionClient;
```

## Comparison: Topics vs. Services vs. Actions

| Feature | Topics | Services | Actions |
|---|---|---|---|
| **Communication** | Asynchronous, one-to-many | Synchronous, one-to-one | Asynchronous, one-to-one |
| **Purpose** | Continuous data streams | Request-response, short tasks | Long-running tasks with feedback |
| **Example** | Sensor data, camera images | Getting a joint angle, setting an LED | Navigation, manipulation |
| **Feedback** | No | No | Yes |
| **Preemption**| No | No | Yes |

## Real-World Use Cases in Humanoid Robots
- **Boston Dynamics' Atlas**: Uses a sophisticated control system that relies on ROS for communication between its various sensors, actuators, and control modules. Topics are used for streaming data from its LIDAR and cameras, while services and actions are used for high-level commands like "walk to this point" or "pick up this object."
- **NASA's Valkyrie**: This robot, designed for disaster relief, uses ROS to coordinate its complex movements and interactions with the environment. Actions are heavily used for tasks like climbing ladders or using tools, where continuous feedback and the ability to preempt the task are crucial.

## Multiple Choice Questions
1.  What is the primary purpose of a ROS 2 node?
    a)  To store data
    b)  To perform a specific, modular task
    c)  To visualize data
    d)  To manage the entire robot system

2. Which communication method is best suited for streaming camera images?
    a) Topics
    b) Services
    c) Actions
    d) None of the above

3.  What is a key difference between services and actions?
    a) Services are asynchronous, while actions are synchronous.
    b) Services provide feedback, while actions do not.
    c) Actions are for long-running tasks and provide feedback, while services are for short, synchronous requests.
    d) There is no difference.

4. In the publish-subscribe model, does the publisher know who is subscribing to its topic?
    a) Yes, always.
    b) No, the publisher and subscriber are decoupled.
    c) Only if the subscriber sends a confirmation.
    d) It depends on the QoS settings.

### Answers
1.  b) To perform a specific, modular task
2.  a) Topics
3.  c) Actions are for long-running tasks and provide feedback, while services are for short, synchronous requests.
4.  b) No, the publisher and subscriber are decoupled.

## Review Checklist
- [ ] I can explain what a ROS 2 node is and create a simple one in Python.
- [ ] I understand the publish-subscribe model and can create a publisher and subscriber for a topic.
- [ ] I know when to use a service and can create a service client and server.
- [ ] I understand the purpose of actions and how they differ from services.
- [ ] I can give examples of how topics, services, and actions are used in a humanoid robot.

Congratulations on completing this chapter! You now have a solid understanding of the fundamental communication concepts in ROS 2. In the next chapter, we'll build on this knowledge and explore how to use these concepts to build more complex robotic applications.

