//=========================================
// File name: page_NNNNN.js
//-----------------------------------------
// Project : QuizFaber 4.1.9
// Licence : GNU General Public License v3.0
// Author  : Luca Galli
// Email   : info@quizfaber.com
//-----------------------------------------
// Script for NNNNN-th question
//=========================================

var allInitQuestionFunctions = new Array (
    InitQuestion1,
    InitQuestion2,
    InitQuestion3,
    InitQuestion4,
    InitQuestion5,
    InitQuestion6,
    InitQuestion7,
    InitQuestion8,
    InitQuestion9,
    InitQuestion10,
    InitQuestion11,
    InitQuestion12,
    InitQuestion13,
    InitQuestion14,
    InitQuestion15,
    InitQuestion16,
    InitQuestion17,
    InitQuestion18,
    InitQuestion19,
    InitQuestion20,
    InitQuestion21,
    InitQuestion22,
    InitQuestion23,
    InitQuestion24,
    InitQuestion25,
    InitQuestion26,
    InitQuestion27,
    InitQuestion28,
    InitQuestion29,
    InitQuestion30,
    InitQuestion31,
    InitQuestion32,
    InitQuestion33,
    InitQuestion34,
    InitQuestion35,
    InitQuestion36,
    InitQuestion37,
    InitQuestion38,
    InitQuestion39,
    InitQuestion40,
    InitQuestion41,
    InitQuestion42,
    InitQuestion43,
    InitQuestion44,
    InitQuestion45,
    InitQuestion46,
    InitQuestion47,
    InitQuestion48,
    InitQuestion49,
    InitQuestion50,
    InitQuestion51,
    InitQuestion52,
    InitQuestion53,
    InitQuestion54,
    InitQuestion55,
    InitQuestion56,
    InitQuestion57,
    InitQuestion58,
    InitQuestion59,
    InitQuestion60,
);



$(document).ready(function ()
{
	const questionIndex = 0;
	const questionTime = 0;

	PageLoad(questionIndex, questionTime);

	
});

$(window).on("beforeunload", function ()
{
	PageUnload();
	window.scrollTo(0, 0);
});

$(window).on("scroll", function ()
{
	PageOnScroll();
});


/* Code generated function */
function InitQuestion1()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 0;
    var weight = DecodeNumber('vBnO7k03sAU=', 885, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('vBnO7k03sAU=', 885, -1000, 1000),DecodeDecimal('cZrA3AHg9Uo=', 885, -1000, 1000),DecodeDecimal('cZrA3AHg9Uo=', 885, -1000, 1000));
    question.answers.length = 0;
    question.num = 1;
    question.isSingleAns = true;
    question.shortTextQuestion = "I ______ bus on Mondays";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('vBnO7k03sAU=', 887, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "'m going to work by";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('w7rSBmGVDQg=', 889, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "go to work with";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('3GqoxD9pHnc=', 891, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "go to work by";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('3GqoxD9pHnc=', 893, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "'m going to work with";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion2()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 1;
    var weight = DecodeNumber('Idfjaau0ix8=', 895, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('Idfjaau0ix8=', 895, -1000, 1000),DecodeDecimal('v9w6nAWS5tw=', 895, -1000, 1000),DecodeDecimal('v9w6nAWS5tw=', 895, -1000, 1000));
    question.answers.length = 0;
    question.num = 2;
    question.isSingleAns = true;
    question.shortTextQuestion = "Sorry, but this chair is ______.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('uA6bxJnuFPw=', 897, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "mine";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('uA6bxJnuFPw=', 899, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "my";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('vr754MQAFsE=', 901, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "our";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('XKFwfsqRKSM=', 903, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "me";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion3()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 2;
    var weight = DecodeNumber('XS8akdHpzbg=', 905, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('XS8akdHpzbg=', 905, -1000, 1000),DecodeDecimal('BLq+6eZCooA=', 905, -1000, 1000),DecodeDecimal('BLq+6eZCooA=', 905, -1000, 1000));
    question.answers.length = 0;
    question.num = 3;
    question.isSingleAns = true;
    question.shortTextQuestion = "A: 'How old ______?' B: 'I ______ .'";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('XS8akdHpzbg=', 907, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "have you / have 20 years old";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('MkShuEm9Ypk=', 909, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "are you / am 20 years";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('hr9oPKGpcQs=', 911, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "do you have / have 20 years.";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('tZPESnK3p7c=', 913, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "are you / am 20 years old";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion4()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 3;
    var weight = DecodeNumber('mIoJkat1pXI=', 915, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('mIoJkat1pXI=', 915, -1000, 1000),DecodeDecimal('w3etlIZIdKw=', 915, -1000, 1000),DecodeDecimal('w3etlIZIdKw=', 915, -1000, 1000));
    question.answers.length = 0;
    question.num = 4;
    question.isSingleAns = true;
    question.shortTextQuestion = "I ______ to the cinema.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('gngAgWpBlbI=', 917, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "don't usually go";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('gngAgWpBlbI=', 919, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "don't go usually";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('4yCRYwquvWE=', 921, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "do not go usually";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('arHT23xZX0Q=', 923, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "not usually go";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion5()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 4;
    var weight = DecodeNumber('HC5QU1ZjxiY=', 925, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('HC5QU1ZjxiY=', 925, -1000, 1000),DecodeDecimal('NnnzI2o0/CU=', 925, -1000, 1000),DecodeDecimal('NnnzI2o0/CU=', 925, -1000, 1000));
    question.answers.length = 0;
    question.num = 5;
    question.isSingleAns = true;
    question.shortTextQuestion = "Where ______ ?";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('HC5QU1ZjxiY=', 927, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "your sister work";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('VsKxpymFrsc=', 929, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "does your sister work";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('VsKxpymFrsc=', 931, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "do your sister work";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('Ow082Qbcfnk=', 933, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "your sister works";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion6()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 5;
    var weight = DecodeNumber('aPys4fk4Law=', 935, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('aPys4fk4Law=', 935, -1000, 1000),DecodeDecimal('zwWQ45kk/FY=', 935, -1000, 1000),DecodeDecimal('zwWQ45kk/FY=', 935, -1000, 1000));
    question.answers.length = 0;
    question.num = 6;
    question.isSingleAns = true;
    question.shortTextQuestion = "The test is ______ February.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('aPys4fk4Law=', 937, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "at";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('fv1QHhuECrM=', 939, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "on";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('Lw6mHKVnLRM=', 941, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "over";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('xBC6DzgXcTM=', 943, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "in";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion7()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 6;
    var weight = DecodeNumber('zeXewMBBjmM=', 945, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('zeXewMBBjmM=', 945, -1000, 1000),DecodeDecimal('+2THob7SJjk=', 945, -1000, 1000),DecodeDecimal('+2THob7SJjk=', 945, -1000, 1000));
    question.answers.length = 0;
    question.num = 7;
    question.isSingleAns = true;
    question.shortTextQuestion = "I eat pasta ______ week.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('G1JasoIs37w=', 947, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "twice a";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('G1JasoIs37w=', 949, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "one time a";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('E9SXjV6AFZg=', 951, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "once in a";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('Wt4x1RK8fig=', 953, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "twice in a";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion8()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 7;
    var weight = DecodeNumber('0X7cKTBbVTQ=', 792, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('0X7cKTBbVTQ=', 792, -1000, 1000),DecodeDecimal('6Oo7G0bAUho=', 792, -1000, 1000),DecodeDecimal('6Oo7G0bAUho=', 792, -1000, 1000));
    question.answers.length = 0;
    question.num = 8;
    question.isSingleAns = true;
    question.shortTextQuestion = "I don't have ______ free time.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('0X7cKTBbVTQ=', 794, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "some";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('agMlCk/25uY=', 796, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "any";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('agMlCk/25uY=', 798, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "many";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('FHmlO+Gzuzk=', 800, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "a lot";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion9()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 8;
    var weight = DecodeNumber('ULFxMkRm4+8=', 802, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('ULFxMkRm4+8=', 802, -1000, 1000),DecodeDecimal('/vmf0j9L95w=', 802, -1000, 1000),DecodeDecimal('/vmf0j9L95w=', 802, -1000, 1000));
    question.answers.length = 0;
    question.num = 9;
    question.isSingleAns = true;
    question.shortTextQuestion = "A: '_____ to the cinema tomorrow?'";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('UZvxT0UUz8I=', 804, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "Shall we go";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('UZvxT0UUz8I=', 806, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "Do we go";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('IWSGa511vhs=', 808, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "We will go";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('wcX4rsyn3Uo=', 810, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "We go";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion10()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 9;
    var weight = DecodeNumber('EG7bBTM6bpU=', 812, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('EG7bBTM6bpU=', 812, -1000, 1000),DecodeDecimal('UQtHrMZQ9Y4=', 812, -1000, 1000),DecodeDecimal('UQtHrMZQ9Y4=', 812, -1000, 1000));
    question.answers.length = 0;
    question.num = 10;
    question.isSingleAns = true;
    question.shortTextQuestion = "We went to the market ______ some vegetables.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('EG7bBTM6bpU=', 814, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "for buying";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('LlMAa5qDWc0=', 816, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "for buy";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('UeiO/58sr+o=', 818, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "to buy";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('UeiO/58sr+o=', 820, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "for to buy";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion11()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 10;
    var weight = DecodeNumber('DZXuebxDmBs=', 822, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('DZXuebxDmBs=', 822, -1000, 1000),DecodeDecimal('2HTMfA4miCY=', 822, -1000, 1000),DecodeDecimal('2HTMfA4miCY=', 822, -1000, 1000));
    question.answers.length = 0;
    question.num = 11;
    question.isSingleAns = true;
    question.shortTextQuestion = "Sorry, but when you called I ______ a shower.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('DZXuebxDmBs=', 824, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "were having";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('SDVddaF3n7Q=', 826, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "did have";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('H71wlF1gllo=', 828, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "had";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('aZxBNIZi6u4=', 830, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "was having";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion12()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 11;
    var weight = DecodeNumber('FZck/A2cExM=', 832, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('FZck/A2cExM=', 832, -1000, 1000),DecodeDecimal('763g+d7Dq3c=', 832, -1000, 1000),DecodeDecimal('763g+d7Dq3c=', 832, -1000, 1000));
    question.answers.length = 0;
    question.num = 12;
    question.isSingleAns = true;
    question.shortTextQuestion = "______ are very friendly and very intelligent.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('FZck/A2cExM=', 834, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "The dolphin";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('Dt38u7ZNE4I=', 836, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "The dolphins";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('5cBgn5jRNY0=', 838, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Dolphins";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('5cBgn5jRNY0=', 840, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "A dolphin";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion13()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 12;
    var weight = DecodeNumber('LWqL61jC2ng=', 842, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('LWqL61jC2ng=', 842, -1000, 1000),DecodeDecimal('HGh7ee59UW4=', 842, -1000, 1000),DecodeDecimal('HGh7ee59UW4=', 842, -1000, 1000));
    question.answers.length = 0;
    question.num = 13;
    question.isSingleAns = true;
    question.shortTextQuestion = "Somebody stole ______ yesterday.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('LWqL61jC2ng=', 844, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "my mother car";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('Kl2lctefBWg=', 846, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "my car mother";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('Lkfa1mjj6to=', 848, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "the car of my mother";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('TuVkDnQQdz4=', 850, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "my mother's car";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion14()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 13;
    var weight = DecodeNumber('81MNQFd5fXE=', 852, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('81MNQFd5fXE=', 852, -1000, 1000),DecodeDecimal('OoE/fmURUs0=', 852, -1000, 1000),DecodeDecimal('OoE/fmURUs0=', 852, -1000, 1000));
    question.answers.length = 0;
    question.num = 14;
    question.isSingleAns = true;
    question.shortTextQuestion = " ______ with me?";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('81MNQFd5fXE=', 854, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "Would you like dancing";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('+w8QvF6RLbQ=', 856, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "Would you like to dance";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('+w8QvF6RLbQ=', 858, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Do you like to dance";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('Sf/X2zx1qBo=', 860, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "Do you like dance";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion15()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 14;
    var weight = DecodeNumber('b5KUCh3gHXQ=', 862, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('b5KUCh3gHXQ=', 862, -1000, 1000),DecodeDecimal('nFrJcI4RJ58=', 862, -1000, 1000),DecodeDecimal('nFrJcI4RJ58=', 862, -1000, 1000));
    question.answers.length = 0;
    question.num = 15;
    question.isSingleAns = true;
    question.shortTextQuestion = "She is ______ her sister, I think.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('2mf1655VseM=', 864, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "happier than";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('2mf1655VseM=', 866, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "more happy that";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('5veWmi1S58Q=', 868, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "more happier than";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('4mbwArIkdjA=', 870, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "happier that";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion16()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 15;
    var weight = DecodeNumber('mgBzIl3PMcE=', 872, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('mgBzIl3PMcE=', 872, -1000, 1000),DecodeDecimal('rHvvkJCUSgs=', 872, -1000, 1000),DecodeDecimal('rHvvkJCUSgs=', 872, -1000, 1000));
    question.answers.length = 0;
    question.num = 16;
    question.isSingleAns = true;
    question.shortTextQuestion = "I couldn't eat ______ before the exam";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('mgBzIl3PMcE=', 874, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "something";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('EJ2ZWV0XNSk=', 876, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "anything";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('EJ2ZWV0XNSk=', 878, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "nothing";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('6KOKoRLp87Y=', 880, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "everything";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion17()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 16;
    var weight = DecodeNumber('4/ySLLBXiJI=', 882, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('4/ySLLBXiJI=', 882, -1000, 1000),DecodeDecimal('3LF31kUlcdg=', 882, -1000, 1000),DecodeDecimal('3LF31kUlcdg=', 882, -1000, 1000));
    question.answers.length = 0;
    question.num = 17;
    question.isSingleAns = true;
    question.shortTextQuestion = "Please, pass me the remote. ______ TV.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('4/ySLLBXiJI=', 884, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "I might watch";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('cZrA3AHg9Uo=', 886, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "I will watch";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('uYBN4fSa1Qk=', 888, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "I'm watching ";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('uYBN4fSa1Qk=', 890, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "I'm going to watch";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion18()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 17;
    var weight = DecodeNumber('VXQxxuLkkfA=', 892, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('VXQxxuLkkfA=', 892, -1000, 1000),DecodeDecimal('3GqoxD9pHnc=', 892, -1000, 1000),DecodeDecimal('3GqoxD9pHnc=', 892, -1000, 1000));
    question.answers.length = 0;
    question.num = 18;
    question.isSingleAns = true;
    question.shortTextQuestion = "I'll call you when I ______ home.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('VXQxxuLkkfA=', 894, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "arrived";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('v9w6nAWS5tw=', 896, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "’m going to arrive";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('D/pMmsGWwKI=', 898, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "arrive";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('D/pMmsGWwKI=', 900, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "will arrive";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion19()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 18;
    var weight = DecodeNumber('qK602cWwpMs=', 902, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('qK602cWwpMs=', 902, -1000, 1000),DecodeDecimal('XKFwfsqRKSM=', 902, -1000, 1000),DecodeDecimal('XKFwfsqRKSM=', 902, -1000, 1000));
    question.answers.length = 0;
    question.num = 19;
    question.isSingleAns = true;
    question.shortTextQuestion = " ______ Japan?";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('qK602cWwpMs=', 904, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "Have you ever been into";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('BLq+6eZCooA=', 906, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "Do you have been in";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('2xN+kifXplM=', 908, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Have you ever gone in";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('/0w9rK6Q5qo=', 910, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "Have you ever been to";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion20()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 19;
    var weight = DecodeNumber('C0obz9tPVv4=', 912, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('C0obz9tPVv4=', 912, -1000, 1000),DecodeDecimal('V+4SCSgmYGQ=', 912, -1000, 1000),DecodeDecimal('V+4SCSgmYGQ=', 912, -1000, 1000));
    question.answers.length = 0;
    question.num = 20;
    question.isSingleAns = true;
    question.shortTextQuestion = "He drives very ______.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('w3etlIZIdKw=', 914, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "slowly";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('w3etlIZIdKw=', 916, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "slower";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('vIl2EO1Cdgs=', 918, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "slow";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('Sfav9bv4NsA=', 920, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "more slowly";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion21()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 20;
    var weight = DecodeNumber('7DO5ueFrrxk=', 922, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('7DO5ueFrrxk=', 922, -1000, 1000),DecodeDecimal('arHT23xZX0Q=', 922, -1000, 1000),DecodeDecimal('arHT23xZX0Q=', 922, -1000, 1000));
    question.answers.length = 0;
    question.num = 21;
    question.isSingleAns = true;
    question.shortTextQuestion = "Can you ______ the lights? I can't see.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('7DO5ueFrrxk=', 924, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "put on";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('OLQFX7NqI/k=', 926, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "turn on";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('OLQFX7NqI/k=', 928, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "open";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('x7fC0EjKxOI=', 930, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "start";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion22()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 21;
    var weight = DecodeNumber('ryXxbOuutM0=', 932, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('ryXxbOuutM0=', 932, -1000, 1000),DecodeDecimal('Ow082Qbcfnk=', 932, -1000, 1000),DecodeDecimal('Ow082Qbcfnk=', 932, -1000, 1000));
    question.answers.length = 0;
    question.num = 22;
    question.isSingleAns = true;
    question.shortTextQuestion = "We couldn't find a taxi, ______ we walked home.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('ryXxbOuutM0=', 934, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "although";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('zwWQ45kk/FY=', 936, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "because";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('GQcpDRSIVfc=', 938, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "so";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('GQcpDRSIVfc=', 940, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "but";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion23()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 22;
    var weight = DecodeNumber('p7uriXNd02g=', 942, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('p7uriXNd02g=', 942, -1000, 1000),DecodeDecimal('ohOERfV3QRE=', 942, -1000, 1000),DecodeDecimal('ohOERfV3QRE=', 942, -1000, 1000));
    question.answers.length = 0;
    question.num = 23;
    question.isSingleAns = true;
    question.shortTextQuestion = "Tomorrow I ______ get up early; it's my day off";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('+2THob7SJjk=', 944, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "don't have to";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('+2THob7SJjk=', 946, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "must";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('aPg9om/G3c8=', 948, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "mustn't";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('mVy8LOocFeo=', 950, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "haven't to";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion24()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 23;
    var weight = DecodeNumber('F5YX7Diyb5I=', 952, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('F5YX7Diyb5I=', 952, -1000, 1000),DecodeDecimal('Wt4x1RK8fig=', 952, -1000, 1000),DecodeDecimal('Wt4x1RK8fig=', 952, -1000, 1000));
    question.answers.length = 0;
    question.num = 24;
    question.isSingleAns = true;
    question.shortTextQuestion = "I ______ this coffee. It tastes horrible.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('F5YX7Diyb5I=', 954, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "not like";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('7QN40wUydS4=', 956, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "don't like";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('7QN40wUydS4=', 958, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "am not like";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('qLXPm50xKnE=', 960, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "'m not liking";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion25()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 24;
    var weight = DecodeNumber('LvUbpDo+nkM=', 962, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('LvUbpDo+nkM=', 962, -1000, 1000),DecodeDecimal('aImW6CgCgrc=', 962, -1000, 1000),DecodeDecimal('aImW6CgCgrc=', 962, -1000, 1000));
    question.answers.length = 0;
    question.num = 25;
    question.isSingleAns = true;
    question.shortTextQuestion = "We ______ yesterday.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('LvUbpDo+nkM=', 964, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "have arrived";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('RT2PlI6tV0g=', 966, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "did arrive";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('ETYf1iiPXvI=', 968, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "arrived";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('ETYf1iiPXvI=', 970, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "have arrive";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion26()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 25;
    var weight = DecodeNumber('baQziY3oeOM=', 972, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('baQziY3oeOM=', 972, -1000, 1000),DecodeDecimal('EXv508ui71Y=', 972, -1000, 1000),DecodeDecimal('EXv508ui71Y=', 972, -1000, 1000));
    question.answers.length = 0;
    question.num = 26;
    question.isSingleAns = true;
    question.shortTextQuestion = "When I arrive home, I'm going to have a ______ bath.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('baQziY3oeOM=', 974, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "relaxation";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('xT07UAYJctk=', 976, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "relaxed";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('5LzLuNv4hDk=', 978, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "relaxing";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('5LzLuNv4hDk=', 980, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "relax";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion27()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 26;
    var weight = DecodeNumber('r/0TC2G3oGc=', 982, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('r/0TC2G3oGc=', 982, -1000, 1000),DecodeDecimal('uTJBR6NcGp4=', 982, -1000, 1000),DecodeDecimal('uTJBR6NcGp4=', 982, -1000, 1000));
    question.answers.length = 0;
    question.num = 27;
    question.isSingleAns = true;
    question.shortTextQuestion = "A: 'We don't have any milk.'  B: 'Really? I ______ more.'";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('r/0TC2G3oGc=', 984, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "buy";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('xFS6hqlMJRM=', 986, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "'ll buy";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('xFS6hqlMJRM=', 988, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "'m going to buy";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('1EHaeycRcrs=', 990, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "'m buying";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion28()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 27;
    var weight = DecodeNumber('f7by5VX5paU=', 992, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('f7by5VX5paU=', 992, -1000, 1000),DecodeDecimal('yUL5ngVPqAk=', 992, -1000, 1000),DecodeDecimal('yUL5ngVPqAk=', 992, -1000, 1000));
    question.answers.length = 0;
    question.num = 28;
    question.isSingleAns = true;
    question.shortTextQuestion = "We ______ to seeing you next Thursday.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('f7by5VX5paU=', 994, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "really wish";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('ig6MpHAFDoE=', 996, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "hope";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('LTlVDzLToCY=', 998, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "really want";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('BaFQv5HFBkQ=', 1000, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "are looking forward";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion29()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 28;
    var weight = DecodeNumber('1JRT4Yg/2hI=', 1002, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('1JRT4Yg/2hI=', 1002, -1000, 1000),DecodeDecimal('laUaIEVLXjM=', 1002, -1000, 1000),DecodeDecimal('laUaIEVLXjM=', 1002, -1000, 1000));
    question.answers.length = 0;
    question.num = 29;
    question.isSingleAns = true;
    question.shortTextQuestion = "I'd like to go ______ in the park.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('1JRT4Yg/2hI=', 1004, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "to walk";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('byylisavBvA=', 1006, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "for walk";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('4CF+/w+L91E=', 1008, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "to walking";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('Z3qkQfNaGjE=', 1010, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "for a walk";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion30()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 29;
    var weight = DecodeNumber('Fe8pRXwHMyk=', 1012, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('Fe8pRXwHMyk=', 1012, -1000, 1000),DecodeDecimal('oWQnUXCp7mY=', 1012, -1000, 1000),DecodeDecimal('oWQnUXCp7mY=', 1012, -1000, 1000));
    question.answers.length = 0;
    question.num = 30;
    question.isSingleAns = true;
    question.shortTextQuestion = "German ______ in Germany, Austria and Switzerland.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('Fe8pRXwHMyk=', 1014, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "is speak";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('4TuyPtbvsc8=', 1016, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "spoken";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('BX5j3uvXK2E=', 1018, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "is spoken";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('BX5j3uvXK2E=', 1020, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "speaks";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion31()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 30;
    var weight = DecodeNumber('TEjRWZWjsL0=', 1022, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('TEjRWZWjsL0=', 1022, -1000, 1000),DecodeDecimal('WevRWPL11Gs=', 1022, -1000, 1000),DecodeDecimal('WevRWPL11Gs=', 1022, -1000, 1000));
    question.answers.length = 0;
    question.num = 31;
    question.isSingleAns = true;
    question.shortTextQuestion = "I ______ your book. It's fantastic. I'll finish it tonight.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('TEjRWZWjsL0=', 1024, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "'m read";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('JsvZnqo6Hks=', 1026, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "read";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('OOKpcv5d4xU=', 1028, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "'ve been reading";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('OOKpcv5d4xU=', 1030, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "'ve read";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion32()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 31;
    var weight = DecodeNumber('zRlX7m57kII=', 1032, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('zRlX7m57kII=', 1032, -1000, 1000),DecodeDecimal('qJogmUZ5qAk=', 1032, -1000, 1000),DecodeDecimal('qJogmUZ5qAk=', 1032, -1000, 1000));
    question.answers.length = 0;
    question.num = 32;
    question.isSingleAns = true;
    question.shortTextQuestion = "He went on a business _____ to New York.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('ZBn+uYWfV2c=', 1034, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "trip";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('ZBn+uYWfV2c=', 1036, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "journey";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('wrSg8/85qpY=', 1038, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "travel";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('k0KSZHB+tog=', 1040, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "commute";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion33()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 32;
    var weight = DecodeNumber('3E5Z9UNusDc=', 1042, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('3E5Z9UNusDc=', 1042, -1000, 1000),DecodeDecimal('j6gaJh4wHWA=', 1042, -1000, 1000),DecodeDecimal('j6gaJh4wHWA=', 1042, -1000, 1000));
    question.answers.length = 0;
    question.num = 33;
    question.isSingleAns = true;
    question.shortTextQuestion = "If I tell you a secret, ______ anyone?";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('3E5Z9UNusDc=', 1044, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "are you telling";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('24aLa+jwnpY=', 1046, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "do you tell";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('HzrMtw/Qz7E=', 1048, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "are you tell";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('z4lZOn/1VHY=', 1050, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "will you tell";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion34()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 33;
    var weight = DecodeNumber('koh0BXn1Rg0=', 1052, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('koh0BXn1Rg0=', 1052, -1000, 1000),DecodeDecimal('XU2eJ/1WcNM=', 1052, -1000, 1000),DecodeDecimal('XU2eJ/1WcNM=', 1052, -1000, 1000));
    question.answers.length = 0;
    question.num = 34;
    question.isSingleAns = true;
    question.shortTextQuestion = "My brother and I don't ______ very well.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('koh0BXn1Rg0=', 1054, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "break off";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('onDy/FecHMw=', 1056, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "get on";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('onDy/FecHMw=', 1058, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "get off";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('SpIUlylVAHE=', 1060, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "go on";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion35()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 34;
    var weight = DecodeNumber('GKBlqdaFkMc=', 1062, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('GKBlqdaFkMc=', 1062, -1000, 1000),DecodeDecimal('ZlGMPvEdMbY=', 1062, -1000, 1000),DecodeDecimal('ZlGMPvEdMbY=', 1062, -1000, 1000));
    question.answers.length = 0;
    question.num = 35;
    question.isSingleAns = true;
    question.shortTextQuestion = "I ______ fifty pages, but I have to read fifty more.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('upsp7wAHOLY=', 1064, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "'ve read";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('upsp7wAHOLY=', 1066, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "was reading";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('X3Pbkxe5Sc0=', 1068, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "'ve been reading";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('D5A3Qu67i3k=', 1070, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "'ve reading";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion36()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 35;
    var weight = DecodeNumber('Jdp2HFXqG+U=', 1072, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('Jdp2HFXqG+U=', 1072, -1000, 1000),DecodeDecimal('KvyrbQxFxQc=', 1072, -1000, 1000),DecodeDecimal('KvyrbQxFxQc=', 1072, -1000, 1000));
    question.answers.length = 0;
    question.num = 36;
    question.isSingleAns = true;
    question.shortTextQuestion = "If I ______ you, I wouldn't do it.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('Jdp2HFXqG+U=', 1074, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "am";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('VdL6ZuXDmG4=', 1076, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "were";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('VdL6ZuXDmG4=', 1078, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "was";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('LwVWgo+WD6Q=', 1080, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "would be";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion37()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 36;
    var weight = DecodeNumber('YUJMdP3cPaE=', 1082, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('YUJMdP3cPaE=', 1082, -1000, 1000),DecodeDecimal('M2gnYH+VHNc=', 1082, -1000, 1000),DecodeDecimal('M2gnYH+VHNc=', 1082, -1000, 1000));
    question.answers.length = 0;
    question.num = 37;
    question.isSingleAns = true;
    question.shortTextQuestion = "This painting ______ a fortune.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('YUJMdP3cPaE=', 1084, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "worths";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('XUoktHfhclE=', 1086, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "is value";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('ZiBU8j+aUp0=', 1088, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "is worth";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('ZiBU8j+aUp0=', 1090, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "values";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion38()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 37;
    var weight = DecodeNumber('x7dFPaXrKLg=', 1092, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('x7dFPaXrKLg=', 1092, -1000, 1000),DecodeDecimal('bK0SMQlUauk=', 1092, -1000, 1000),DecodeDecimal('bK0SMQlUauk=', 1092, -1000, 1000));
    question.answers.length = 0;
    question.num = 38;
    question.isSingleAns = true;
    question.shortTextQuestion = "She is the same age ______ me.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('7GfiCsHbc/I=', 1094, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "as";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('7GfiCsHbc/I=', 1096, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "that";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('bXjyV7BTUg0=', 1098, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "than";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('lQ4KixcD6dA=', 1100, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "what";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion39()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 38;
    var weight = DecodeNumber('N0xj9ZND9EI=', 1102, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('N0xj9ZND9EI=', 1102, -1000, 1000),DecodeDecimal('T3h0bBmkXu8=', 1102, -1000, 1000),DecodeDecimal('T3h0bBmkXu8=', 1102, -1000, 1000));
    question.answers.length = 0;
    question.num = 39;
    question.isSingleAns = true;
    question.shortTextQuestion = "It's obvious that you...";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('N0xj9ZND9EI=', 1104, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "drive no faster than I.";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('HJ4A4qADPFg=', 1106, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "drive faster than me.";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('HJ4A4qADPFg=', 1108, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "don't drive as faster as me.";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('GMj9CQ1IPFQ=', 1110, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "drive more fast than I.";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion40()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 39;
    var weight = DecodeNumber('dCZOePKkaMU=', 1112, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('dCZOePKkaMU=', 1112, -1000, 1000),DecodeDecimal('uWwGw2yWHQk=', 1112, -1000, 1000),DecodeDecimal('uWwGw2yWHQk=', 1112, -1000, 1000));
    question.answers.length = 0;
    question.num = 40;
    question.isSingleAns = true;
    question.shortTextQuestion = "The boat sank, but they ______ swim to the shore.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('dCZOePKkaMU=', 1114, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "abled to";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('+yjEqF/lE6E=', 1116, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "were able to";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('+yjEqF/lE6E=', 1118, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "could";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('YQX53Gtu8uo=', 1120, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "can";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion41()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 40;
    var weight = DecodeNumber('nFGep4oqoYs=', 1122, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('nFGep4oqoYs=', 1122, -1000, 1000),DecodeDecimal('Zq3EpN/NAMc=', 1122, -1000, 1000),DecodeDecimal('Zq3EpN/NAMc=', 1122, -1000, 1000));
    question.answers.length = 0;
    question.num = 41;
    question.isSingleAns = true;
    question.shortTextQuestion = "If I had known that she was there, I ______ hello.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('Z3dTJdj/WFo=', 1124, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "would have said";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('Z3dTJdj/WFo=', 1126, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "said";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('F8T6IRZ/H+w=', 1128, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "would say";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('pH4EnSNy7/I=', 1130, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "had said";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion42()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 41;
    var weight = DecodeNumber('IG2f+U3xarg=', 1132, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('IG2f+U3xarg=', 1132, -1000, 1000),DecodeDecimal('JII9hhAd52c=', 1132, -1000, 1000),DecodeDecimal('JII9hhAd52c=', 1132, -1000, 1000));
    question.answers.length = 0;
    question.num = 42;
    question.isSingleAns = true;
    question.shortTextQuestion = "I think he ______ in prison for what he did.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('IG2f+U3xarg=', 1134, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "could put";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('J91TOfj4AyU=', 1136, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "could been put";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('IDhTA2KQ11k=', 1138, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "should put";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('QHIwnMxpHqI=', 1140, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "should be put";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion43()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 42;
    var weight = DecodeNumber('ysaZUOctCyU=', 1142, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('ysaZUOctCyU=', 1142, -1000, 1000),DecodeDecimal('UoCC4Iwhcyw=', 1142, -1000, 1000),DecodeDecimal('UoCC4Iwhcyw=', 1142, -1000, 1000));
    question.answers.length = 0;
    question.num = 43;
    question.isSingleAns = true;
    question.shortTextQuestion = "He ______ him with his homework.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('ysaZUOctCyU=', 1144, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "told me that I help";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('MgqjjUb1lFM=', 1146, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "said me that I help";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('FYNLvxiKQzE=', 1148, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "told me to help";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('FYNLvxiKQzE=', 1150, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "said me I help";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion44()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 43;
    var weight = DecodeNumber('OaK2mscnoXA=', 1152, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('OaK2mscnoXA=', 1152, -1000, 1000),DecodeDecimal('7FaMEMPwmjA=', 1152, -1000, 1000),DecodeDecimal('7FaMEMPwmjA=', 1152, -1000, 1000));
    question.answers.length = 0;
    question.num = 44;
    question.isSingleAns = true;
    question.shortTextQuestion = "We ______. We hired a very good interior designer.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('m+GMCPK3nEA=', 1154, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "had the kitchen redecorated";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('m+GMCPK3nEA=', 1156, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "had redecorated the kitchen";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('2OnW/O5wrxk=', 1158, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "redecorated the kitchen";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('24dSGbEtHRI=', 1160, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "got redecorated the kitchen";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion45()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 44;
    var weight = DecodeNumber('thFgSoKxFwY=', 1162, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('thFgSoKxFwY=', 1162, -1000, 1000),DecodeDecimal('WDF6hx8q2Fc=', 1162, -1000, 1000),DecodeDecimal('WDF6hx8q2Fc=', 1162, -1000, 1000));
    question.answers.length = 0;
    question.num = 45;
    question.isSingleAns = true;
    question.shortTextQuestion = "A: 'I had a sauna yesterday' B: '___ ? That's great.'";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('thFgSoKxFwY=', 1164, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "Didn't you";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('WORT9Ai2yo8=', 1166, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "You did";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('h8QtywVQZMo=', 1168, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "Did you";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('h8QtywVQZMo=', 1170, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "Had you";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion46()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 45;
    var weight = DecodeNumber('zXXNfD1QWMo=', 1172, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('zXXNfD1QWMo=', 1172, -1000, 1000),DecodeDecimal('w1GlMf1at4o=', 1172, -1000, 1000),DecodeDecimal('w1GlMf1at4o=', 1172, -1000, 1000));
    question.answers.length = 0;
    question.num = 46;
    question.isSingleAns = true;
    question.shortTextQuestion = "I wonder ______ at the party.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('zXXNfD1QWMo=', 1174, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "who she was talking";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('iWRQEOEsXyI=', 1176, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "who she was talking to";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('iWRQEOEsXyI=', 1178, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "who was she talking";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('NiXRwSrfFfc=', 1180, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "who was she talking to";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion47()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 46;
    var weight = DecodeNumber('tDuyp7f6XFs=', 1182, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('tDuyp7f6XFs=', 1182, -1000, 1000),DecodeDecimal('JhtUJi2s+wM=', 1182, -1000, 1000),DecodeDecimal('JhtUJi2s+wM=', 1182, -1000, 1000));
    question.answers.length = 0;
    question.num = 47;
    question.isSingleAns = true;
    question.shortTextQuestion = "Which is correct?";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('CCjyP7Tzl3g=', 1184, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "The older people are, the wiser they become";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('CCjyP7Tzl3g=', 1186, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "If older people are, wiser they become";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('acWVsSU85A4=', 1188, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "How older people are, wiser they become";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('kfO44rLPsD0=', 1190, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "The more old the people, the more wise";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion48()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 47;
    var weight = DecodeNumber('2Ydb7Juyh6k=', 1192, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('2Ydb7Juyh6k=', 1192, -1000, 1000),DecodeDecimal('xpcG3/8RqYw=', 1192, -1000, 1000),DecodeDecimal('xpcG3/8RqYw=', 1192, -1000, 1000));
    question.answers.length = 0;
    question.num = 48;
    question.isSingleAns = true;
    question.shortTextQuestion = "I bought a ______ jacket.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('2Ydb7Juyh6k=', 1194, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "red leather nice";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('MkH8M7678y8=', 1196, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "leather nice red";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('5Bjx3sPgs9Y=', 1198, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "nice red leather";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('5Bjx3sPgs9Y=', 1200, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "red nice leather";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion49()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 48;
    var weight = DecodeNumber('OTANX4G7MXc=', 1202, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('OTANX4G7MXc=', 1202, -1000, 1000),DecodeDecimal('FP0bryVOV1w=', 1202, -1000, 1000),DecodeDecimal('FP0bryVOV1w=', 1202, -1000, 1000));
    question.answers.length = 0;
    question.num = 49;
    question.isSingleAns = true;
    question.shortTextQuestion = "By 2050 we ______ the cure for type 1 diabetes.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('lUoxA2q7b88=', 1204, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "will have discovered";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('lUoxA2q7b88=', 1206, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "are discovering";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('+uqlFkt7+6o=', 1208, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "will be discovering";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('0X36tdkTdxk=', 1210, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "are going to be discovering";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion50()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 49;
    var weight = DecodeNumber('JO0hbYLNcPw=', 1212, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('JO0hbYLNcPw=', 1212, -1000, 1000),DecodeDecimal('krjynAQmoBg=', 1212, -1000, 1000),DecodeDecimal('krjynAQmoBg=', 1212, -1000, 1000));
    question.answers.length = 0;
    question.num = 50;
    question.isSingleAns = true;
    question.shortTextQuestion = "The building ______.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('JO0hbYLNcPw=', 1214, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "last year was damaged badly in the hurricane";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('d5Wy1V6Pq6U=', 1216, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "was badly damaged last year in the hurricane";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('6B9pGJgjPqo=', 1218, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "was damaged in the hurricane badly last year";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('xCiX4B13LnM=', 1220, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "was badly damaged in the hurricane last year";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion51()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 50;
    var weight = DecodeNumber('L8s0Tu3pUHI=', 1222, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('L8s0Tu3pUHI=', 1222, -1000, 1000),DecodeDecimal('IXWJBX/8y88=', 1222, -1000, 1000),DecodeDecimal('IXWJBX/8y88=', 1222, -1000, 1000));
    question.answers.length = 0;
    question.num = 51;
    question.isSingleAns = true;
    question.shortTextQuestion = "If only he ______ doing that. It's so annoying!";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('L8s0Tu3pUHI=', 1224, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "stopped";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('GuqREpuuueg=', 1226, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "would stop";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('GuqREpuuueg=', 1228, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "had stopped";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('cJHR+jnoUIc=', 1230, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "would have stopped";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion52()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 51;
    var weight = DecodeNumber('HjnaOmWfvwY=', 1232, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('HjnaOmWfvwY=', 1232, -1000, 1000),DecodeDecimal('ls3GPWrTQeA=', 1232, -1000, 1000),DecodeDecimal('ls3GPWrTQeA=', 1232, -1000, 1000));
    question.answers.length = 0;
    question.num = 52;
    question.isSingleAns = true;
    question.shortTextQuestion = "If my parents hadn't met, I ______ here now.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('HjnaOmWfvwY=', 1234, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "weren't";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('zToSjf0ltVo=', 1236, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "wouldn't have been";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('x4tXMGDTM6s=', 1238, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "wouldn't be";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('x4tXMGDTM6s=', 1240, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "hadn't been";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion53()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 52;
    var weight = DecodeNumber('2r7VBQjHLzY=', 1242, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('2r7VBQjHLzY=', 1242, -1000, 1000),DecodeDecimal('PlX1VESRFd0=', 1242, -1000, 1000),DecodeDecimal('PlX1VESRFd0=', 1242, -1000, 1000));
    question.answers.length = 0;
    question.num = 53;
    question.isSingleAns = true;
    question.shortTextQuestion = "I like the job, but I think it'll be difficult to ______ nights.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('2r7VBQjHLzY=', 1244, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "get used to work";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('5JTdDxwnQpQ=', 1246, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "uses to work";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('Lk3jMjwHCQI=', 1248, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "be used to working";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('Pqte5hi5DGw=', 1250, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "get used to working";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion54()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 53;
    var weight = DecodeNumber('lxYlJkwMi6I=', 1252, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('lxYlJkwMi6I=', 1252, -1000, 1000),DecodeDecimal('0wZysj9Y2y4=', 1252, -1000, 1000),DecodeDecimal('0wZysj9Y2y4=', 1252, -1000, 1000));
    question.answers.length = 0;
    question.num = 54;
    question.isSingleAns = true;
    question.shortTextQuestion = "You ______ me immediately. Now it's too late.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('RVKNYX+btYU=', 1254, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "should have told";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('RVKNYX+btYU=', 1256, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "would have told";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('C4DmTwyUMyQ=', 1258, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "had told";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('sj92EjMglGc=', 1260, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "should tell";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion55()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 54;
    var weight = DecodeNumber('E6rRmVomQDk=', 1262, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('E6rRmVomQDk=', 1262, -1000, 1000),DecodeDecimal('4309YFejYso=', 1262, -1000, 1000),DecodeDecimal('4309YFejYso=', 1262, -1000, 1000));
    question.answers.length = 0;
    question.num = 55;
    question.isSingleAns = true;
    question.shortTextQuestion = "Not only ______ you, but he also lied to you.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('E6rRmVomQDk=', 1264, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "he has disrespected";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('qUZPXSC0a1U=', 1266, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "he disrespected";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('3N0XaYH4x14=', 1268, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "did he disrespect";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('3N0XaYH4x14=', 1270, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "he did disrespect";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion56()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 55;
    var weight = DecodeNumber('1GZ9vEW4ces=', 1272, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('1GZ9vEW4ces=', 1272, -1000, 1000),DecodeDecimal('rjmm+JAci8U=', 1272, -1000, 1000),DecodeDecimal('rjmm+JAci8U=', 1272, -1000, 1000));
    question.answers.length = 0;
    question.num = 56;
    question.isSingleAns = true;
    question.shortTextQuestion = " ______ should be angry, not you.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('1GZ9vEW4ces=', 1274, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "There's me who";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('SaoCvVxnz6c=', 1276, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "It's I";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('SaoCvVxnz6c=', 1278, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "It's me who";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('n0YEW3+kDBo=', 1280, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "Who";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion57()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 56;
    var weight = DecodeNumber('+I1r3KYWZN4=', 1282, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('+I1r3KYWZN4=', 1282, -1000, 1000),DecodeDecimal('i3vZ6MAzJig=', 1282, -1000, 1000),DecodeDecimal('i3vZ6MAzJig=', 1282, -1000, 1000));
    question.answers.length = 0;
    question.num = 57;
    question.isSingleAns = true;
    question.shortTextQuestion = "I ______ you, but I forgot.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('QRtcbtgYjmw=', 1284, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "was going to tell";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('QRtcbtgYjmw=', 1286, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "was telling";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('PPEhMEkqpXE=', 1288, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "would tell";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('UKeyzLmEOcE=', 1290, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "will tell";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion58()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 57;
    var weight = DecodeNumber('5MDnP1PgE1A=', 1292, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('5MDnP1PgE1A=', 1292, -1000, 1000),DecodeDecimal('aIo0Lj8Rs4Q=', 1292, -1000, 1000),DecodeDecimal('aIo0Lj8Rs4Q=', 1292, -1000, 1000));
    question.answers.length = 0;
    question.num = 58;
    question.isSingleAns = true;
    question.shortTextQuestion = "It's ______ to Paris.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('5MDnP1PgE1A=', 1294, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "a two-hours journey";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('k5/Ip5jVLmE=', 1296, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "two hours' journey";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('k5/Ip5jVLmE=', 1298, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "a two hours journey";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('fknoS8rMxrY=', 1300, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "a two hour's journey";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion59()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 58;
    var weight = DecodeNumber('BeVIanqCeOw=', 1302, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('BeVIanqCeOw=', 1302, -1000, 1000),DecodeDecimal('SBuCOJM7Yeo=', 1302, -1000, 1000),DecodeDecimal('SBuCOJM7Yeo=', 1302, -1000, 1000));
    question.answers.length = 0;
    question.num = 59;
    question.isSingleAns = true;
    question.shortTextQuestion = "They _____ to arrive next Friday.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('BeVIanqCeOw=', 1304, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "are on the brink";
    answer1.shortTextRemark = "       ";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('vRzAQ/FiMwE=', 1306, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "are on the verge";
    answer2.shortTextRemark = "       ";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('F+1TV707R/E=', 1308, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "are set";
    answer3.shortTextRemark = "       ";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('r9MDEymsmjY=', 1310, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "are due";
    answer4.shortTextRemark = "       ";
    question.answers.push(answer4);
    return question;

}
/* Code generated function */
function InitQuestion60()
{
    const type = QMAKE_MULTIANS;
    const questionIndex = 59;
    var weight = DecodeNumber('oXU0imc2/Ok=', 1312, 0, 99999);
    var numOfAnswers = 4;
    var question = new Question(type, weight, numOfAnswers, DecodeDecimal('oXU0imc2/Ok=', 1312, -1000, 1000),DecodeDecimal('1swmUYSnmpQ=', 1312, -1000, 1000),DecodeDecimal('1swmUYSnmpQ=', 1312, -1000, 1000));
    question.answers.length = 0;
    question.num = 60;
    question.isSingleAns = true;
    question.shortTextQuestion = "I didn't want to do it in the past, but now I ______.";
    question.timeToAnswer = 0;
    var choice = GetSingleAnswerChoice(questionIndex);
    if (choice === 0) question.noChoice = true;
    var valuation1 = DecodeNumber('wnm6xVP3ntM=', 1314, -1, 1);
    if (valuation1 === -2) PrintWrongKeyword(questionIndex);
    var answer1 = new Answer((choice == 1 ? 1 : 0), valuation1, 1, 0, '');
    answer1.shortTextAnswer = "want to";
    answer1.shortTextRemark = "";
    question.answers.push(answer1);
    var valuation2 = DecodeNumber('wnm6xVP3ntM=', 1316, -1, 1);
    if (valuation2 === -2) PrintWrongKeyword(questionIndex);
    var answer2 = new Answer((choice == 2 ? 1 : 0), valuation2, 1, 0, '');
    answer2.shortTextAnswer = "'m wanting to";
    answer2.shortTextRemark = "";
    question.answers.push(answer2);
    var valuation3 = DecodeNumber('/T7aEUgyBi8=', 1318, -1, 1);
    if (valuation3 === -2) PrintWrongKeyword(questionIndex);
    var answer3 = new Answer((choice == 3 ? 1 : 0), valuation3, 1, 0, '');
    answer3.shortTextAnswer = "would want";
    answer3.shortTextRemark = "";
    question.answers.push(answer3);
    var valuation4 = DecodeNumber('TinORLAQ1BA=', 1320, -1, 1);
    if (valuation4 === -2) PrintWrongKeyword(questionIndex);
    var answer4 = new Answer((choice == 4 ? 1 : 0), valuation4, 1, 0, '');
    answer4.shortTextAnswer = "want";
    answer4.shortTextRemark = "";
    question.answers.push(answer4);
    return question;

}


/* Code generated function */
function ClearQuestion1()
{
    const questionIndex = 0;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion2()
{
    const questionIndex = 1;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion3()
{
    const questionIndex = 2;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion4()
{
    const questionIndex = 3;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion5()
{
    const questionIndex = 4;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion6()
{
    const questionIndex = 5;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion7()
{
    const questionIndex = 6;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion8()
{
    const questionIndex = 7;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion9()
{
    const questionIndex = 8;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion10()
{
    const questionIndex = 9;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion11()
{
    const questionIndex = 10;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion12()
{
    const questionIndex = 11;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion13()
{
    const questionIndex = 12;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion14()
{
    const questionIndex = 13;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion15()
{
    const questionIndex = 14;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion16()
{
    const questionIndex = 15;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion17()
{
    const questionIndex = 16;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion18()
{
    const questionIndex = 17;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion19()
{
    const questionIndex = 18;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion20()
{
    const questionIndex = 19;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion21()
{
    const questionIndex = 20;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion22()
{
    const questionIndex = 21;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion23()
{
    const questionIndex = 22;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion24()
{
    const questionIndex = 23;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion25()
{
    const questionIndex = 24;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion26()
{
    const questionIndex = 25;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion27()
{
    const questionIndex = 26;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion28()
{
    const questionIndex = 27;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion29()
{
    const questionIndex = 28;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion30()
{
    const questionIndex = 29;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion31()
{
    const questionIndex = 30;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion32()
{
    const questionIndex = 31;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion33()
{
    const questionIndex = 32;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion34()
{
    const questionIndex = 33;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion35()
{
    const questionIndex = 34;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion36()
{
    const questionIndex = 35;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion37()
{
    const questionIndex = 36;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion38()
{
    const questionIndex = 37;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion39()
{
    const questionIndex = 38;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion40()
{
    const questionIndex = 39;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion41()
{
    const questionIndex = 40;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion42()
{
    const questionIndex = 41;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion43()
{
    const questionIndex = 42;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion44()
{
    const questionIndex = 43;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion45()
{
    const questionIndex = 44;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion46()
{
    const questionIndex = 45;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion47()
{
    const questionIndex = 46;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion48()
{
    const questionIndex = 47;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion49()
{
    const questionIndex = 48;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion50()
{
    const questionIndex = 49;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion51()
{
    const questionIndex = 50;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion52()
{
    const questionIndex = 51;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion53()
{
    const questionIndex = 52;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion54()
{
    const questionIndex = 53;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion55()
{
    const questionIndex = 54;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion56()
{
    const questionIndex = 55;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion57()
{
    const questionIndex = 56;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion58()
{
    const questionIndex = 57;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion59()
{
    const questionIndex = 58;
    ClearSingleAnswerChoices(questionIndex);

}
/* Code generated function */
function ClearQuestion60()
{
    const questionIndex = 59;
    ClearSingleAnswerChoices(questionIndex);

}






