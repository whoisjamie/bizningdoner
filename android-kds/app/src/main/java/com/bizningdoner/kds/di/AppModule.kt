package com.bizningdoner.kds.di

import com.bizningdoner.kds.core.audio.AlertPlayer
import com.bizningdoner.kds.core.config.DeviceConfig
import com.bizningdoner.kds.core.config.ThemePreferences
import com.bizningdoner.kds.core.network.HttpClientFactory
import com.bizningdoner.kds.core.network.RealtimeClient
import com.bizningdoner.kds.core.printer.StubThermalPrinter
import com.bizningdoner.kds.core.printer.ThermalPrinter
import com.bizningdoner.kds.data.remote.OrderApi
import com.bizningdoner.kds.data.repository.OrderRepositoryImpl
import com.bizningdoner.kds.domain.repository.OrderRepository
import com.bizningdoner.kds.presentation.history.HistoryViewModel
import com.bizningdoner.kds.presentation.kds.KdsViewModel
import com.bizningdoner.kds.presentation.sales.SalesViewModel
import com.bizningdoner.kds.presentation.theme.ThemeViewModel
import org.koin.androidx.viewmodel.dsl.viewModelOf
import org.koin.core.module.dsl.bind
import org.koin.core.module.dsl.singleOf
import org.koin.dsl.module

val kdsCoreModule = module {
    singleOf(::DeviceConfig)
    singleOf(::ThemePreferences)
    singleOf(::AlertPlayer)
    singleOf(::StubThermalPrinter) { bind<ThermalPrinter>() }
    single { HttpClientFactory.create(get()) }
    singleOf(::RealtimeClient)
}

val kdsDataModule = module {
    singleOf(::OrderApi)
    singleOf(::OrderRepositoryImpl) { bind<OrderRepository>() }
}

val kdsPresentationModule = module {
    viewModelOf(::KdsViewModel)
    viewModelOf(::HistoryViewModel)
    viewModelOf(::SalesViewModel)
    viewModelOf(::ThemeViewModel)
}
