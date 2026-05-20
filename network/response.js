const success = function(req,res,status,message,data) {
    let status_api = status || 200;
    let message_api = message || 'Operacion realizada correctamente.';
    res.status(status_api).json({
        success:true,
        'sistema':'SISTEMA CORRELATIVO',
        'status':status_api,
        'message':message_api,
        data
    });
};

const error = function(req,res,status,message) {
    let status_api = status || 200;
    let message_api = message || 'Ha ocurrido un problema.';
    res.status(status_api).json({
        success:false,
        'sistema':'SISTEMA CORRELATIVO',
        'status':status_api,
        'message':message_api,
    });
};

export default {
    success,
    error
}