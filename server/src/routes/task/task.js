const app = require( "express" )();
const taskController = require( "../../controllers/task/task.controller" );


app.route( "/taskId" ).post( taskController.createTask );
app.route( "/getList" ).get( taskController.getTasks );
app.route( "/tasks/:id" ).get( taskController.getTaskById );
app.route( "/byId/:id" ).delete( taskController.deleteTask );
app.route( "/byId/:id" ).put( taskController.updateTask );
app.route( "/status/:id" ).patch( taskController.updateStatus );
app.route( "/priority/:id" ).patch( taskController.updatePriority );


module.exports = app;
