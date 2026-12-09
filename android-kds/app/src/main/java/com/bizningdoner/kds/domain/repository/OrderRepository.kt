package com.bizningdoner.kds.domain.repository

import com.bizningdoner.kds.core.DataError
import com.bizningdoner.kds.core.Result
import com.bizningdoner.kds.domain.model.ChangedBy
import com.bizningdoner.kds.domain.model.Order
import com.bizningdoner.kds.domain.model.OrderStatus
import com.bizningdoner.kds.domain.model.RealtimeEvent
import com.bizningdoner.kds.domain.model.SalesSummary
import kotlinx.coroutines.flow.Flow

interface OrderRepository {
    /** Work-queue recovery on launch/reconnect — see GET /orders?status=... in docs/openapi.yaml. */
    suspend fun fetchActiveOrders(): Result<List<Order>, DataError.Network>

    suspend fun fetchOrder(orderId: Int): Result<Order, DataError.Network>

    suspend fun updateStatus(orderId: Int, status: OrderStatus, changedBy: ChangedBy): Result<Order, DataError.Network>

    /** Live feed — connects lazily on first collection, matching the tablet's always-on screen lifecycle. */
    fun observeRealtimeEvents(): Flow<RealtimeEvent>

    suspend fun fetchTodaySummary(): Result<SalesSummary, DataError.Network>

    suspend fun fetchTodayHistory(): Result<List<Order>, DataError.Network>
}
