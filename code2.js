gdjs.Death_32SceneCode = {};
gdjs.Death_32SceneCode.localVariables = [];
gdjs.Death_32SceneCode.idToCallbackMap = new Map();
gdjs.Death_32SceneCode.GDCongratsObjects1= [];
gdjs.Death_32SceneCode.GDCongratsObjects2= [];
gdjs.Death_32SceneCode.GDCongratsObjects3= [];
gdjs.Death_32SceneCode.GDCongratsObjects4= [];
gdjs.Death_32SceneCode.GDTragedyObjects1= [];
gdjs.Death_32SceneCode.GDTragedyObjects2= [];
gdjs.Death_32SceneCode.GDTragedyObjects3= [];
gdjs.Death_32SceneCode.GDTragedyObjects4= [];
gdjs.Death_32SceneCode.GDSaluteObjects1= [];
gdjs.Death_32SceneCode.GDSaluteObjects2= [];
gdjs.Death_32SceneCode.GDSaluteObjects3= [];
gdjs.Death_32SceneCode.GDSaluteObjects4= [];
gdjs.Death_32SceneCode.GDFinalScoreObjects1= [];
gdjs.Death_32SceneCode.GDFinalScoreObjects2= [];
gdjs.Death_32SceneCode.GDFinalScoreObjects3= [];
gdjs.Death_32SceneCode.GDFinalScoreObjects4= [];
gdjs.Death_32SceneCode.GDCoinObjects1= [];
gdjs.Death_32SceneCode.GDCoinObjects2= [];
gdjs.Death_32SceneCode.GDCoinObjects3= [];
gdjs.Death_32SceneCode.GDCoinObjects4= [];
gdjs.Death_32SceneCode.GDMoneyMadeObjects1= [];
gdjs.Death_32SceneCode.GDMoneyMadeObjects2= [];
gdjs.Death_32SceneCode.GDMoneyMadeObjects3= [];
gdjs.Death_32SceneCode.GDMoneyMadeObjects4= [];
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1= [];
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects2= [];
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects3= [];
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects4= [];
gdjs.Death_32SceneCode.GDReturnObjects1= [];
gdjs.Death_32SceneCode.GDReturnObjects2= [];
gdjs.Death_32SceneCode.GDReturnObjects3= [];
gdjs.Death_32SceneCode.GDReturnObjects4= [];


gdjs.Death_32SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() < 50);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MoneyMade"), gdjs.Death_32SceneCode.GDMoneyMadeObjects3);
{for(var i = 0, len = gdjs.Death_32SceneCode.GDMoneyMadeObjects3.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDMoneyMadeObjects3[i].getBehavior("Text").setText("+ " + gdjs.evtTools.common.toString(Math.ceil(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() / 100)));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(11).add(Math.ceil(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() / 100));
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() >= 50);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("MoneyMade"), gdjs.Death_32SceneCode.GDMoneyMadeObjects2);
{for(var i = 0, len = gdjs.Death_32SceneCode.GDMoneyMadeObjects2.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDMoneyMadeObjects2[i].getBehavior("Text").setText("+ " + gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() / 100)));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(11).add(Math.round(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() / 100));
}
}

}


};gdjs.Death_32SceneCode.asyncCallback19718924 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Death_32SceneCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Salute"), gdjs.Death_32SceneCode.GDSaluteObjects2);

{for(var i = 0, len = gdjs.Death_32SceneCode.GDSaluteObjects2.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDSaluteObjects2[i].hide(false);
}
}
gdjs.Death_32SceneCode.localVariables.length = 0;
}
gdjs.Death_32SceneCode.idToCallbackMap.set(19718924, gdjs.Death_32SceneCode.asyncCallback19718924);
gdjs.Death_32SceneCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Death_32SceneCode.localVariables);
for (const obj of gdjs.Death_32SceneCode.GDSaluteObjects1) asyncObjectsList.addObject("Salute", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.Death_32SceneCode.asyncCallback19718924(runtimeScene, asyncObjectsList)), 19718924, asyncObjectsList);
}
}

}


};gdjs.Death_32SceneCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(9).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19713492);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.Death_32SceneCode.GDCongratsObjects1, gdjs.Death_32SceneCode.GDCongratsObjects2);

gdjs.copyArray(runtimeScene.getObjects("FinalScore"), gdjs.Death_32SceneCode.GDFinalScoreObjects2);
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Rulers of Our Lands.aac", 3, true, 100, 10);
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDFinalScoreObjects2.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDFinalScoreObjects2[i].getBehavior("Text").setText("Final score: " + gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber())) + "m");
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDCongratsObjects2.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDCongratsObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.Death_32SceneCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getGame().getVariables().getFromIndex(9).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19717524);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("FinalScore"), gdjs.Death_32SceneCode.GDFinalScoreObjects1);
gdjs.copyArray(runtimeScene.getObjects("MoneyMade"), gdjs.Death_32SceneCode.GDMoneyMadeObjects1);
/* Reuse gdjs.Death_32SceneCode.GDTragedyObjects1 */
{gdjs.evtTools.sound.playSoundOnChannel(runtimeScene, "Lovely Piano Song.aac", 3, false, 100, 3);
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDFinalScoreObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDFinalScoreObjects1[i].getBehavior("Text").setText("Failed...");
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDMoneyMadeObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDMoneyMadeObjects1[i].getBehavior("Text").setText("+ 0");
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDTragedyObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDTragedyObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.Death_32SceneCode.eventsList1(runtimeScene);} //End of subevents
}

}


};gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDReturnObjects1Objects = Hashtable.newFrom({"Return": gdjs.Death_32SceneCode.GDReturnObjects1});
gdjs.Death_32SceneCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Congrats"), gdjs.Death_32SceneCode.GDCongratsObjects1);
gdjs.copyArray(runtimeScene.getObjects("NEWHIGHSCORE"), gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1);
gdjs.copyArray(runtimeScene.getObjects("Salute"), gdjs.Death_32SceneCode.GDSaluteObjects1);
gdjs.copyArray(runtimeScene.getObjects("Tragedy"), gdjs.Death_32SceneCode.GDTragedyObjects1);
{for(var i = 0, len = gdjs.Death_32SceneCode.GDCongratsObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDCongratsObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDSaluteObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDSaluteObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDTragedyObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDTragedyObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1[i].hide();
}
}

{ //Subevents
gdjs.Death_32SceneCode.eventsList2(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(9).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() > runtimeScene.getGame().getVariables().getFromIndex(12).getAsNumber());
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19720332);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NEWHIGHSCORE"), gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1);
{for(var i = 0, len = gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1.length ;i < len;++i) {
    gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1[i].hide(false);
}
}
{runtimeScene.getGame().getVariables().getFromIndex(12).setNumber(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Return"), gdjs.Death_32SceneCode.GDReturnObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Death_32SceneCode.mapOfGDgdjs_9546Death_959532SceneCode_9546GDReturnObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(19721716);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(9).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(10).setNumber(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(0);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene", false);
}
}

}


};

gdjs.Death_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Death_32SceneCode.GDCongratsObjects1.length = 0;
gdjs.Death_32SceneCode.GDCongratsObjects2.length = 0;
gdjs.Death_32SceneCode.GDCongratsObjects3.length = 0;
gdjs.Death_32SceneCode.GDCongratsObjects4.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects1.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects2.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects3.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects4.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects1.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects2.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects3.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects4.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects1.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects2.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects3.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects4.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects1.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects2.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects3.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects4.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects1.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects2.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects3.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects4.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects2.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects3.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects4.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects1.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects2.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects3.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects4.length = 0;

gdjs.Death_32SceneCode.eventsList3(runtimeScene);
gdjs.Death_32SceneCode.GDCongratsObjects1.length = 0;
gdjs.Death_32SceneCode.GDCongratsObjects2.length = 0;
gdjs.Death_32SceneCode.GDCongratsObjects3.length = 0;
gdjs.Death_32SceneCode.GDCongratsObjects4.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects1.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects2.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects3.length = 0;
gdjs.Death_32SceneCode.GDTragedyObjects4.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects1.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects2.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects3.length = 0;
gdjs.Death_32SceneCode.GDSaluteObjects4.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects1.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects2.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects3.length = 0;
gdjs.Death_32SceneCode.GDFinalScoreObjects4.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects1.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects2.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects3.length = 0;
gdjs.Death_32SceneCode.GDCoinObjects4.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects1.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects2.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects3.length = 0;
gdjs.Death_32SceneCode.GDMoneyMadeObjects4.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects1.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects2.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects3.length = 0;
gdjs.Death_32SceneCode.GDNEWHIGHSCOREObjects4.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects1.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects2.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects3.length = 0;
gdjs.Death_32SceneCode.GDReturnObjects4.length = 0;


return;

}

gdjs['Death_32SceneCode'] = gdjs.Death_32SceneCode;
