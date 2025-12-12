import React, { useEffect, useState } from 'react';
import 'animate.css';
import { Badge, Card, Form, Input, Modal, Select, Tag, Button, DatePicker, Empty, Popconfirm  } from 'antd';
import { Plus , Trash2 } from 'lucide-react';
import { usePlanner } from './store/usePlanner.js';
import moment from 'moment';

const App = () => {
  const [open, setOpen] = useState(false);
  const [timer, setTimer] = useState(new Date().toLocaleTimeString());

  const { tasks, addTasks, deleteTasks, updateStatus, updatePriority,deleteAllTasks } = usePlanner();
  const [form] = Form.useForm();

  // Filter tasks by priority
  const highestTasks = tasks.filter((item) => item.priority === 'highest');
  const mediumTasks = tasks.filter((item) => item.priority === 'medium');
  const lowestTasks = tasks.filter((item) => item.priority === 'lowest');

  // Create new task
  const createTask = (value) => {
    value.status = 'pending';
    value.id = Date.now();
    value.createdAt = new Date();
    addTasks(value);
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  // Update timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white h-16 fixed top-0 left-0 w-full shadow-sm z-20 flex items-center px-6 justify-between">
  
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            PL
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">Planner</h1>
        </div>

        <div className="flex items-center gap-4">

          {/* Date Picker */}
          <DatePicker size="small" />

          {/* Live Timer */}
          <span className="text-gray-700 font-medium">{timer}</span>

          {/* Delete All Tasks */}

          <Popconfirm
            title="Are you sure you want to delete ALL tasks?"
            okText="Yes"
            cancelText="No"
            onConfirm={() => deleteAllTasks()}
          >
            <button
              className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-2 rounded-md flex items-center gap-2 font-semibold shadow w-[120px]"
            >
              <Trash2 className="w-4 h-4" /> Delete All
            </button>
          </Popconfirm>

          

          {/* Add Task Button */}
          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md flex items-center gap-2 font-semibold shadow w-[120px]"
          >
            <Plus className="w-4 h-4" /> Add Task
          </button>

        </div>
      </nav>


      {/* Main Section */}
      <section className="pt-20 px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <PriorityCard
            title="Highest"
            color="red"
            tasks={highestTasks}
            setOpen={setOpen}
            deleteTasks={deleteTasks}
            updateStatus={updateStatus}
            updatePriority={updatePriority}
          />

          <PriorityCard
            title="Medium"
            color="orange"
            tasks={mediumTasks}
            setOpen={setOpen}
            deleteTasks={deleteTasks}
            updateStatus={updateStatus}
            updatePriority={updatePriority}
          />

          <PriorityCard
            title="Lowest"
            color="green"
            tasks={lowestTasks}
            setOpen={setOpen}
            deleteTasks={deleteTasks}
            updateStatus={updateStatus}
            updatePriority={updatePriority}
          />

        </div>
      </section>

      {/* Modal */}
      <Modal open={open} title="Add New Task" onCancel={handleClose} maskClosable={false} footer={null}>
        <Form layout="vertical" onFinish={createTask} form={form}>

          <Form.Item
            label="Task Name"
            name="taskName"
            rules={[{ required: true, message: 'Please enter task name' }]}
          >
            <Input placeholder="Task name" />
          </Form.Item>

          <Form.Item
            label="Priority"
            name="priority"
            rules={[{ required: true, message: 'Please select task priority' }]}
          >
            <Select placeholder="Select priority">
              <Select.Option value="highest">Highest</Select.Option>
              <Select.Option value="medium">Medium</Select.Option>
              <Select.Option value="lowest">Lowest</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea placeholder="Task description" rows={4} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Add Task
            </Button>
          </Form.Item>

        </Form>
      </Modal>

    </div>
  );
};

// Priority Card Component
const PriorityCard = ({ title, color, tasks, setOpen, deleteTasks, updateStatus, updatePriority }) => (
  <Badge.Ribbon text={title} color={color}>
    <div className="bg-white rounded-xl shadow-lg flex flex-col h-[500px] border border-gray-100">
      <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-5">

        {/* EMPTY STATE */}
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center text-center pt-10">
            <Empty description={`No ${title.toLowerCase()} priority tasks`} />
            
            <button
              onClick={() => setOpen(true)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow"
            >
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </div>
        ) : (

          /* TASK LIST */
          tasks.map((item) => (
            <Card
              key={item.id}
              className="rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
              bodyStyle={{ padding: 18 }}
            >

              {/* HEADER: Title + Status chip */}
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-semibold text-gray-800 leading-tight">
                  {item.taskName}
                </h3>

                <Tag
                  className="text-[11px] font-medium px-2 py-1 rounded-md"
                  color={
                    item.status === "pending"
                      ? "orange"
                      : item.status === "in-progress"
                      ? "blue"
                      : "green"
                  }
                >
                  {item.status.toUpperCase()}
                </Tag>
              </div>

              {/* Priority */}
              <Tag
                color={color}
                className="px-2 py-[2px] text-[11px] font-semibold rounded-md"
              >
                {item.priority.toUpperCase()}
              </Tag>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                {item.description}
              </p>

              {/* CONTROLS */}
              <div className="mt-4 space-y-3">

                {/* Change Status */}
                <div>
                  <label className="text-xs text-gray-500">Change Status</label>
                  <Select
                    size="small"
                    value={item.status}
                    onChange={(value) => updateStatus(item.id, value)}
                    className="w-full mt-1"
                  >
                    <Select.Option value="pending">Pending</Select.Option>
                    <Select.Option value="in-progress">In Progress</Select.Option>
                    <Select.Option value="completed">Completed</Select.Option>
                  </Select>
                </div>

                {/* Change Priority */}
                <div>
                  <label className="text-xs text-gray-500">Change Priority</label>
                  <Select
                    size="small"
                    value={item.priority}
                    onChange={(value) => updatePriority(item.id, value)}
                    className="w-full mt-1"
                  >
                    <Select.Option value="highest">Highest</Select.Option>
                    <Select.Option value="medium">Medium</Select.Option>
                    <Select.Option value="lowest">Lowest</Select.Option>
                  </Select>
                </div>

                {/* FOOTER: Delete + Timestamp */}
                <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                  <Tag
                    color="red"
                    className="cursor-pointer px-2 py-1 rounded-md text-[11px] font-medium"
                    onClick={() => deleteTasks(item.id)}
                  >
                    Delete
                  </Tag>

                  <span className="text-gray-400 text-[11px]">
                    {moment(item.createdAt).format("DD MMM YYYY • hh:mm A")}
                  </span>
                </div>
              </div>

            </Card>
          ))
        )}
      </div>
    </div>
  </Badge.Ribbon>
);



export default App;
