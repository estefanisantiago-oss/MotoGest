import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { PanelPrincipal } from '../components/prueba/PanelPrincipal';
import { Asignacion } from './asignaciones/asignaciones/asignacion/asignacion';
import { Registromi } from './components/registromi/registromi';
import { Registro } from './gestion_de_vehiculos/registro/registro';

export const routes: Routes = [
    {path: '', component: PanelPrincipal},
    {path: 'asignacion', component: Asignacion},
    {path: 'mantenimiento', component: Registromi},
    {path: 'Vehiculos', component: Registro},
    {path: '**', redirectTo:''}
];
  