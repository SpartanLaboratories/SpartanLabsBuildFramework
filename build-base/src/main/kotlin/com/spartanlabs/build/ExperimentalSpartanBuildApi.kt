package com.spartanlabs.build

/**
 * Marks the experimental part of the framework's API. A plugin built on the base plugin calls most of it: the target
 * seam ([registerTestSetTasks] and [addTestDependencies]), [kotlinFloorRelease] and [SpartanBuildFramework]. A
 * library's build script has a use for one part, the value `TestFixturesPublication.PUBLISHED` of the publishing
 * plugin.
 *
 * What carries it is Experimental: it may change in a minor release. A caller opts in with
 * `@OptIn(ExperimentalSpartanBuildApi::class)`; without it the code that names it does not compile. The annotation
 * itself stays when nothing carries it any more, so an opt-in keeps compiling.
 */
@RequiresOptIn(
    message = "This is experimental: it may change in a minor release of the build framework. Opt in with " +
        "@OptIn(ExperimentalSpartanBuildApi::class).",
    level = RequiresOptIn.Level.ERROR,
)
@MustBeDocumented
@Retention(AnnotationRetention.BINARY)
@Target(
    AnnotationTarget.CLASS,
    AnnotationTarget.CONSTRUCTOR,
    AnnotationTarget.FUNCTION,
    AnnotationTarget.PROPERTY,
    AnnotationTarget.TYPEALIAS,
)
public annotation class ExperimentalSpartanBuildApi
