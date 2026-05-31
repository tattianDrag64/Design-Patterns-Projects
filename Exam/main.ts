import { University } from "./university/University";
import { Prodigy, FitnessManiac, LuckyOne } from "./students";
import { HyperFocus, Speedwriting, Telepathy } from "./superpowers";
import { RunningJumping, Teleportation, SleepingOnBus } from "./strategies";

const uni = University.getInstance();

const ivan = new Prodigy("Иван");
ivan.setArrivalStrategy(new RunningJumping());
const ivanPowered = new Speedwriting(new HyperFocus(ivan));

const boyan = new FitnessManiac("Боян");
boyan.setArrivalStrategy(new Teleportation()); 
const boyanPowered = new Telepathy(boyan);

const maria = new LuckyOne("Мария");
maria.setArrivalStrategy(new SleepingOnBus()); 

const petko = new Prodigy("Петко");
petko.setArrivalStrategy(new Teleportation()); 

uni.register(ivan, ivanPowered);   
uni.register(boyan, boyanPowered); 
uni.register(maria);               
uni.register(petko);               

uni.conductExam();
