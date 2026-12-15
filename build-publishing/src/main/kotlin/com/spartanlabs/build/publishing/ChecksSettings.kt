package com.spartanlabs.build.publishing

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.build.SpartanBuildDsl
//endregion

/**
 * The settings of the checks of a library's published output. There are none yet.
 *
 * A script opens the block on the thread that evaluates it.
 *
 * Not for subclassing: Gradle creates the instance.
 */
// A library could implement an interface, and a setting added later would break it.
@Suppress("AbstractClassCanBeInterface")
@SpartanBuildDsl
public abstract class ChecksSettings internal constructor()
